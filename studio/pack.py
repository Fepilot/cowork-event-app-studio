"""Embed the skill kit and the example thumbnails into the Builder HTML -> studio/index.html"""
import base64, json, mimetypes, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
SKILL = HERE.parent / "skill"
TEXT_EXT = {".md", ".py", ".js", ".css", ".html", ".json", ".txt"}

files, binf, defaults, dfiles = {}, {}, {}, {}
for p in sorted(SKILL.rglob("*")):
    if not p.is_file() or "__pycache__" in p.parts:
        continue
    rel = p.relative_to(SKILL).as_posix()
    if p.suffix.lower() in TEXT_EXT:
        files[rel] = p.read_text(encoding="utf-8")
    else:
        b64 = base64.b64encode(p.read_bytes()).decode()
        if rel.startswith("defaults/"):
            mime = mimetypes.guess_type(p.name)[0] or "application/octet-stream"
            defaults[p.stem] = f"data:{mime};base64,{b64}"
            dfiles[p.name] = defaults[p.stem]
        else:
            binf[rel] = b64

# Cowork allows SKILL.md + at most 20 files: the default images travel as one defaults.json
files["defaults.json"] = json.dumps(dfiles, separators=(",", ":"))
kit = {"files": files, "bin": binf, "defaults": defaults}
js = json.dumps(kit, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
src = (HERE / "index.src.html").read_text(encoding="utf-8")
marker = "/*__KIT__*/null"
if src.count(marker) != 1:
    sys.exit(f"marker found {src.count(marker)} times")
out = src.replace(marker, js)
ex = {f.stem[3:]: "data:image/jpeg;base64," + base64.b64encode(f.read_bytes()).decode() for f in sorted((HERE / "img").glob("ex-*.jpg"))}
if out.count("/*__EX__*/null") != 1:
    sys.exit("EX marker missing")
out = out.replace("/*__EX__*/null", json.dumps(ex))
(HERE / "index.html").write_text(out, encoding="utf-8")
print(f"files={len(files)} bin={len(binf)} examples={len(ex)} defaults={len(defaults)} size={len(out.encode())/1024:.0f} KB")
