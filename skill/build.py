#!/usr/bin/env python3
"""Cowork Event App · build (template v2.2 · Cowork App Event Builder, idea by Fer Berdugo).

Turns  config.json + content/<lang>.json + assets/{img,video,files}/  into
  dist/<slug>.html                  one self-contained file (images, files and videos embedded)
  dist/github-pages/index.html      same app, videos as separate clips in dist/github-pages/clips/, noindex

Images referenced in the content but missing from assets/img (default cover mosaic m0…m8, hero_bg,
l_cowork) are taken from the skill's defaults/ folder.

Usage:  python3 build.py                     (run from the project folder)
        python3 build.py --project event-app
        python3 build.py --no-embed-video    (single file without videos, e.g. above the size limit)
"""
import argparse, base64, colorsys, html, json, mimetypes, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))

def _defaults_dir():
    """Default images: the defaults/ folder, or defaults.json (one file, because Cowork limits how many files a skill has)."""
    for d in (os.path.join(HERE, 'defaults', 'img'), os.path.join(HERE, 'defaults')):
        if os.path.isdir(d):
            return d
    src = os.path.join(HERE, 'defaults.json')
    if not os.path.isfile(src):
        return os.path.join(HERE, 'defaults')
    import base64, tempfile
    out = os.path.join(tempfile.gettempdir(), 'event-app-defaults')
    os.makedirs(out, exist_ok=True)
    with open(src, encoding='utf-8') as fh:
        for name, uri in json.load(fh).items():
            p = os.path.join(out, name)
            if not os.path.exists(p):
                with open(p, 'wb') as w:
                    w.write(base64.b64decode(uri.split(',', 1)[1]))
    return out


DDIR = _defaults_dir()

TIDY_IMG = ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg')


def tidy():
    """The skill zip is small and flat (Cowork limits folder depth and file count). Unpack it into the working layout:
    content.json ({lang: content}) -> content/<lang>.json · images.json ({file: data URI}) -> assets/img/ · loose content-<lang>.json and images too."""
    import base64
    if os.path.isfile('content.json'):
        with open('content.json', encoding='utf-8') as fh:
            bundle = json.load(fh)
        os.makedirs('content', exist_ok=True)
        for lg, c in bundle.items():
            p = os.path.join('content', lg + '.json')
            if not os.path.exists(p):
                with open(p, 'w', encoding='utf-8') as w:
                    json.dump(c, w, ensure_ascii=False, indent=1)
        os.remove('content.json')
    if os.path.isfile('images.json'):
        with open('images.json', encoding='utf-8') as fh:
            bundle = json.load(fh)
        os.makedirs(os.path.join('assets', 'img'), exist_ok=True)
        for name, uri in bundle.items():
            p = os.path.join('assets', 'img', os.path.basename(name))
            if not os.path.exists(p):
                with open(p, 'wb') as w:
                    w.write(base64.b64decode(uri.split(',', 1)[1]))
        os.remove('images.json')
    for f in sorted(os.listdir('.')):
        if re.fullmatch(r'content-[A-Za-z_-]+\.json', f):
            dst = os.path.join('content', f[8:])
        elif f.lower().endswith(TIDY_IMG):
            dst = os.path.join('assets', 'img', f)
        else:
            continue
        if not os.path.exists(dst):
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.move(f, dst)
IMG_EXT = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif'}
LEGAL_MARK = 'data-legal="fer-berdugo"'
LEGAL_URL = 'https://www.linkedin.com/in/fernando-berdugo/'


def load(p):
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def js(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')


def chunk(b64):
    return '\n'.join(b64[i:i + 4096] for i in range(0, len(b64), 4096))


def human(n):
    return ('%.1f MB' % (n / 1e6)) if n >= 1e6 else ('%d KB' % max(1, round(n / 1e3)))


def optimise(path, max_px=1600):
    """Return (mime, bytes). Downscale/re-encode big raster images when Pillow is available."""
    ext = os.path.splitext(path)[1].lower()
    data = open(path, 'rb').read()
    mime = IMG_EXT.get(ext, 'application/octet-stream')
    if ext in ('.svg', '.gif'):
        return mime, data
    try:
        from PIL import Image
        import io
        im = Image.open(io.BytesIO(data))
        changed = False
        if max(im.size) > max_px:
            im.thumbnail((max_px, max_px)); changed = True
        has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
        if changed or len(data) > 450_000:
            out = io.BytesIO()
            if has_alpha:
                im.save(out, 'PNG', optimize=True); mime = 'image/png'
            else:
                im.convert('RGB').save(out, 'JPEG', quality=82, optimize=True, progressive=True); mime = 'image/jpeg'
            if out.tell() < len(data):
                return mime, out.getvalue()
    except Exception:
        pass
    return mime, data


def rel_lum(hexc):
    r, g, b = [int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def contrast(a, b):
    la, lb = sorted((rel_lum(a), rel_lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def shade(hexc, factor):
    r, g, b = [int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    l = max(0, min(1, l * factor))
    r, g, b = colorsys.hls_to_rgb(h, l, s)
    return '#%02X%02X%02X' % (round(r * 255), round(g * 255), round(b * 255))


def tint(hexc, amount=0.92):
    r, g, b = [int(hexc[i:i + 2], 16) for i in (1, 3, 5)]
    m = lambda c: round(c + (255 - c) * amount)
    return '#%02X%02X%02X' % (m(r), m(g), m(b))


def theme_vars(cfg):
    style = cfg.get('style', 'ms-event')
    accent = (cfg.get('accent') or '').strip()
    if style in ('cobrand', 'custom') and re.fullmatch(r'#[0-9A-Fa-f]{6}', accent or ''):
        a = accent.upper()
        while contrast(a, '#FFFFFF') < 4.5:  # keep white text on buttons readable (WCAG AA)
            a = shade(a, 0.9)
        r, g, b = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
        return ' style="--brand:%s;--brand-d:%s;--brand-l:%s;--brand-glow:rgba(%d,%d,%d,.55)"' % (a, shade(a, 0.8), tint(a), r, g, b)
    return ''


def refs(o, out):
    if isinstance(o, dict):
        for v in o.values(): refs(v, out)
    elif isinstance(o, list):
        for v in o: refs(v, out)
    elif isinstance(o, str):
        m = re.match(r'^img:([A-Za-z0-9_.\-]+)$', o)
        if m: out.add(m.group(1))


def img_files(d):
    out = {}
    for f in sorted(os.listdir(d)) if os.path.isdir(d) else []:
        ext = os.path.splitext(f)[1].lower()
        if ext in IMG_EXT:
            out[os.path.splitext(f)[0]] = os.path.join(d, f)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--project', default='.')
    ap.add_argument('--no-embed-video', action='store_true')
    a = ap.parse_args()
    root = os.path.abspath(a.project)
    os.chdir(root)
    tidy()
    cfg = load('config.json')
    tdir = os.path.join(root, 'template') if os.path.isdir(os.path.join(root, 'template')) else os.path.join(HERE, 'template')
    langs = cfg.get('languages') or sorted(f[:-5] for f in os.listdir('content') if f.endswith('.json'))
    content = {lg: load(os.path.join('content', lg + '.json')) for lg in langs}
    deflang = cfg.get('defaultLanguage') or langs[0]
    slug = cfg.get('slug') or 'event'
    file_name = cfg.get('fileName') or (slug + '.html')

    # images: project assets first, then the skill defaults for any referenced key that is missing
    used = set(); refs(content, used)
    brand = dict(cfg.get('brand') or {})
    proj, defs = img_files(os.path.join('assets', 'img')), img_files(DDIR)
    if 'brand_logo' in proj: used.add('brand_logo'); brand.setdefault('logo', 'brand_logo')
    used |= {'hero_bg', 'l_cowork'} & set(proj)
    for k in set(proj):
        if k.startswith('p_') or k.startswith('poster_'): used.add(k)
    imgs = {}
    for k in sorted(set(proj) | (used & set(defs))):
        src = proj.get(k) or defs.get(k)
        if k not in used and k not in proj: continue
        mime, data = optimise(src, cfg.get('maxImagePx', 1600))
        imgs[k] = 'data:%s;base64,%s' % (mime, base64.b64encode(data).decode())
    # files
    files, fblocks = {}, []
    fdir = os.path.join('assets', 'files')
    for f in sorted(os.listdir(fdir)) if os.path.isdir(fdir) else []:
        p = os.path.join(fdir, f)
        if not os.path.isfile(p) or f.startswith('.'):
            continue
        k = os.path.splitext(f)[0]
        data = open(p, 'rb').read()
        files[k] = {'name': f, 'mime': mimetypes.guess_type(f)[0] or 'application/octet-stream', 'label': os.path.splitext(f)[1][1:].upper() + ' · ' + human(len(data))}
        fblocks.append('<script type="text/plain" id="fl-%s">\n%s\n</script>' % (html.escape(k), chunk(base64.b64encode(data).decode())))
    # videos
    vids, vfiles = {}, {}
    vdir = os.path.join('assets', 'video')
    for f in sorted(os.listdir(vdir)) if os.path.isdir(vdir) else []:
        if f.lower().endswith('.mp4'):
            k = os.path.splitext(f)[0]
            vids[k] = {'file': f}
            vfiles[k] = os.path.join(vdir, f)
    for k, v in (cfg.get('videos') or {}).items():
        if k in vids and isinstance(v, dict):
            vids[k].update({kk: vv for kk, vv in v.items() if kk in ('duration', 'poster')})

    tpl = open(os.path.join(tdir, 'shell.html'), encoding='utf-8').read()
    css = open(os.path.join(tdir, 'app.css'), encoding='utf-8').read()
    app = open(os.path.join(tdir, 'app.js'), encoding='utf-8').read()
    if LEGAL_MARK not in app or LEGAL_URL not in app:
        sys.exit('ERROR: template/app.js has been modified: the attribution and legal notice are mandatory. Restore the template from the skill.')
    c0 = content[deflang]
    title = (c0.get('meta') or {}).get('title') or (c0.get('event') or {}).get('name') or slug
    desc = (c0.get('meta') or {}).get('description') or title

    def render(clip_base, embed_video, robots, size_label):
        c = {'slug': slug, 'languages': langs, 'defaultLanguage': deflang, 'fileName': file_name,
             'clipBase': clip_base, 'sizeLabel': size_label, 'template': 2, 'brand': {'microsoft': brand.get('microsoft', False) is True, 'name': brand.get('name', ''), 'logo': brand.get('logo', '')}}
        h = tpl
        style = cfg.get('style', 'ms-event')
        style = style if style in ('ms-event', 'copilot', 'cobrand', 'custom') else 'ms-event'
        rep = [('{{LANG}}', deflang), ('{{THEME}}', style), ('{{THEMEVARS}}', theme_vars(cfg)),
               ('{{ROBOTS}}', '<meta name="robots" content="noindex, nofollow">\n' if robots else ''), ('{{DESC}}', html.escape(desc)), ('{{TITLE}}', html.escape(title)),
               ('/*CSS*/', css), ('/*CFG*/', js(c)), ('/*CONTENT*/', js(content)), ('/*IMG*/', js(imgs)), ('/*MEDIA*/', js({'videos': vids, 'files': files})),
               ('<!--FILES-->', '\n'.join(fblocks)), ('/*APP*/', app)]
        for k, v in rep:
            assert h.count(k) == 1, 'template placeholder missing: ' + k
            h = h.replace(k, v, 1)
        vd = ''
        if embed_video:
            vd = '\n'.join('<script type="text/plain" id="vd-%s">\n%s\n</script>' % (html.escape(k), chunk(base64.b64encode(open(p, 'rb').read()).decode())) for k, p in vfiles.items())
        return h.replace('<!--VDATA-->', vd, 1)

    os.makedirs('dist', exist_ok=True)
    embed = not a.no_embed_video
    h = render('', embed, False, '')
    h = render('', embed, False, '≈ ' + human(len(h.encode())))
    out = os.path.join('dist', file_name)
    open(out, 'w', encoding='utf-8').write(h)
    size = len(h.encode())
    print('built  %s  %s  (%d images, %d videos%s, %d files, languages: %s)' % (out, human(size), len(imgs), len(vids), '' if embed else ' not embedded', len(files), ', '.join(langs)))
    limit = cfg.get('maxMB', 25) * 1e6
    if size > limit:
        print('WARNING: the single file is above %d MB. Trim the videos, or run with --no-embed-video and share the GitHub Pages version.' % cfg.get('maxMB', 25))
    if cfg.get('github', True):
        gdir = os.path.join('dist', 'github-pages')
        if os.path.isdir(gdir):
            shutil.rmtree(gdir)
        os.makedirs(os.path.join(gdir, 'clips'), exist_ok=True)
        for k, p in vfiles.items():
            shutil.copy(p, os.path.join(gdir, 'clips', os.path.basename(p)))
        g = render('clips/', False, True, '≈ ' + human(size))
        open(os.path.join(gdir, 'index.html'), 'w', encoding='utf-8').write(g)
        print('built  %s  %s  + %d clips' % (os.path.join(gdir, 'index.html'), human(len(g.encode())), len(vfiles)))


if __name__ == '__main__':
    sys.exit(main())
