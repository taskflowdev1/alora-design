import argparse
import json
import shutil
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SIZES = {"hero": (720, 64), "frame": (1040, 52), "mobile": (420, 58)}
MAX_FRAMES = 4
CREDITS = """# Landing sites

Screenshots of third-party landing pages for the grid at the top of `/landing`: the hero, up to four scroll frames and a
phone shot of each site that scored 7 or more in our landing-page study. Captured headless by us from the public pages
in December 2026 and resized to webp. Each page, its design and its marks belong to its owner; they are shown for
reference with a link to the live site, are not covered by this repository's MIT licence and are not for reuse. Made by
`scripts/landing-sites.py`.
"""


def save(src: Path, dest: Path, kind: str) -> tuple[int, int]:
    width, quality = SIZES[kind]
    with Image.open(src) as im:
        im = im.convert("RGB")
        height = round(im.height * width / im.width)
        im.resize((width, height), Image.LANCZOS).save(dest, "WEBP", quality=quality, method=6)
    return width, height


def spread(count: int) -> list[int]:
    if count <= MAX_FRAMES:
        return list(range(1, count + 1))
    return sorted({1 + round(i * (count - 1) / (MAX_FRAMES - 1)) for i in range(MAX_FRAMES)})


def plain(tags) -> list[str]:
    out = []
    for t in tags if isinstance(tags, list) else [tags]:
        t = (t or "").rstrip("?")
        if t and t not in out:
            out.append(t)
    return out


def build(r: dict, src: Path, out: Path) -> dict:
    d = r["domain"]
    data = src / "data" / d
    dest = out / d
    dest.mkdir()
    save(data / "hero.jpg", dest / "hero.webp", "hero")
    frames = [n for n in spread(r.get("frames") or 0) if (data / f"scroll-{n}.jpg").exists()]
    for i, n in enumerate(frames, 1):
        save(data / f"scroll-{n}.jpg", dest / f"f{i}.webp", "frame")
    mobile = save(data / "mobile.jpg", dest / "m.webp", "mobile") if (data / "mobile.jpg").exists() else None
    return {
        "domain": d,
        "url": r["url"],
        "name": r.get("name") or d,
        "score": r["score"],
        "hero": plain(r.get("hero_type")),
        "motion": [m for m in plain(r.get("motion")) if m != "static"] or ["static"],
        "colour": plain(r.get("color_mode")),
        "type": plain(r.get("type_style")),
        "signature": r.get("signature") or "",
        "frames": len(frames),
        "mobile": mobile[1] if mobile else 0,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Landing sites for /landing: webp thumbnails and the index the page reads.")
    ap.add_argument("--src", default=str(Path.home() / "Documents/projects/landing-research"))
    ap.add_argument("--min", type=float, default=7)
    args = ap.parse_args()
    src = Path(args.src)
    rows = [json.loads(line) for line in (src / "scores.jsonl").read_text().splitlines() if line.strip()]
    keep = [r for r in rows if r.get("keep") and (r.get("score") or 0) >= args.min]
    keep.sort(key=lambda r: (-r["score"], len(r.get("slop") or []), r["domain"]))

    final = ROOT / "public/sites"
    out = ROOT / "public/sites.new"
    shutil.rmtree(out, ignore_errors=True)
    out.mkdir(parents=True)
    with ProcessPoolExecutor() as pool:
        index = list(pool.map(build, keep, [src] * len(keep), [out] * len(keep)))
    (out / "CREDITS.md").write_text(CREDITS)
    shutil.rmtree(final, ignore_errors=True)
    out.rename(final)
    out = final
    (ROOT / "src/site/landing-sites.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")) + "\n")
    total = sum(f.stat().st_size for f in out.rglob("*.webp"))
    heroes = sum(f.stat().st_size for f in out.rglob("hero.webp"))
    print(f"{len(index)} sites, {total / 1e6:.1f} MB in public/sites, heroes {heroes / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
