#!/usr/bin/env python3
"""Cowork Event App · structure check (template v2.2 · Cowork App Event Builder, idea by Fer Berdugo).

Checks that the content follows the reference event-app structure before you build or share:
regions present, density per section, block schema, references, language parity and the built file.
Exit code 1 when there are errors. Run:  python3 validate.py   (from the project folder)
"""
import hashlib, json, os, re, shutil, sys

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
TEMPLATE_SHA256 = {}  # filled when the skill is packaged by Cowork App Event Builder
LEGAL_MARK = 'data-legal="fer-berdugo"'
LEGAL_URL = 'https://www.linkedin.com/in/fernando-berdugo/'

REQ = {
    'cards': ['items'], 'modes': ['items'], 'steps': ['items'], 'flow': ['steps'], 'list': ['items'], 'matrix': ['cols', 'rows'],
    'checklist': ['items', 'verdicts'], 'tabs': ['items'], 'compare': ['a', 'b'], 'kpis': ['items'], 'quote': ['text'], 'callout': ['title'],
    'media': [], 'image': ['image'], 'video': ['video'], 'videos': ['items'], 'columns': ['items'], 'faq': ['items'], 'prompts': ['items'],
    'hub': ['center'], 'banner': [], 'statement': ['text'], 'table': ['head', 'rows'],
    'quiz': ['items'], 'estimator': ['sliders', 'result'], 'orbit': ['center', 'nodes'], 'flip': ['items'],
}
INTERACTIVE = {'modes', 'matrix', 'checklist', 'tabs', 'faq', 'videos', 'video', 'prompts', 'quiz', 'estimator', 'orbit', 'flip'}
errors, warns, oks = [], [], []


def E(m): errors.append(m)
def W(m): warns.append(m)
def OK(m): oks.append(m)


def load(p):
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def refs(o, out):
    if isinstance(o, dict):
        for v in o.values(): refs(v, out)
    elif isinstance(o, list):
        for v in o: refs(v, out)
    elif isinstance(o, str):
        m = re.match(r'^(img|vid|file):([A-Za-z0-9_.\-]+)$', o)
        if m: out.append((m.group(1), m.group(2)))


def shape(c):
    """Language-independent fingerprint of the structure."""
    s = []
    for k in ('hero', 'stats', 'agenda', 'recap', 'lab', 'challenge', 'usecases', 'qa', 'people', 'how', 'downloads'):
        s.append((k, bool(c.get(k))))
    s.append(('stats', len(c.get('stats') or [])))
    s.append(('agenda', len((c.get('agenda') or {}).get('items') or [])))
    for sec in c.get('sections') or []:
        s.append(('sec', sec.get('id'), tuple((b.get('type'), b.get('id'), b.get('topic'), len(b.get('items') or b.get('rows') or b.get('steps') or [])) for b in sec.get('blocks') or [])))
    for k, path in (('uc', ('usecases', 'items')), ('qa', ('qa', 'items')), ('people', ('people', 'items')), ('prompts', ('how', 'prompts'))):
        o = c.get(path[0]) or {}
        s.append((k, len(o.get(path[1]) or [])))
    s.append(('voices', tuple(sorted((v.get('id') or '', v.get('person'), v.get('after') or v.get('section')) for v in c.get('voices') or []))))
    return s


def main():
    root = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
    os.chdir(root)
    tidy()
    cfg = load('config.json')
    langs = cfg.get('languages') or sorted(f[:-5] for f in os.listdir('content') if f.endswith('.json'))
    mods = cfg.get('modules') or {}
    assets = {k: {os.path.splitext(f)[0] for f in os.listdir(os.path.join('assets', d))} if os.path.isdir(os.path.join('assets', d)) else set()
              for k, d in (('img', 'img'), ('vid', 'video'), ('file', 'files'))}
    ddir = DDIR
    if os.path.isdir(ddir): assets['img'] |= {os.path.splitext(f)[0] for f in os.listdir(ddir)}
    tdir = 'template' if os.path.isdir('template') else os.path.join(HERE, 'template')
    # 0 · template integrity + mandatory attribution / legal notice
    app = open(os.path.join(tdir, 'app.js'), encoding='utf-8').read() if os.path.exists(os.path.join(tdir, 'app.js')) else ''
    if LEGAL_MARK not in app or LEGAL_URL not in app: E('template/app.js: the attribution to Fer Berdugo and the legal notice are mandatory and were removed. Restore template/ from the skill')
    changed = [f for f, h in TEMPLATE_SHA256.items() if not os.path.exists(os.path.join(tdir, f)) or hashlib.sha256(open(os.path.join(tdir, f), 'rb').read().replace(b'\r\n', b'\n')).hexdigest() != h]
    if changed: E('template/ was modified (%s): never edit the template, only content/ and assets/. Restore it from the skill' % ', '.join(changed))
    elif TEMPLATE_SHA256: OK('Template untouched (structure and style identical to the reference apps)')
    if LEGAL_MARK in app: OK('Footer: “App conceived by Fer Berdugo (Microsoft)” + not-an-official-Microsoft-product notice')
    br = cfg.get('brand') or {}
    if br.get('microsoft'): W('brand.microsoft is on: keep the Microsoft logo only if the organiser is Microsoft or has written consent from Microsoft')
    if cfg.get('style') == 'ms-light': W('style “ms-light” is retired: the hero is always dark; using ms-event')
    content = {}
    for lg in langs:
        p = os.path.join('content', lg + '.json')
        if not os.path.exists(p):
            E('missing content/%s.json' % lg); continue
        try:
            content[lg] = load(p)
        except Exception as ex:
            E('content/%s.json is not valid JSON: %s' % (lg, ex))
    if not content:
        return report()
    lg0 = cfg.get('defaultLanguage') or langs[0]
    c = content.get(lg0) or list(content.values())[0]

    # 1 · regions (the reference page structure)
    ev = c.get('event') or {}
    if not (ev.get('name') and ev.get('date')): E('event.name and event.date are required (hero)')
    else: OK('Hero: title, date, place, calls to action, image mosaic, “Made with Cowork” card')
    if len((c.get('hero') or {}).get('mosaic') or []) < 3: W('hero.mosaic: add 6–9 images from the deck (fewer than 3 shows placeholders)')
    if len((c.get('hero') or {}).get('ctas') or []) < 2: W('hero.ctas: add two calls to action (e.g. agenda / challenge / prompt builder)')
    if len(c.get('stats') or []) != 4: W('stats: use exactly 4 headline numbers taken from the deck (teams, use cases, videos, prompts…)')
    else: OK('KPI strip with 4 numbers')
    ag = (c.get('agenda') or {}).get('items') or []
    if len(ag) < 3: E('agenda.items: add the full agenda (at least 3 slots)')
    else: OK('Agenda: %d slots' % len(ag))
    if not c.get('recap'): E('recap is required (use {"pending": true} before the event)')
    else: OK('Recap after the agenda (%s)' % ('pending, updated after the event' if c['recap'].get('pending') else 'filled from the transcript'))
    secs = c.get('sections') or []
    if len(secs) < 3: E('sections: map every chapter of the deck to a section (found %d, expected 3 or more)' % len(secs))
    else: OK('%d topic sections' % len(secs))
    want = {'lab': mods.get('promptBuilder', True), 'challenge': mods.get('challenge', False), 'usecases': mods.get('usecases', False),
            'qa': mods.get('qa', False), 'people': mods.get('speakers', True), 'how': mods.get('howMade', True)}
    for k, need in want.items():
        if need and not c.get(k): E('%s is switched on in the brief but missing from the content' % k)
        elif c.get(k): OK('%s present' % k)
    if mods.get('voices') and not (c.get('recap') or {}).get('pending'):
        vs = c.get('voices') or []
        if not vs: W('voices: add the speaker highlights from the transcript in each section (1–3 per section)')
        else:
            where = {}
            for s in secs:
                ids = {s.get('id')} | {b.get('id') for b in s.get('blocks') or []} | {t.get('id') + ':start' for g in s.get('groups') or [] for t in g.get('topics') or []}
                where[s.get('id')] = sum(1 for v in vs if (v.get('after') or v.get('section')) in ids or v.get('section') == s.get('id'))
            miss = [k for k, n in where.items() if n == 0]
            if miss: W('voices: sections without speaker highlights: %s (add 1–3 per section when the transcript covers them)' % ', '.join(miss))
            else: OK('Speaker highlights in every section (%d voices)' % len(vs))
    if c.get('lab') and len(c['lab'].get('fields') or []) < 4: W('lab.fields: use 5–7 fields (goal, context, sources, steps, output, control)')
    if c.get('challenge') and not (c['challenge'].get('criteria')): W('challenge.criteria: add the jury criteria with weights (they power the score simulator)')
    if c.get('how') and len(c['how'].get('prompts') or []) < 2: W('how.prompts: list the real prompts used with Cowork (2 or more)')

    # 2 · density and component variety (avoid the “one slide image + 3 bullets” layout)
    types, total, imgonly = {}, 0, 0
    for s in secs:
        bl = s.get('blocks') or []
        total += len(bl)
        if len(bl) < 2: E('section “%s”: only %d block(s). Rebuild each content slide as a block (3–8 per section)' % (s.get('id'), len(bl)))
        elif len(bl) < 3: W('section “%s”: only %d blocks; reference sections have 3–8' % (s.get('id'), len(bl)))
        elif (cfg or {}).get('depth') == 'deep' and len(bl) < 5: W('section “%s”: %d blocks; “in depth” asks for 5–8' % (s.get('id'), len(bl)))
        elif (cfg or {}).get('depth') == 'light' and len(bl) > 5: W('section “%s”: %d blocks; “straight to the point” asks for about 3' % (s.get('id'), len(bl)))
        if len(bl) > 9 and not s.get('groups'): W('section “%s” has %d blocks: add groups/topics so it gets a sub-index and a dropdown in the menu' % (s.get('id'), len(bl)))
        topics = {t.get('id') for g in s.get('groups') or [] for t in g.get('topics') or []}
        for b in bl:
            t = b.get('type')
            types[t] = types.get(t, 0) + 1
            if t not in REQ: E('section “%s”: unknown block type “%s”' % (s.get('id'), t)); continue
            for f in REQ[t]:
                if not b.get(f): E('section “%s”: block %s needs “%s”' % (s.get('id'), t, f))
            if t == 'media' and not (b.get('image') or b.get('video')): E('section “%s”: media block needs image or video' % s.get('id'))
            if t == 'image': imgonly += 1
            if b.get('topic') and b['topic'] not in topics: E('section “%s”: block topic “%s” is not in its groups' % (s.get('id'), b['topic']))
            if t == 'checklist' and len(b.get('verdicts') or []) != len(b.get('items') or []) + 1: E('section “%s”: checklist needs one verdict per score (items + 1)' % s.get('id'))
            if t == 'quiz':
                for q in b.get('items') or []:
                    if not isinstance(q.get('answer'), int) or not (0 <= q['answer'] < len(q.get('options') or [])): E('section “%s”: quiz question “%s” needs options and a valid answer index' % (s.get('id'), str(q.get('q'))[:40]))
            if t == 'orbit' and not (3 <= len(b.get('nodes') or []) <= 8): W('section “%s”: orbit works best with 3–8 nodes' % s.get('id'))
            if t == 'matrix':
                for r in b.get('rows') or []:
                    if len(r.get('values') or []) != len(b.get('cols') or []): E('section “%s”: matrix row “%s” needs one value per column' % (s.get('id'), r.get('label')))
    if total:
        OK('%d blocks, %d component types: %s' % (total, len(types), ', '.join('%s×%d' % kv for kv in sorted(types.items()))))
        if len(types) < 8: W('only %d component types: use more of the library (matrix, checklist, tabs, modes, orbit, quiz, estimator, flip, flow, steps, compare, kpis, hub, videos…)' % len(types))
        n_int = sum(v for k, v in types.items() if k in INTERACTIVE)
        if n_int < max(3, len(secs)): W('only %d interactive blocks: aim for at least one per section (modes, matrix, checklist, tabs, orbit, quiz, estimator, flip, videos)' % n_int)
        if imgonly / total > 0.25: W('%d%% of blocks are plain slide images: rebuild the slides as native components' % round(100 * imgonly / total))

    # 3 · references
    people = {p.get('id') for p in (c.get('people') or {}).get('items') or []}
    sec_ids = {s.get('id') for s in secs} | {'agenda', 'recap', 'lab', 'challenge', 'usecases', 'qa', 'people', 'how', 'download'}
    blk_ids = {b.get('id') for s in secs for b in s.get('blocks') or [] if b.get('id')} | {t.get('id') + ':start' for s in secs for g in s.get('groups') or [] for t in g.get('topics') or []}
    for a in ag:
        if a.get('section') and a['section'] not in sec_ids: E('agenda “%s”: section “%s” does not exist' % (a.get('title'), a['section']))
        for p in a.get('people') or []:
            if p not in people: E('agenda “%s”: person “%s” is not in people.items' % (a.get('title'), p))
    qa_ids = {q.get('id') for q in (c.get('qa') or {}).get('items') or []}
    qa_topics = {t.get('id') for t in (c.get('qa') or {}).get('topics') or []}
    for q in (c.get('qa') or {}).get('items') or []:
        if q.get('topic') and qa_topics and q['topic'] not in qa_topics: E('qa “%s”: topic “%s” is not in qa.topics' % (q.get('id'), q['topic']))
    for v in c.get('voices') or []:
        if v.get('person') not in people: E('voice “%s”: person “%s” is not in people.items' % (v.get('id'), v.get('person')))
        w = v.get('after') or v.get('section')
        if w not in sec_ids | blk_ids | {'pitch', 'criteria'}: E('voice “%s”: “%s” is not a section, block id or topic' % (v.get('id'), w))
        for q in v.get('qa') or []:
            if q not in qa_ids: E('voice “%s”: question “%s” does not exist' % (v.get('id'), q))
    for j in (c.get('challenge') or {}).get('jury') or []:
        if j not in people: E('challenge.jury: “%s” is not in people.items' % j)
    for lg, cc in content.items():
        rr = []; refs(cc, rr)
        for kind, key in rr:
            if key not in assets[kind]: E('%s: “%s:%s” not found in assets/%s' % (lg, kind, key, {'img': 'img', 'vid': 'video', 'file': 'files'}[kind]))

    # 4 · placeholders left from the kit skeleton
    for lg, cc in content.items():
        left = []
        def scan(o, path):
            if isinstance(o, dict):
                for k, v in o.items(): scan(v, path + '.' + k)
            elif isinstance(o, list):
                for i, v in enumerate(o): scan(v, '%s[%d]' % (path, i))
            elif isinstance(o, str) and 'TO FILL' in o:
                left.append(path.lstrip('.'))
        scan(cc, '')
        if left: E('%s: replace the “TO FILL” placeholders: %s%s' % (lg, ', '.join(left[:8]), ' …' if len(left) > 8 else ''))

    # 5 · language parity
    base = shape(c)
    for lg, cc in content.items():
        if cc is c: continue
        if shape(cc) != base: E('content/%s.json does not have the same structure as content/%s.json (same sections, blocks, items and ids in every language)' % (lg, lg0))
        else: OK('%s mirrors %s' % (lg, lg0))

    # 6 · built file
    out = os.path.join('dist', cfg.get('fileName') or (cfg.get('slug', 'event') + '.html'))
    if os.path.exists(out):
        h = open(out, encoding='utf-8').read()
        size = len(h.encode())
        if re.search(r'<(img|script|link|iframe|video|source)[^>]+(src|href)="https?:', h, re.I) or re.search(r'url\(\s*["\']?https?:', h, re.I):
            E('built file loads an external resource (CDN, font or remote image)')
        if re.search(r'\son[a-z]+\s*=\s*["\']', re.sub(r'<script[\s\S]*?</script>', '', h), re.I): E('built file has inline on… event handlers')
        if LEGAL_MARK not in h or LEGAL_URL not in h: E('built file: the attribution and legal notice are missing')
        lim = cfg.get('maxMB', 25)
        (E if size > lim * 1e6 else OK)('built file: %.1f MB (limit %d MB)' % (size / 1e6, lim))
    else:
        W('no built file yet: run python3 build.py')
    return report()


def report():
    print('\nSTRUCTURE CHECK · Cowork Event App template v2.2\n')
    for m in oks: print('  ✓ ' + m)
    for m in warns: print('  ! ' + m)
    for m in errors: print('  ✗ ' + m)
    print('\n%d error(s), %d warning(s)' % (len(errors), len(warns)))
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
