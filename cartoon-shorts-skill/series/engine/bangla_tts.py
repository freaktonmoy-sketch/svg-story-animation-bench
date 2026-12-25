#!/usr/bin/env python3
"""
Local Bangla (Bengali) TTS bridge using indic-tiny-tts-bengali (ONNX Runtime, CPU).
Used automatically by audio.mjs when language is "bn" / "bangla" / "bengali".

Single-line CLI:
  python bangla_tts.py --text "আপনার বাংলা টেক্সট" --voice female --out line.wav

Batch CLI (loads model once for all lines):
  python bangla_tts.py --batch jobs.json
    jobs.json = [{"text": "...", "voice": "female", "seed": 0, "out": "/abs/path/line_0.wav"}, ...]
"""

import argparse
import json
import os
import sys
from pathlib import Path


def resolve_base_dir() -> Path:
    env_dir = os.environ.get("INDIC_TINY_TTS_DIR")
    if env_dir:
        return Path(env_dir).expanduser()
    return Path.home() / ".cache" / "indic-tiny-tts-bengali"


def normalize_voice(voice: str | None) -> str:
    if not voice:
        return "female"
    v = str(voice).strip().lower()
    if v in ("m", "male", "man", "boy"):
        return "male"
    return "female"


def main() -> None:
    parser = argparse.ArgumentParser(description="Synthesize Bangla speech with indic-tiny-tts-bengali")
    parser.add_argument("--batch", help="Path to JSON file listing synthesis jobs")
    parser.add_argument("--text", help="Bangla text to synthesize (single mode)")
    parser.add_argument("--voice", default="female", help="Voice: female or male")
    parser.add_argument("--seed", type=int, default=0, help="Synthesis seed")
    parser.add_argument("--out", help="Output WAV path (single mode)")
    args = parser.parse_args()

    model_dir = resolve_base_dir() / "model"
    if not model_dir.exists():
        raise FileNotFoundError(
            f"indic-tiny-tts-bengali model not found at {model_dir}.\n"
            "Install once with:\n"
            "  mkdir -p ~/.cache/indic-tiny-tts-bengali\n"
            "  python3 -m venv ~/.cache/indic-tiny-tts-bengali/.venv\n"
            "  ~/.cache/indic-tiny-tts-bengali/.venv/bin/pip install huggingface_hub onnxruntime numpy\n"
            "  ~/.cache/indic-tiny-tts-bengali/.venv/bin/python -c \"from huggingface_hub import snapshot_download; "
            "snapshot_download('sulabhkatiyar/indic-tiny-tts-bengali', local_dir='/home/antigravity/.cache/indic-tiny-tts-bengali/model')\""
        )

    sys.path.insert(0, str(model_dir))
    from indic_tiny_tts import TinyTTSOnnx

    tts = TinyTTSOnnx.from_pretrained(str(model_dir))

    if args.batch:
        jobs = json.loads(Path(args.batch).read_text(encoding="utf-8"))
        for job in jobs:
            voice = normalize_voice(job.get("voice"))
            seed = int(job.get("seed", 0))
            out = Path(job["out"])
            out.parent.mkdir(parents=True, exist_ok=True)
            wav = tts.synthesize(str(job["text"]).strip(), voice=voice, seed=seed)
            tts.save_wav(wav, str(out))
    else:
        if not args.text or not args.out:
            parser.error("--text and --out are required when --batch is not provided")
        voice = normalize_voice(args.voice)
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        wav = tts.synthesize(str(args.text).strip(), voice=voice, seed=args.seed)
        tts.save_wav(wav, str(out))


if __name__ == "__main__":
    main()
