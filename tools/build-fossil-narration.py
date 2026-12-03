"""Generate the five offline story clips using FFmpeg with libflite."""
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
CLIPS = {
    'intro': "The museum's fossil exhibit is empty! Help your pet collect three clues. Pick any room to begin.",
    'traces': "This ancient shell left its shape in rock. This ancient animal left a footprint. Fossils can preserve remains of living things, or traces they left behind.",
    'layers': "Imagine stacking sheets of paper, one at a time. The bottom sheet went down first. Rock layers that have not been disturbed usually work the same way: lower layers are older.",
    'assembly': "A fossil skull may have an opening for an eye. Backbones form the spine. The tail belongs at the far end. Shape and position help us fit the pieces together.",
    'finish': "You restored the exhibit! The leaf imprint tells us about past life, the lower layer gives us an age clue, and the bones help us learn how the animal was built.",
}
with tempfile.TemporaryDirectory(prefix='brain-fossil-') as temp:
    line = Path(temp) / 'line.txt'
    for name, words in CLIPS.items():
        line.write_text(words, encoding='utf-8')
        subprocess.run([
            'ffmpeg', '-nostdin', '-y', '-hide_banner', '-loglevel', 'error',
            '-f', 'lavfi', '-i', f'flite=textfile={line}:voice=slt',
            '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,atempo=0.89,loudnorm=I=-18:LRA=7:TP=-2,apad=pad_dur=0.12',
            '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '40k',
            str(ROOT / 'docs' / 'assets' / 'sound5' / f'fossil-{name}.mp3'),
        ], check=True)
