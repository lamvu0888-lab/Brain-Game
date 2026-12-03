"""Render Brain Quest's original instrumental playlist. Requires NumPy and FFmpeg."""
from pathlib import Path
import subprocess
import numpy as np

RATE = 32000
DEST = Path(__file__).resolve().parents[1] / "docs/assets/sound5"
# Each of the eight short phrases is written for this game with a second,
# quieter arrangement in the same recording (rather than an auto-loop).
TRACKS = {
    "music-sunny-harbor": (106, 4, "marimba", (0, 5, 0, 7, 9, 5, 7, 0), [
        "72 76 79 76 74 76 - -", "77 - 76 74 72 69 - -",
        "72 74 76 79 81 - 79 -", "74 77 76 74 71 - - -",
        "76 81 84 83 81 - 76 -", "77 79 81 - 79 77 76 -",
        "74 77 79 83 81 79 74 -", "76 74 72 - 72 - - -"
    ]),
    "music-bakery-bounce": (122, 4, "plucked", (2, 7, 2, 9, 11, 7, 9, 2), [
        "74 74 78 - 81 78 - 76", "79 - 74 76 79 81 - -",
        "78 81 86 - 85 81 78 -", "76 76 81 80 79 76 - -",
        "78 83 - 86 85 - 83 -", "79 83 81 79 78 76 74 -",
        "76 78 81 80 81 85 83 -", "81 78 76 74 - - 74 -"
    ]),
    "music-lantern-library": (94, 3, "bell", (5, 2, 10, 0, 5, 9, 10, 5), [
        "77 - 81 84 81 -", "77 76 74 - 69 -", "70 - 74 77 82 -",
        "79 76 72 - - -", "77 81 84 86 84 -", "81 - 76 79 81 -",
        "82 81 77 74 72 -", "69 72 77 - - -"
    ]),
    "music-meadow-parade": (116, 4, "whistle", (7, 0, 4, 2, 7, 0, 2, 7), [
        "79 - 83 86 - 83 81 -", "79 76 79 84 83 - 79 -",
        "76 79 83 81 79 - 76 -", "78 - 81 84 83 81 - -",
        "86 88 86 83 79 - 81 83", "84 - 88 84 83 79 76 -",
        "78 81 84 86 84 81 78 -", "79 - 83 81 79 - - -"
    ])
}
TONE = {
    "marimba": (((1,.72),(2,.19),(4.02,.09)), (.014,.21)),
    "plucked": (((1,.74),(2,.18),(3,.13),(5,.045)), (.007,.18)),
    "bell": (((1,.76),(2,.16),(2.76,.06),(4.07,.024)), (.016,.43)),
    "whistle": (((1,.93),(2,.09),(3,.06)), (.037,.30)),
    "bass": (((1,.87),(2,.12)), (.018,.34)),
}

def note(midi, duration, instrument):
    t = np.arange(round(duration * RATE)) / RATE
    harmonics, (attack, decay) = TONE[instrument]
    phase = 2*np.pi*(440 * 2**((midi-69)/12))*t
    return sum(a*np.sin(k*phase) for k,a in harmonics) * np.minimum(1,t/attack) * np.exp(-t/decay) * np.clip((duration-t)/.07,0,1)

def render(name, bpm, beats, tone, roots, phrases):
    beat = 60/bpm
    audio = np.zeros((round((20*beats*beat+.55)*RATE),2))
    def add(at, pitch, seconds, instrument, level, pan=0):
        wave = note(pitch,seconds,instrument) * level
        start = round(at*RATE)
        if not len(wave):
            return
        end = min(start+len(wave),len(audio))
        audio[start:end] += wave[:end-start,None] * np.array([(1-pan)**.5,(1+pan)**.5])
    for bar in range(20):
        phrase = bar%8 if bar<16 else bar-12
        root = roots[phrase]
        minor = root in ({9} if name=="music-sunny-harbor" else {11} if name=="music-bakery-bounce" else {2,9} if name=="music-lantern-library" else {4})
        third = 3 if minor else 4
        base = (36 if root>=7 else 48)+root
        start=bar*beats*beat
        lead = [None if x=="-" else int(x) for x in phrases[phrase].split()]
        if 8 <= bar < 16:
            lead=[None if i in (3,7) else x for i,x in enumerate(lead)]
        if bar==19:
            lead=[lead[0],None,72+root]+([None]*(2*beats-3))
        for step,pitch in enumerate(lead):
            if pitch is None:
                continue
            at = start + step * beat/2
            if name=="music-bakery-bounce" and step%2:
                at += beat*.06
            add(at,pitch,beat*(1.85 if bar==19 and step==2 else 1.35 if tone=="bell" else 1.04),tone,.24 if step%2==0 else .20,-.20)
            if bar>=8:
                add(at+.15,pitch+12,beat*.88,"bell",.029,.44)
        add(start,base,beat*1.65,"bass",.21,.03)
        if beats==4 and bar!=19:
            add(start+2*beat,base+7,beat*1.22,"bass",.125,.04)
        intervals = [0,7,12+third] if beats==3 else [7,12+third,12,19]
        for step,interval in enumerate(intervals):
            at=start+beat*(.55+step*.85)
            add(at,base+12+interval,beat*1.15,"bell" if tone=="plucked" else "plucked",.08,.36)
    audio *= np.minimum(1,np.arange(len(audio))/RATE/.10)[:,None]
    audio *= np.minimum(1,np.arange(len(audio))[::-1]/RATE/.68)[:,None]
    audio *= .68/max(np.max(np.abs(audio)),.001)
    subprocess.run(["ffmpeg","-loglevel","error","-y","-f","f32le","-ar",str(RATE),"-ac","2","-i","-",
        "-c:a","libmp3lame","-b:a","72k",str(DEST/(name+".mp3"))],input=audio.astype("<f4").tobytes(),check=True)

if __name__ == "__main__":
    for name, arrangement in TRACKS.items():
        render(name,*arrangement)
