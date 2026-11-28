import re, json, sys
p = sys.argv[1] if len(sys.argv) > 1 else 'lessons/logic_arguments.html'
h = open(p, encoding='utf-8').read()
m = re.search(r'<script id="lesson-data"[^>]*>(.*?)</script>', h, re.S)
d = json.loads(m.group(1))
print('quiz:', len(d['quiz']))
print('sim:', d['content']['sim']['type'], 'chapters:', len(d['content']['chapters']),
      'minis:', sum(1 for c in d['content']['chapters'] if c.get('miniSim')))
