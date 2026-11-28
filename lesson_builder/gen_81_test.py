"""Generate a minimal synthetic 8.1 spec to test the v8.1 pipeline end to end."""
import json, sys
from pathlib import Path

slug = sys.argv[1] if len(sys.argv) > 1 else "logic_arguments"
d = Path("lesson_builder/specs") / slug
d.mkdir(parents=True, exist_ok=True)

para = ("This is a synthetic validation paragraph written only to exercise the lesson "
        "builder pipeline with enough words to pass every length gate cleanly and quietly. "
        "It carries a small equation $x^2 + y^2 = r^2$ plus a <strong>defined term</strong> "
        "so that prose, math, and markup paths are all covered by the render.")
assert 45 <= len(para.split()) <= 110, len(para.split())

chapters = []
for i in range(1, 9):
    ch = {
        "title": "Test Chapter %d" % i,
        "paragraphs": [para, para, para],
        "formula": {"heading": "KEY RELATION · test", "tex": "$$E = %d$$" % i,
                    "note": "A synthetic note defining the symbol E for chapter %d." % i},
        "figure": {"caption": "Synthetic test figure for chapter %d." % i},
        "example": {"title": "Synthetic example", "problem": "Compute $%d + %d$." % (i, i),
                    "steps": ["Add %d and %d to get %d." % (i, i, 2 * i)], "result": "$%d$" % (2 * i)},
        "checks": [
            {"question": "What is %d plus %d?" % (i, i), "answer": 2 * i, "placeholder": "Enter a number"},
            {"question": "Name the test keyword.", "answer": ["synthetic"], "placeholder": "Enter a keyword"},
        ],
    }
    if i in (2, 4, 6, 8):
        ch["miniSim"] = {
            "type": "graph", "title": "Mini %d" % i, "description": "Synthetic mini.",
            "config": {"mode": "quadratic"},
            "sliders": [
                {"key": "a", "label": "a", "min": -3, "max": 3, "step": 0.1, "value": 1, "unit": ""},
                {"key": "b", "label": "b", "min": -3, "max": 3, "step": 0.1, "value": 0, "unit": ""},
            ],
        }
    chapters.append(ch)

content = {
    "slug": slug, "title": "Synthetic Test", "subtitle": "A synthetic subtitle for pipeline validation only.",
    "heroLead": "Pipeline Test", "overview": "Synthetic overview for pipeline validation.",
    "sim": {"type": "chem", "title": "Synthetic lab", "description": "Synthetic sim.",
            "config": {"mode": "titration"},
            "sliders": [
                {"key": "concentration", "label": "C", "min": 0.01, "max": 1, "step": 0.01, "value": 0.1, "unit": "M"},
                {"key": "temperature", "label": "T", "min": 0, "max": 100, "step": 1, "value": 25, "unit": "C"},
                {"key": "volume", "label": "V", "min": 10, "max": 50, "step": 1, "value": 25, "unit": "mL"},
            ]},
    "chapters": chapters,
}
figs = []
for i in range(1, 9):
    svg = ('<svg viewBox="0 0 800 450" width="100%%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img">'
           '<rect width="800" height="450" fill="#ffffff"/>'
           '<text x="400" y="60" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="20" fill="#0f172a">Test figure %d</text>'
           '<line x1="60" y1="400" x2="740" y2="400" stroke="#64748b" stroke-width="2"/>'
           '<text x="120" y="380" font-family="Inter, system-ui, sans-serif" font-size="14" fill="#4f46e5">alpha</text>'
           '<text x="400" y="380" font-family="Inter, system-ui, sans-serif" font-size="14" fill="#16a34a">beta</text>'
           '<text x="680" y="380" font-family="Inter, system-ui, sans-serif" font-size="14" fill="#d97706">gamma</text>'
           '</svg>' % i)
    figs.append({"caption": "Synthetic figure %d." % i, "svg": svg})

quiz, n = [], 0
for dd in range(1, 6):
    for k in range(8):
        n += 1
        if k % 2 == 0:
            quiz.append({"t": "mc", "d": dd, "q": "Synthetic question %d?" % n,
                         "o": ["alpha", "beta", "gamma", "delta"], "a": n % 4})
        else:
            quiz.append({"t": "sa", "d": dd, "q": "Synthetic numeric %d?" % n, "a": n})
review = [{"t": "sa", "q": "Synthetic review %d?" % i, "a": i} for i in range(1, 11)]

(d / "content.json").write_text(json.dumps(content), encoding="utf-8")
(d / "figures.json").write_text(json.dumps({"figures": figs}), encoding="utf-8")
(d / "quiz.json").write_text(json.dumps({"quiz": quiz, "review": review}), encoding="utf-8")
print("wrote synthetic 8.1 spec for", slug)
