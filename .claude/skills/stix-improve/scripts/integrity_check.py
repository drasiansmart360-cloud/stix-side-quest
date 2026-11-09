"""Integrity check: finds corrupt files and broken code in the project. Read-only; it never deletes.

Usage: py integrity_check.py <folder> [<folder> ...]
Checks:
  .py          compiles (syntax)
  .js          `node --check` (syntax)
  .json        parses
  .md/.txt/.ts/.tsx/.css/.html  valid UTF-8, no NUL bytes
  .wav/.mp3/.m4a/.mp4/.mov/.png/.jpg  fully decodes with ffmpeg (no errors)
  every file   not empty (0 bytes)
Skips node_modules, venvs, .git, caches. Exit code 1 if anything is wrong.
"""
import json, os, py_compile, shutil, subprocess, sys, tempfile
from pathlib import Path

SKIP_DIRS = {"node_modules", ".git", "__pycache__", "chatterbox-env", ".venv", "venv", ".obsidian", "out", "build", "dist"}
MEDIA = {".wav", ".mp3", ".m4a", ".mp4", ".mov", ".png", ".jpg", ".jpeg", ".webm"}
TEXT = {".md", ".txt", ".ts", ".tsx", ".css", ".html", ".mjs", ".cjs", ".yml", ".yaml"}


def ffmpeg():
    f = shutil.which("ffmpeg")
    if f:
        return f
    base = Path(os.environ.get("LOCALAPPDATA", "")) / "Microsoft" / "WinGet" / "Packages"
    hits = list(base.glob("Gyan.FFmpeg*/*/bin/ffmpeg.exe"))
    return str(hits[0]) if hits else None


def walk(root):
    for dp, dns, fns in os.walk(root):
        dns[:] = [d for d in dns if d not in SKIP_DIRS]
        for fn in fns:
            yield Path(dp) / fn


def main():
    roots = [Path(a) for a in sys.argv[1:]] or [Path(".")]
    FF = ffmpeg()
    node = shutil.which("node")
    problems, counts = [], {}
    for root in roots:
        for p in walk(root):
            ext = p.suffix.lower()
            counts[ext] = counts.get(ext, 0) + 1
            try:
                if p.stat().st_size == 0 and ext not in {".gitkeep", ""}:
                    problems.append((p, "empty file (0 bytes)"))
                    continue
                if ext == ".py":
                    with tempfile.TemporaryDirectory() as td:
                        py_compile.compile(str(p), cfile=str(Path(td) / "x.pyc"), doraise=True)
                elif ext == ".json":
                    json.loads(p.read_text(encoding="utf-8-sig"))
                elif ext == ".js" and node:
                    r = subprocess.run([node, "--check", str(p)], capture_output=True, text=True)
                    if r.returncode:
                        problems.append((p, "JS syntax: " + (r.stderr.strip().splitlines() or ["?"])[-1]))
                elif ext in TEXT:
                    b = p.read_bytes()
                    if b"\x00" in b:
                        problems.append((p, "contains NUL bytes (binary junk in a text file)"))
                    b.decode("utf-8")
                elif ext in MEDIA and FF:
                    r = subprocess.run([FF, "-v", "error", "-i", str(p), "-f", "null", "-"], capture_output=True, text=True)
                    if r.returncode or r.stderr.strip():
                        problems.append((p, "media decode error: " + r.stderr.strip()[:160]))
            except py_compile.PyCompileError as e:
                problems.append((p, f"Python syntax: {str(e).strip().splitlines()[-1]}"))
            except UnicodeDecodeError:
                problems.append((p, "not valid UTF-8 text"))
            except json.JSONDecodeError as e:
                problems.append((p, f"JSON: {e}"))
            except OSError as e:
                problems.append((p, f"unreadable: {e}"))
    total = sum(counts.values())
    print(f"checked {total} files in {len(roots)} folder(s); by type: " + ", ".join(f"{k or '(none)'}:{v}" for k, v in sorted(counts.items(), key=lambda x: -x[1])[:12]))
    if not FF:
        print("note: ffmpeg not found, media files were not decoded")
    if problems:
        print(f"\n{len(problems)} problem(s):")
        for p, why in problems:
            print(f"  - {p}: {why}")
        sys.exit(1)
    print("OK: no corrupt files or syntax errors found")


if __name__ == "__main__":
    main()
