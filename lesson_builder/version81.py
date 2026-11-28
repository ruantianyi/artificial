"""One-shot 8.0 -> 8.1 version bump. Exact-match replacements; aborts before writing on mismatch."""
jobs = []

# 8.1.html: bump 8.0 -> 8.1 on every line except mathjs CDN pins + lesson count.
p = '8.1.html'
lines = open(p, 'rb').read().split(b'\n')
changed = []
for i, ln in enumerate(lines):
    if b'mathjs' in ln:
        continue
    new = ln.replace(b'8.0', b'8.1').replace(b'100+ interactive lessons', b'300+ interactive lessons')
    if new != ln:
        changed.append((i + 1, ln))
        lines[i] = new
print('8.1.html lines changed:', len(changed))
for n, ln in changed:
    print('  L%d: %s' % (n, ln[:110].decode('utf-8', 'replace')))
assert len(changed) >= 10, 'too few version lines?'
jobs.append((p, b'\n'.join(lines)))

# server.py
p = 'server.py'
t = open(p, 'rb').read()
pairs = [(b'version="8.0"', b'version="8.1"', 1), (b'"active_version": "8.0"', b'"active_version": "8.1"', 1),
         (b'8.0.html', b'8.1.html', None)]
for old, new, n in pairs:
    c = t.count(old)
    print('server.py', old[:40], 'x%d' % c)
    assert n is None or c == n
    t = t.replace(old, new)
jobs.append((p, t))

# manifest.json / sw.js / index.html
p = 'manifest.json'
t = open(p, 'rb').read()
assert t.count(b'"start_url": "8.0.html"') == 1
jobs.append((p, t.replace(b'"start_url": "8.0.html"', b'"start_url": "8.1.html"')))
p = 'sw.js'
t = open(p, 'rb').read()
assert t.count(b'anthocyan-v8-cache-v1') == 1 and t.count(b"'./8.0.html'") == 1
jobs.append((p, t.replace(b'anthocyan-v8-cache-v1', b'anthocyan-v8.1-cache-v1').replace(b"'./8.0.html'", b"'./8.1.html'")))
p = 'index.html'
t = open(p, 'rb').read()
c1, c2 = t.count(b'"8.0.html"'), t.count(b'Anthocyan AI 8.0')
print('index.html router refs:', c1, 'title refs:', c2)
t = t.replace(b'"8.0.html"', b'"8.1.html"').replace(b'Anthocyan AI 8.0', b'Anthocyan AI 8.1')
jobs.append((p, t))

for path, data in jobs:
    open(path, 'wb').write(data)
print('WROTE', len(jobs), 'files')
