#!/usr/bin/env python3
"""Create safe public-release and source archives without caches or credentials."""
from pathlib import Path
import hashlib
import json
import zipfile

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = ROOT / "docs/evidence"


def files_under(relative):
    path = ROOT / relative
    return sorted(path.rglob("*")) if path.is_dir() else [path]


def archive(output_name, relative_paths, prefix=""):
    files = []
    for relative in relative_paths:
        files.extend(path for path in files_under(relative) if path.is_file())
    output = ROOT / output_name
    with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as bundle:
        for path in sorted(set(files)):
            relative = path.relative_to(ROOT).as_posix()
            assert not relative.startswith(("../", "/"))
            bundle.write(path, f"{prefix}{relative}")
    return output


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    public_files = ["index.html", "404.html", ".htaccess", "assets"]
    source_files = [
        *public_files,
        "README.md", "AGENTS.md", "LICENSE", "THIRD_PARTY_NOTICES.md",
        "package.json", "package-lock.json", "playwright.config.js",
        "DEPLOYMENT.md", "MANUAL_TEST.md", "SUPERVISION.md", "04_Demo.txt", "NEXT_STEPS_RU.md",
        "tests", "scripts", "docs", "test-results/content-results.json",
        "test-results/playwright-results.json", "test-results/archive",
    ]
    public = archive("InfinityFree-release.zip", public_files)
    source = archive("02_Source.zip", source_files, prefix="02_Source/")
    with zipfile.ZipFile(public) as bundle:
        names = set(bundle.namelist())
        assert "index.html" in names and "assets/js/app.js" in names and "assets/js/content.js" in names
        assert not any(part.startswith(("node_modules", ".venv", ".playwright", ".git")) or ".env" in part or "CV" in part for part in names)
        assert all(not name.startswith(("/", "02_Source/")) and ".." not in Path(name).parts for name in names)
    with zipfile.ZipFile(source) as bundle:
        names = set(bundle.namelist())
        assert "02_Source/index.html" in names and "02_Source/AGENTS.md" in names
        assert not any(any(part in {"node_modules", ".venv", ".playwright-browsers", ".npm-cache", ".git"} for part in Path(name).parts) for name in names)
        assert not any(name.lower().endswith(".pdf") and "cv" in name.lower() for name in names)
    outputs = [ROOT / "01_Report.pdf", ROOT / "03_AI_Evidence.pdf", source, public, ROOT / "04_Demo.txt"]
    missing = [path.name for path in outputs if not path.exists()]
    if missing:
        raise SystemExit(f"Required package files missing: {missing}")
    checksums = "".join(f"{digest(path)}  {path.name}\n" for path in outputs)
    (ROOT / "SHA256SUMS.txt").write_text(checksums)
    EVIDENCE.mkdir(parents=True, exist_ok=True)
    manifest = {
        "publicArchive": {"file": public.name, "bytes": public.stat().st_size, "sha256": digest(public)},
        "sourceArchive": {"file": source.name, "bytes": source.stat().st_size, "sha256": digest(source)},
        "exclusions": ["node_modules", ".venv", ".playwright-browsers", ".npm-cache", ".git", ".env", "original CV"],
    }
    (EVIDENCE / "package-manifest.json").write_text(json.dumps(manifest, indent=2))
    print(json.dumps(manifest, indent=2))
    print("Created SHA256SUMS.txt")


if __name__ == "__main__":
    main()
