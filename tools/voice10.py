"""Synthesize Brain Quest's fixed lines offline on Linux, once at release time.

Local dependencies are Node, Python 3.12, and FFmpeg with libmp3lame. Use a
virtual environment and install the pinned CPU runtime before importing ONNX.

    python -m pip install kokoro-onnx==0.6.1 onnxruntime==1.22.1
    OPENBLAS_NUM_THREADS=1 VOICE_JOBS=4 python tools/voice10.py STAGING
    python tools/voice10-pack.py STAGING
    node tools/voice10-check.mjs
    node tools/voice10-browser.mjs

STAGING must be outside the web root. Place both release files listed below
in it from https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0.
The upstream model is https://huggingface.co/hexgrad/Kokoro-82M (Apache-2.0).
The model and engine are production tools only, never shipped to players.
Only the authored script runs through the model. No runtime user inputs.
"""
import concurrent.futures
import hashlib
from importlib.metadata import version
import json
import os
from pathlib import Path
import subprocess
import sys

import numpy as np

if version('onnxruntime') != '1.22.1':
    raise SystemExit('Install the pinned offline build of onnxruntime first.')
import onnxruntime as rt
rt.disable_telemetry_events()
from kokoro_onnx import Kokoro

root = Path(__file__).resolve().parent.parent
model = 'kokoro-v1.0.int8.onnx'
speakers = 'voices-v1.0.bin'
digests = {
    model: '6e742170d309016e5891a994e1ce1559c702a2ccd0075e67ef7157974f6406cb',
    speakers: 'bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d'
}


def init(directory):
    global engine, folder
    folder = directory
    options = rt.SessionOptions()
    options.intra_op_num_threads = 1
    options.inter_op_num_threads = 1
    session = rt.InferenceSession(str(folder/model), sess_options=options,
                                  providers=['CPUExecutionProvider'])
    engine = Kokoro.from_session(session, str(folder/speakers))


def render(item):
    i, line = item
    key = hashlib.sha256(json.dumps(line, sort_keys=True).encode()).hexdigest()[:18]
    path = folder/(key+'.npy')
    if path.exists():
        return
    text = line['reading'].replace('’', "'").replace('“', '"').replace('”', '"')
    samples, rate = engine.create(text, voice=line['voice'], speed=line['speed'],
                                  lang='en-us', sentence_pause=.22)
    if rate != 24000 or not np.all(np.isfinite(samples)) or np.max(abs(samples)) <= .03:
        raise ValueError(f'Check the audio for cue {i}.')
    tmp = path.with_suffix('.new.npy')
    np.save(tmp, samples)
    tmp.rename(path)
    print(i, line['text'][:26], round(len(samples)/rate, 2), 's', flush=True)


if __name__ == '__main__':
    directory = Path(sys.argv[1]).resolve()
    for name, expected in digests.items():
        with (directory/name).open('rb') as file:
            if hashlib.file_digest(file, 'sha256').hexdigest() != expected:
                raise ValueError(f'Unexpected model file {name}. Check the release.')
    script = json.loads(subprocess.check_output(['node', str(root/'tools/voice10-list.mjs')]))
    if len(sys.argv) > 2:
        script = [line for line in script if line['bank'] in sys.argv[2:]]
    with concurrent.futures.ProcessPoolExecutor(
        max_workers=int(os.environ.get('VOICE_JOBS', '4')),
        initializer=init, initargs=(directory,)
    ) as pool:
        list(pool.map(render, enumerate(script)))
