import json, re
topics = json.load(open('lesson_builder/topics.json', encoding='utf-8'))
slugs = [x['slug'] for x in topics]
dupes = sorted(set(s for s in slugs if slugs.count(s) > 1))
print('topics:', len(topics), 'v81:', sum(1 for x in topics if x.get('specVersion') == '8.1'))
print('dupes:', dupes or 'none')
src = open('lesson_builder/render.py', encoding='utf-8').read()
m = re.search(r'ICON_ALIASES = \{(.*?)\n\}', src, re.S)
aliases = dict(re.findall(r'"([a-z0-9-]+)": "([a-z0-9-]+)"', m.group(1))) if m else {}
m2 = re.search(r'ICONS = \{(.*?)\n\}', src, re.S)
keys = set(re.findall(r'^    "([a-z0-9-]+)":', m2.group(1), re.M)) if m2 else set()
bad = []
for x in topics:
    ic = x.get('icon', '')
    key = ic[3:] if ic.startswith('fa-') else ic
    key = aliases.get(key, key)
    if key not in keys:
        bad.append((x['slug'], ic))
print('alias entries:', len(aliases), 'icon keys:', len(keys))
print('unresolved icons:', bad or 'none')
