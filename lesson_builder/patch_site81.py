"""One-shot build_site.py 8.1 update. Exact-match pairs; aborts before writing on mismatch."""
p = 'lesson_builder/build_site.py'
t = open(p, 'rb').read()
pairs = [
    # specific first: stale local-model sentence (consumes one v8.0)
    (b'They are not wired into v8.0 yet, so the local-model controls stay clearly marked as unavailable. ',
     b'Local models now run privately in your browser after a one-time download; pick from 41 verified models in Settings. ', 1),
    (b'8.0.html', b'8.1.html', 5),
    (b'v8.0', b'v8.1', 2),
    (b'Version 8.0', b'Version 8.1', 1),
    (b'Workspace 8.0', b'Workspace 8.1', 2),
    (b'workspace 8.0', b'workspace 8.1', 1),
    (b'4 sims / lesson', b'4&ndash;5 sims / lesson', 1),
    (b'6 chapters</span>', b'6&ndash;8 chapters</span>', 1),
    (b'includes six chapters, four live simulations, worked examples and a twenty-five question check. ',
     b'includes six or more chapters, four or more live simulations, worked examples and a final check with review questions. ', 1),
]
for old, new, n in pairs:
    c = t.count(old)
    print('%-50r x%d (want %s)' % (old[:50], c, n))
    assert n is None or c == n, 'MISMATCH, aborting'
    t = t.replace(old, new)
open(p, 'wb').write(t)
print('WROTE', p)
