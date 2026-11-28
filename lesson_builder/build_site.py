#!/usr/bin/env python3
"""
Build the Anthocyan AI v8 homepage (about.html) and lesson library (lessons.html)
from lesson_builder/catalog.json, which render.py writes after rendering specs.

Run render.py first, then:
    py lesson_builder/build_site.py
"""

import json
import sys
from pathlib import Path

from render import escape_attr, escape_text, icon

ROOT = Path(__file__).resolve().parent.parent
CATALOG_PATH = ROOT / "lesson_builder" / "catalog.json"

CATEGORY_ORDER = [
    "Mechanics", "Electromagnetism", "Gravitation & Astrophysics", "Thermodynamics",
    "Fluids", "Waves & Optics", "Quantum", "Relativity",
    "Algebra", "Trigonometry", "Calculus", "Geometry", "Statistics",
]
CATEGORY_ICON = {
    "Mechanics": "gear",
    "Electromagnetism": "bolt",
    "Gravitation & Astrophysics": "orbit",
    "Thermodynamics": "thermometer",
    "Fluids": "droplet",
    "Waves & Optics": "wave",
    "Quantum": "atom",
    "Relativity": "clock",
    "Algebra": "function",
    "Trigonometry": "wave",
    "Calculus": "calculus",
    "Geometry": "shapes",
    "Statistics": "chart",
}
CATEGORY_BLURB = {
    "Mechanics": "Motion, forces, rotation and the physics of everyday machines.",
    "Electromagnetism": "Fields, circuits, induction and the laws that tie electricity to magnetism.",
    "Gravitation & Astrophysics": "Orbits, stars, black holes and the large-scale machinery of space.",
    "Thermodynamics": "Heat, work, entropy and the limits of engines and refrigerators.",
    "Fluids": "Pressure, flow, buoyancy and the strange behaviour of liquids and gases.",
    "Waves & Optics": "Oscillations, sound, light and the interference patterns behind colour.",
    "Quantum": "Wavefunctions, quantisation and the experiments that broke classical intuition.",
    "Relativity": "Spacetime, time dilation, energy and the geometry of gravity.",
    "Algebra": "Functions, roots and the structures that organise equations.",
    "Trigonometry": "Angles, identities and the circular motion behind every wave.",
    "Calculus": "Limits, derivatives, integrals and the mathematics of change.",
    "Geometry": "Conic sections and transformations, seen rather than memorised.",
    "Statistics": "Distributions, regression and making sense of noisy data.",
}

FEATURED_SLUGS = [
    "projectile_motion",
    "angular_momentum",
    "satellite_orbital_transfers",
    "dc_circuits_kirchhoff",
    "photoelectric_effect",
    "derivatives_tangent_lines",
]


def read_catalog():
    if not CATALOG_PATH.exists():
        raise SystemExit("catalog.json not found - run `py lesson_builder/render.py` first.")
    return json.loads(CATALOG_PATH.read_text(encoding="utf-8"))


def fmt_int(n):
    return "{:,}".format(int(n))


def plural(n, one, many=None):
    return one if int(n) == 1 else (many or one + "s")


def icon_svg(name):
    return icon(name)


HEADER_ICON_SUN = icon("sun", "icon-sun")
HEADER_ICON_MOON = icon("moon", "icon-moon")


def theme_script():
    return (
        "(function(){try{var t=localStorage.getItem('anthocyan_theme');"
        "if(t!=='dark'&&t!=='light'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}"
        "document.documentElement.setAttribute('data-theme',t);}"
        "catch(e){document.documentElement.setAttribute('data-theme','light');}})();"
    )


def head(title, description, extra_css=""):
    return (
        "<!DOCTYPE html>\n"
        '<html lang="en">\n'
        "<head>\n"
        '<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        "<title>%s</title>\n"
        '<meta name="description" content="%s">\n'
        '<meta name="theme-color" content="#0d9488">\n'
        '<link rel="icon" type="image/png" href="logo.png">\n'
        '<link rel="apple-touch-icon" href="logo.png">\n'
        "<script>%s</script>\n"
        '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
        '<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">\n'
        '<link rel="stylesheet" href="lesson_builder/core.css">\n'
        '<link rel="stylesheet" href="assets/site.css">\n'
        "%s"
        "</head>\n"
    ) % (escape_text(title), escape_attr(description), theme_script(), extra_css)


def brand():
    return (
        '<a class="brand" href="about.html" aria-label="Anthocyan AI home">'
        '<span class="brand-mark">%s</span>'
        "<span>Anthocyan<span class=\"brand-ai\">AI</span></span></a>"
    ) % icon("logo")


def header(current, mobile_keep="lessons"):
    links = [
        ("home", "Home", "about.html"),
        ("lessons", "Lessons", "lessons.html"),
        ("workspace", "Workspace", "8.1.html"),
    ]
    parts = []
    for key, label, href in links:
        active = ' aria-current="page"' if key == current else ""
        keep = " mobile-keep" if key == mobile_keep else ""
        parts.append('<a class="%s" href="%s"%s>%s</a>' % (keep.strip(), href, active, label))
    return (
        '<header class="site-header"><div class="header-inner">%s'
        '<nav class="header-nav" aria-label="Primary">%s</nav>'
        '<span class="version-pill">v8.1</span>'
        '<button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false">'
        "%s%s</button></div></header>"
    ) % (brand(), "".join(parts), HEADER_ICON_SUN, HEADER_ICON_MOON)


def footer(lesson_count):
    return (
        '<footer class="site-footer">'
        '<div class="footer-inner">'
        '<div class="footer-about">%s'
        "<p>Interactive physics and mathematics for people who want to see "
        "how the machinery works. Built to run in the browser, offline, without an account.</p></div>"
        '<div class="footer-cols">'
        '<div class="footer-col"><b>Learn</b>'
        '<a href="lessons.html">All %d lessons</a>'
        '<a href="lessons.html?subject=Physics">Physics</a>'
        '<a href="lessons.html?subject=Mathematics">Mathematics</a></div>'
        '<div class="footer-col"><b>Product</b>'
        '<a href="about.html">Home</a>'
        '<a href="8.1.html">Workspace 8.1</a>'
        '<a href="about.html#versions">What&rsquo;s new</a></div>'
        '<div class="footer-col"><b>Principles</b>'
        '<a href="about.html#inside">How lessons work</a>'
        '<a href="about.html#workspace">Cloud AI &amp; your key</a>'
        '<a href="about.html#versions">Local AI status</a></div>'
        "</div></div>"
        '<div class="footer-bottom">'
        "<span>&copy; 2026 Anthocyan AI</span>"
        "<span>%s Made for curious minds &middot; v8.1</span>"
        "</div></footer>"
    ) % (brand(), lesson_count, icon("logo"))


def lesson_card(entry, featured=False):
    cat = entry.get("category") or "Physics"
    subject = entry.get("subject") or "Physics"
    category_icon = CATEGORY_ICON.get(cat, "spark")
    tone = entry.get("brand") or "#0d9488"
    if not str(tone).startswith("#") or len(str(tone)) not in (4, 7):
        tone = "#0d9488"
    minutes = entry.get("minutes") or 10
    title = entry.get("title") or entry.get("slug", "Lesson")
    blurb = entry.get("blurb") or CATEGORY_BLURB.get(cat, "")
    href = entry.get("path") or ("lessons/%s.html" % entry.get("slug", ""))
    chapters = int(entry.get("chapters") or 0)
    sims = int(entry.get("sims") or 0)
    quiz = int(entry.get("quiz") or 0)
    badge = ""

    meta = []
    if chapters:
        meta.append("<span>%s %s</span>" % (icon("book"), "%d chapters" % chapters))
    if sims:
        meta.append("<span>%s %s</span>" % (icon("flask"), "%d sims" % sims))
    if quiz:
        meta.append("<span>%s %s questions</span>" % (icon("target"), quiz))

    search = " ".join([
        title, blurb, subject, cat, str(entry.get("slug", "")).replace("_", " "),
    ]).lower()

    data = (
        'data-title="%s" data-subject="%s" data-category="%s" data-minutes="%s" '
        'data-order="%s" data-search="%s"'
    ) % (
        escape_attr(title), escape_attr(subject), escape_attr(cat), escape_attr(minutes),
        escape_attr(entry.get("order", 0)), escape_attr(search),
    )
    return (
        '<article class="lesson-card" %s>%s'
        '<a href="%s">'
        '<div class="lesson-card-top">'
        '<span class="lesson-icon" style="--tone:%s">%s</span>'
        '<span class="lesson-kind">%s<b>%s</b></span>'
        '<span class="lesson-min">%s %d min</span>'
        "</div>"
        "<h3>%s</h3><p>%s</p>"
        '<div class="lesson-card-meta">%s</div>'
        '<span class="lesson-open">Open lesson %s</span>'
        "</a></article>"
    ) % (
        data, badge, escape_attr(href), escape_attr(tone), icon(category_icon),
        escape_text(subject), escape_text(cat), icon("clock"), minutes,
        escape_text(title), escape_text(blurb), "".join(meta), icon("arrow-right"),
    )


def stats(catalog):
    subjects = [e.get("subject") for e in catalog]
    return {
        "lessons": len(catalog),
        "physics": subjects.count("Physics"),
        "math": subjects.count("Mathematics"),
        "sims": sum(int(e.get("sims") or 0) for e in catalog),
        "quiz": sum(int(e.get("quiz") or 0) for e in catalog),
        "chapters": sum(int(e.get("chapters") or 0) for e in catalog),
        "categories": len({e.get("category") for e in catalog if e.get("category")}),
    }


def hero_visual():
    chart = (
        '<svg viewBox="0 0 420 224" role="img" aria-label="A parabola with a tangent line and a shaded area under the curve">'
        '<defs><pattern id="hv-grid" width="28" height="28" patternUnits="userSpaceOnUse">'
        '<path d="M28 0H0V28" fill="none" stroke="var(--canvas-grid)" stroke-width="1"/></pattern>'
        '<linearGradient id="hv-fill" x1="0" y1="0" x2="0" y2="1">'
        '<stop offset="0" stop-color="var(--accent-strong)" stop-opacity="0.26"/>'
        '<stop offset="1" stop-color="var(--accent-strong)" stop-opacity="0.02"/></linearGradient></defs>'
        '<rect width="420" height="224" fill="var(--canvas-bg)"/>'
        '<rect width="420" height="224" fill="url(#hv-grid)"/>'
        '<path d="M52 188H396M52 188V24" fill="none" stroke="var(--canvas-muted)" stroke-width="1.4"/>'
        '<path d="M78 176C150 176 160 48 280 48s96 128 112 128" fill="url(#hv-fill)" stroke="none"/>'
        '<path d="M78 176C150 176 160 48 280 48s96 128 112 128" fill="none" stroke="var(--accent-strong)" stroke-width="3"/>'
        '<path d="M190 128 332 44" fill="none" stroke="var(--amber)" stroke-width="2.2" stroke-dasharray="6 5"/>'
        '<circle cx="280" cy="48" r="5" fill="var(--amber)"/>'
        '<text x="288" y="39" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--amber)">slope = f&#8242;(x)</text>'
        '<text x="86" y="45" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="var(--canvas-muted)">y = f(x)</text>'
        '<text x="338" y="207" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--canvas-muted)">x</text>'
        '<text x="61" y="38" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="var(--canvas-muted)">y</text>'
        '<text x="210" y="207" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--accent)">area = &#8747; f(x) dx</text>'
        "</svg>"
    )
    return (
        '<div class="hero-visual" aria-hidden="true">'
        '<div class="floating-card fc-a">'
        '<span class="fc-icon">%s</span><div><b>4 live simulations</b><span>drag, pause, reset</span></div></div>'
        '<div class="visual-frame">'
        '<div class="visual-frame-top"><span class="visual-dot"></span><span class="visual-dot"></span>'
        '<span class="visual-dot"></span><span class="visual-file">derivatives_tangent_lines.lesson</span></div>'
        '<div class="visual-body">'
        '<div class="visual-eyebrow">Calculus &middot; Chapter 03</div>'
        '<div class="visual-title">Derivatives &amp; Tangent Lines</div>'
        '<div class="visual-chart">%s</div>'
        '<div class="visual-metrics">'
        '<div class="visual-metric"><span>slope</span><b>2.40</b></div>'
        '<div class="visual-metric"><span>point x&#8320;</span><b>1.50</b></div>'
        '<div class="visual-metric"><span>step &Delta;x</span><b>0.10</b></div>'
        "</div>"
        '<div class="visual-foot"><span class="visual-pill">%s 25-question check</span>'
        '<span class="visual-bars"><i></i><i></i><i></i><i></i><i></i></span></div>'
        "</div></div>"
        '<div class="floating-card fc-b">'
        '<span class="fc-icon">%s</span><div><b>Works offline</b><span>no account needed</span></div></div>'
        "</div>"
    ) % (icon("flask"), chart, icon("target"), icon("spark"))


def build_home(catalog, st):
    featured = []
    by_slug = {e.get("slug"): e for e in catalog}
    for slug in FEATURED_SLUGS:
        if slug in by_slug:
            featured.append(by_slug[slug])
    for entry in catalog:
        if len(featured) >= 6:
            break
        if entry not in featured:
            featured.append(entry)
    featured_html = "".join(lesson_card(e, True) for e in featured[:6])

    stats_html = "".join(
        '<div class="home-stat"><b>%s</b><span>%s</span></div>' % (value, label)
        for value, label in [
            (fmt_int(st["lessons"]), "interactive lessons"),
            (fmt_int(st["sims"]), "live simulations"),
            (fmt_int(st["quiz"]), "practice questions"),
            (str(st["categories"]), "subject areas"),
        ]
    )

    hero = (
        '<section class="hero home-hero"><div class="hero-inner">'
        '<div class="home-hero-copy">'
        '<div class="hero-badges"><span class="badge subject">Version 8.1</span>'
        '<span class="badge category">%d lessons</span>'
        '<span class="badge interactive">Runs offline</span></div>'
        '<h1 class="hero-title"><span class="hero-lead">Anthocyan AI</span>'
        '<span class="hero-main">Physics you can see. Mathematics you can move.</span></h1>'
        '<p class="hero-sub">A library where every equation has a simulation, every chapter has a '
        "worked example, and every idea can be tested. Built for students who want to understand "
        "the mechanism, not memorise the result.</p>"
        '<div class="hero-actions">'
        '<a class="btn btn-primary" href="lessons.html">%s Explore the library</a>'
        '<a class="btn btn-ghost" href="8.1.html">%s Open the workspace</a>'
        "</div>"
        '<div class="home-project-stats">%s</div>'
        "</div>%s</div></section>"
    ) % (st["lessons"], icon("grid"), icon("play"), stats_html, hero_visual())

    features = (
        '<section class="site-section" id="inside">'
        '<div class="site-section-head"><div>'
        '<div class="site-kicker">%s What is inside every lesson</div>'
        "<h2>Not a video. Not a wall of text. A working model.</h2>"
        "<p>Each lesson is a self-contained chapter that moves between explanation, experiment "
        "and practice. Nothing is hidden behind a login, and the simulations run on the page.</p>"
        "</div><a class=\"site-link\" href=\"lessons.html\">Browse all lessons %s</a></div>"
        '<div class="feature-grid">'
        '<article class="feature-card"><div class="feature-icon">%s</div>'
        "<h3>Simulations that answer back</h3>"
        "<p>Move a slider and the physics changes in front of you: trajectories bend, orbits shift, "
        "currents settle. Four live labs in every lesson, drawn on canvas at your screen&rsquo;s resolution.</p>"
        '<div class="feature-foot"><span class="feature-tag">4&ndash;5 sims / lesson</span>'
        '<span class="feature-tag">pause &amp; reset</span><span class="feature-tag">no plugins</span></div></article>'
        '<article class="feature-card"><div class="feature-icon">%s</div>'
        "<h3>Worked examples, then your turn</h3>"
        "<p>Every concept is followed by a fully solved example and two checks &mdash; one numeric, "
        "one conceptual. If you are stuck, the hint appears after a real attempt, not before.</p>"
        '<div class="feature-foot"><span class="feature-tag">6&ndash;8 chapters</span>'
        '<span class="feature-tag">12 checks</span><span class="feature-tag">MathJax typesetting</span></div></article>'
        '<article class="feature-card"><div class="feature-icon">%s</div>'
        "<h3>Practice that remembers</h3>"
        "<p>Twenty-five questions per lesson across five difficulty levels. Multiple choice marks "
        "instantly, short answers are graded with tolerance, and your progress stays in this browser.</p>"
        '<div class="feature-foot"><span class="feature-tag">5 levels</span>'
        '<span class="feature-tag">instant feedback</span><span class="feature-tag">saved locally</span></div></article>'
        "</div></section>"
    ) % (icon("spark"), icon("arrow-right"), icon("flask"), icon("target"), icon("chart"))

    featured_section = (
        '<section class="site-section tight" id="featured">'
        '<div class="site-section-head"><div>'
        '<div class="site-kicker">%s Start somewhere</div>'
        "<h2>Six lessons that show how the library works.</h2>"
        "<p>Each one opens with a simulation and ends with a quiz. Choose a subject, follow the thread, "
        "or jump straight to the full catalogue.</p>"
        "</div><a class=\"site-link\" href=\"lessons.html\">All %d lessons %s</a></div>"
        '<div class="lesson-grid featured">%s</div>'
        "</section>"
    ) % (icon("compass"), st["lessons"], icon("arrow-right"), featured_html)

    workspace = (
        '<section class="workspace-band" id="workspace"><div class="workspace-grid">'
        '<div class="workspace-copy">'
        '<div class="site-kicker">%s The workspace</div>'
        "<h2>A workspace for the messy part of learning.</h2>"
        "<p>When a lesson leaves a question open, the Anthocyan workspace is there: a study chat, "
        "a rephraser, a step-by-step solver and a planner. It works with your own cloud API key, "
        "so you choose the provider and keep control of the cost.</p>"
        '<div class="workspace-list">'
        '<div class="workspace-item"><span class="workspace-item-icon">%s</span>'
        "<div><b>Study chat</b><span>Ask follow-up questions about any lesson, with the page as context.</span></div></div>"
        '<div class="workspace-item"><span class="workspace-item-icon">%s</span>'
        "<div><b>Rephrase &amp; solve</b><span>Turn dense prose into plain language, or unpack a problem step by step.</span></div></div>"
        '<div class="workspace-item"><span class="workspace-item-icon">%s</span>'
        "<div><b>Plan a topic</b><span>Build a study sequence across the library and keep it beside your notes.</span></div></div>"
        "</div>"
        '<div class="workspace-note">%s<span><strong>Local AI models are coming soon.</strong> '
        "Local models now run privately in your browser after a one-time download; pick from 41 verified models in Settings. "
        "Cloud AI in the workspace is optional and uses a key you add.</span></div>"
        '<div class="hero-actions"><a class="btn btn-primary" href="8.1.html">Open workspace 8.1 %s</a></div>'
        "</div>"
        '<div class="workspace-window" aria-label="Preview of the Anthocyan workspace">'
        '<div class="workspace-window-top"><span class="visual-dot"></span><span class="visual-dot"></span>'
        '<span class="visual-dot"></span><span class="win-title">Study session &middot; angular_momentum</span>'
        '<span class="win-badge">Your API key</span></div>'
        '<div class="workspace-window-body">'
        '<div class="win-message user"><span class="win-avatar">%s</span>'
        '<div class="win-bubble">Why does a skater speed up when she pulls her arms in?</div></div>'
        '<div class="win-message"><span class="win-avatar">%s</span>'
        '<div class="win-bubble">Angular momentum is conserved when no external torque acts, so '
        '<em>L = I&omega;</em> stays fixed. Pulling the arms in lowers the moment of inertia <em>I</em>; '
        'the angular speed must rise to compensate.'
        '<span class="win-formula">L = I&#8321;&omega;&#8321; = I&#8322;&omega;&#8322;</span></div></div>'
        '<div class="win-message"><span class="win-avatar">%s</span>'
        '<div class="win-typing"><i></i><i></i><i></i></div></div>'
        "</div>"
        '<div class="win-input">Ask about this lesson&hellip;<span class="win-send">%s</span></div>'
        "</div></div></section>"
    ) % (
        icon("spark"), icon("book"), icon("code"), icon("layers"), icon("spark"), icon("arrow-right"),
        icon("eye"), icon("logo"), icon("spark"), icon("arrow-right"),
    )

    timeline_items = [
        ("8.1", "November 2026", "Three hundred lessons and a full AI shelf",
         "One hundred eighty-six more lessons across all STEM and humanities subjects, longer lessons "
         "with review questions, eleven cloud providers, forty-one verified local models, sixty-five "
         "offline chat tools, a rewritten humanizer, and a ten-game arcade.", True),
        ("8.0", "November 2026", "A rebuilt library and a cleaner workspace",
         "One hundred new lessons, a unified light/dark design system, working simulations and quizzes, "
         "and version 8.0 of the workspace. Local AI is explicitly marked as in development.", False),
        ("7.1", "2026", "Local model experiments",
         "Added experimental local-model selectors and the first lesson-library prototype. The local "
         "runtime was unreliable, so those controls are retired in 8.0.", False),
        ("7.0", "2026", "The interactive workspace",
         "Chat, rephrase, solve and planning tools in one page, backed by a cloud provider of your choosing.", False),
        ("6.x", "2025", "The first simulations",
         "Early standalone lessons built around canvas experiments and handwritten explanations.", False),
    ]
    timeline = "".join(
        '<div class="timeline-item%s"><div class="timeline-version">v%s</div>'
        '<div class="timeline-body"><b>%s<span class="timeline-date">%s</span></b><p>%s</p></div></div>'
        % (" current" if current else "", version, escape_text(title), escape_text(date), escape_text(body))
        for version, date, title, body, current in timeline_items
    )
    versions_section = (
        '<section class="site-section" id="versions">'
        '<div class="site-section-head"><div>'
        '<div class="site-kicker">%s Version history</div>'
        "<h2>What changed in 8.1 &mdash; the library triples and AI arrives.</h2>"
        "<p>Three hundred lessons, eleven cloud providers, forty-one local models that run in your "
        "browser, and dozens of offline tools. Older entries below preserve what each version added.</p>"
        "</div></div>"
        '<div class="timeline">%s</div>'
        "</section>"
    ) % (icon("clock"), timeline)

    cta = (
        '<section class="cta-band"><div class="cta-inner"><div>'
        "<h2>Pick a lesson. Change a variable. See what happens.</h2>"
        "<p>Start with a simulation, follow the worked example, then test yourself. No account, no setup, "
        "no waiting for a model to download.</p></div>"
        '<div class="cta-actions"><a class="btn btn-primary" href="lessons.html">%s Open the library</a>'
        '<a class="btn btn-ghost" href="8.1.html">%s Workspace 8.1</a></div>'
        "</div></section>"
    ) % (icon("grid"), icon("play"))

    body = (
        "<body>"
        '<a class="skip-link" href="#main">Skip to content</a>'
        + header("home", "lessons")
        + '<main id="main" class="site-main">'
        + hero + features + featured_section + workspace + versions_section + cta
        + "</main>"
        + footer(st["lessons"])
        + '<script src="assets/site.js"></script></body></html>\n'
    )
    title = "Anthocyan AI · Interactive physics and mathematics"
    description = (
        "%d interactive physics and mathematics lessons with live simulations, worked examples, "
        "and five-level practice. Runs in your browser, offline." % st["lessons"]
    )
    return head(title, description) + body


def build_library(catalog, st):
    by_cat = {}
    for entry in catalog:
        by_cat.setdefault(entry.get("category") or "Physics", []).append(entry)
    present_cats = [c for c in CATEGORY_ORDER if c in by_cat]
    for cat in by_cat:
        if cat not in present_cats:
            present_cats.append(cat)

    cards = "".join(lesson_card(e) for e in catalog)

    tabs = (
        '<button class="filter-tab" type="button" data-subject="all" aria-pressed="true">'
        "All <span>%d</span></button>"
        '<button class="filter-tab" type="button" data-subject="Physics" aria-pressed="false">'
        "Physics <span>%d</span></button>"
        '<button class="filter-tab" type="button" data-subject="Mathematics" aria-pressed="false">'
        "Mathematics <span>%d</span></button>"
    ) % (st["lessons"], st["physics"], st["math"])

    category_options = ['<option value="all">All categories</option>']
    for cat in present_cats:
        n = len(by_cat.get(cat, []))
        category_options.append('<option value="%s">%s (%d)</option>' % (escape_attr(cat), escape_text(cat), n))

    hero = (
        '<section class="hero library-hero"><div class="hero-inner">'
        '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="about.html">Home</a>'
        '<span class="sep">/</span><span class="current">Lesson library</span></nav>'
        '<div class="hero-badges"><span class="badge subject">%d lessons</span>'
        '<span class="badge category">%d subject areas</span>'
        '<span class="badge interactive">%s simulations</span></div>'
        "<h1 class=\"hero-title\"><span class=\"hero-lead\">The library</span>"
        '<span class="hero-main">%d lessons. One place to get curious.</span></h1>'
        "<p class=\"hero-sub\">Physics and mathematics, written as interactive chapters. Every lesson "
        "includes six or more chapters, four or more live simulations, worked examples and a final check with review questions. "
        "Filter by subject, search the catalogue, or start with whatever you are stuck on.</p>"
        '<div class="library-stats">'
        '<span class="library-stat"><b>%d</b> physics</span>'
        '<span class="library-stat"><b>%d</b> mathematics</span>'
        '<span class="library-stat"><b>%s</b> simulations</span>'
        '<span class="library-stat"><b>%s</b> quiz questions</span>'
        "</div></div></section>"
    ) % (
        st["lessons"], st["categories"], fmt_int(st["sims"]), st["lessons"],
        st["physics"], st["math"], fmt_int(st["sims"]), fmt_int(st["quiz"]),
    )

    toolbar = (
        '<div class="library-toolbar">'
        '<div class="search-box">%s'
        '<input id="lesson-search" type="search" placeholder="Search lessons, topics or keywords" '
        'aria-label="Search lessons" autocomplete="off" spellcheck="false">'
        '<button class="search-clear" id="search-clear" type="button" aria-label="Clear search">%s</button>'
        "</div>"
        '<div class="filter-tabs" role="group" aria-label="Filter by subject">%s</div>'
        '<div class="select-wrap category"><select id="category-filter" aria-label="Filter by category">%s</select>%s</div>'
        '<div class="select-wrap sort"><select id="sort-filter" aria-label="Sort lessons">'
        '<option value="recommended">Recommended order</option>'
        '<option value="az">Title A&ndash;Z</option>'
        '<option value="shortest">Shortest first</option>'
        "</select>%s</div>"
        "</div>"
    ) % (icon("search"), icon("x"), tabs, "".join(category_options), icon("chevron-down"), icon("chevron-down"))

    resultbar = (
        '<div class="library-resultbar">'
        '<span id="result-count">Showing <b>%d</b> of %d lessons</span>'
        '<span class="active-filter" id="active-filter" style="display:none">'
        '<span id="active-filter-text"></span>'
        '<button type="button" aria-label="Clear filters">%s</button></span>'
        "</div>"
    ) % (st["lessons"], st["lessons"], icon("x"))

    empty = (
        '<div class="library-empty" id="library-empty">%s'
        "<h3>No lessons match that search.</h3>"
        "<p>Try a broader keyword, or clear the filters and browse the whole library.</p>"
        '<button class="btn btn-primary" type="button" data-reset-filters>Show all lessons</button>'
        "</div>"
    ) % icon("compass")

    shell = (
        '<div class="library-shell">%s%s'
        '<div class="lesson-grid library-grid" id="lesson-grid">%s</div>'
        "%s"
        '<noscript><div class="library-noscript">Search and filtering need JavaScript. '
        "All %d lesson cards are still listed below.</div></noscript>"
        "</div>"
    ) % (toolbar, resultbar, cards, empty, st["lessons"])

    body = (
        "<body>"
        '<a class="skip-link" href="#main">Skip to content</a>'
        + header("lessons", "workspace")
        + '<main id="main" class="site-main">' + hero + shell + "</main>"
        + footer(st["lessons"])
        + '<script src="assets/site.js"></script></body></html>\n'
    )
    title = "Lesson library · Anthocyan AI"
    description = (
        "Browse %d interactive physics and mathematics lessons with live simulations, "
        "worked examples and practice questions." % st["lessons"]
    )
    return head(title, description) + body


def main():
    catalog = read_catalog()
    st = stats(catalog)
    if not catalog:
        raise SystemExit("catalog is empty - render some lessons first")

    home = build_home(catalog, st)
    library = build_library(catalog, st)
    for name, doc in (("about.html", home), ("lessons.html", library)):
        with open(ROOT / name, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(doc)
    print("Built about.html (%s) and lessons.html (%s) with %d lessons." % (
        "{:,} bytes".format(len(home.encode("utf-8"))),
        "{:,} bytes".format(len(library.encode("utf-8"))),
        st["lessons"],
    ))


if __name__ == "__main__":
    sys.exit(main())
