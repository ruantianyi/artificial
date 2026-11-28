"""8.1 final gate: audit + encode + icons + render 300 + rebuild + verify counts."""
import json, re, subprocess, sys
from pathlib import Path

PY = r'C:\Users\ruant\AppData\Local\Programs\Python\Python39\python.exe'
fails = []

def run(cmd, label):
    print('=== ' + label + ' ===', flush=True)
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.stdout:
        print(r.stdout[-1500:])
    if r.returncode != 0:
        print('STDERR:', (r.stderr or '')[-1500:])
        fails.append(label)
    return r

run(['node', 'lesson_builder/audit_specs.js'], 'audit-300')
run(['node', 'lesson_builder/encode_scan.js'], 'encode')
run([PY, 'lesson_builder/check_icons.py'], 'icons')
r = run([PY, 'lesson_builder/render.py', '--quiet'], 'render-300')
run([PY, 'lesson_builder/build_site.py'], 'rebuild-site')

print('=== verify-counts ===')
try:
    cat = json.load(open('lesson_builder/catalog.json', encoding='utf-8'))
    lessons = cat if isinstance(cat, list) else cat.get('lessons', [])
    print('catalog entries:', len(lessons))
    assert len(lessons) == 300, 'catalog != 300'
    missing = [e.get('path') for e in lessons if e.get('path') and not Path(e['path']).exists()]
    assert not missing, 'missing files: %s' % missing[:5]
    lib = open('lessons.html', encoding='utf-8').read()
    slugs = set(re.findall(r'lessons/([a-z0-9_]+)\.html', lib))
    print('unique lesson links in lessons.html:', len(slugs))
    assert len(slugs) == 300, 'library != 300 lessons'
    about = open('about.html', encoding='utf-8').read()
    assert '8.1' in about and '300' in about, 'about page missing 8.1/300 markers'
    print('about.html: 8.1 + 300 markers present')
    rep = json.load(open('lesson_builder/build-report.json', encoding='utf-8'))
    errs = [e for e in rep if e.get('errors')]
    warns = sum(len(e.get('warnings', [])) for e in rep)
    print('build errors:', len(errs), 'warnings:', warns)
    assert not errs, 'render errors present'
except AssertionError as e:
    print('VERIFY-FAIL:', e)
    fails.append('verify-counts')

print()
if fails:
    print('GATE FAILED:', fails)
    sys.exit(1)
print('STATIC GATE ALL PASS: 300 lessons audited, rendered, linked')
