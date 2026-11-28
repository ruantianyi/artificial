#!/usr/bin/env python3
"""
Anthocyan AI lesson renderer v8.

Reads topic definitions (topics.json) and per-topic content specs
(specs/<slug>/content.json, figures.json, quiz.json), validates them, and
renders self-contained interactive lesson pages into lessons/<slug>.html.

Also writes lesson_builder/catalog.json, consumed by the rebuilt library page.

Usage:
    py lesson_builder/render.py
    py lesson_builder/render.py --only projectile_motion
    py lesson_builder/render.py --no-legacy
"""

import argparse
import html as htmlmod
import json
import math
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BUILDER = ROOT / "lesson_builder"
LESSONS_DIR = ROOT / "lessons"
SPECS_DIR = BUILDER / "specs"
CORE_CSS_PATH = BUILDER / "core.css"
CORE_JS_PATH = BUILDER / "core.js"
TOPICS_PATH = BUILDER / "topics.json"
CATALOG_PATH = BUILDER / "catalog.json"
REPORT_PATH = BUILDER / "build-report.json"

ALLOWED_ENGINES = {
    "projectile", "forces", "oscillator", "rotation", "collision", "energy",
    "field", "circuit", "wave", "orbit", "gravity", "gas", "thermo", "fluid",
    "optics", "quantum", "relativity", "trig", "graph", "vector",
    "probability", "stats", "series",
    "chem", "bio", "cs", "timeline", "earth", "econ", "matrix", "art", "text",
}

SLIDER_KEYS = {
    "chem": {"concentration", "temperature", "volume", "rate"},
    "bio": {"growthRate", "capacity", "initial", "predation"},
    "cs": {"n", "speed", "a", "b"},
    "timeline": {"year", "span", "zoom"},
    "earth": {"latitude", "tilt", "day", "co2"},
    "econ": {"supply", "demand", "rate", "years"},
    "matrix": {"a", "b", "c", "d"},
    "art": {"hue", "saturation", "light", "mix"},
    "text": {"topN", "minLen", "chapter", "sort"},
    "projectile": {"v0", "angle", "g", "height"},
    "forces": {"mass", "angle", "mu", "applied"},
    "oscillator": {"amplitude", "frequency", "damping", "length"},
    "rotation": {"torque", "inertia", "radius", "omega0"},
    "collision": {"m1", "m2", "v1", "restitution"},
    "energy": {"mass", "height", "mu", "springK"},
    "field": {"q1", "q2", "distance", "speed"},
    "circuit": {"voltage", "resistance", "capacitance", "frequency"},
    "wave": {"amplitude", "frequency", "wavelength", "phase"},
    "orbit": {"altitude", "eccentricity", "centralMass", "speedFactor"},
    "gravity": {"mass", "radius", "energy", "angularMomentum"},
    "gas": {"temperature", "volume", "particles", "moles"},
    "thermo": {"Th", "Tc", "ratio", "entropy"},
    "fluid": {"speed", "areaRatio", "density", "depth"},
    "optics": {"objectDistance", "focalLength", "index", "slitSpacing"},
    "quantum": {"n", "wellWidth", "barrierHeight", "photonEnergy"},
    "relativity": {"beta", "distance", "time", "mass"},
    "trig": {"amplitude", "frequency", "phase", "angle"},
    "graph": {"a", "b", "c", "x0"},
    "vector": {"ax", "ay", "bx", "by"},
    "probability": {"n", "p", "mean", "sd"},
    "stats": {"slope", "intercept", "noise", "n"},
    "series": {"n", "r", "x"},
}

PLACEHOLDER_RE = re.compile(
    r"\[(?:insert|todo|tbd|placeholder)[^\]]*\]|\bTODO\b|\bTBD\b|lorem ipsum|"
    r"\bplaceholder (?:text|here)\b|\binsert (?:text|content|here)\b",
    re.I,
)

ICONS = {
    "logo": '<path d="M12 2.2 20 6.7v9L12 21.8 4 15.7v-9L12 2.2Z"/><path d="M12 6.6 16 9v5l-4 2.4L8 14V9l4-2.4Z"/>',
    "book": '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    "home": '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/>',
    "grid": '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    "spark": '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    "flask": '<path d="M9 3h6M10 3v6.5L4.6 18a2 2 0 0 0 1.7 3h11.4a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M7.5 15h9"/>',
    "play": '<path d="m8 5 11 7-11 7V5Z"/>',
    "check": '<path d="m4 12.5 5 5L20 6.5"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    "layers": '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    "arrow-left": '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    "moon": '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 9 0 0 0 9.8 9.8Z"/>',
    "compass": '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    "target": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    "code": '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
    "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    "external": '<path d="M14 3h7v7M21 3l-9 9"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
    "bolt": '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
    "atom": '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4.5"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-60 12 12)"/>',
    "droplet": '<path d="M12 2.7 6.8 9.4a7 7 0 1 0 10.4 0L12 2.7Z"/>',
    "thermometer": '<path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0Z"/><path d="M12 17v-6"/>',
    "wave": '<path d="M2 12c2.5 0 2.5-6 5-6s2.5 12 5 12 2.5-6 5-6 2.5 6 5 6"/>',
    "chart": '<path d="M4 19V5M4 19h16"/><path d="m7 15 4-5 3 3 5-7"/>',
    "function": '<path d="M7 20c4 0 4-16 8-16"/><path d="M5 9h7"/><path d="M9 20h5"/>',
    "shapes": '<circle cx="7" cy="7" r="3"/><rect x="14" y="4" width="6" height="6" rx="1"/><path d="m7 14 4 7H3l4-7Z"/>',
    "orbit": '<circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-30 12 12)"/><circle cx="20.5" cy="8" r="1.4"/>',
    "calculus": '<path d="M17 3c-3 8-4 14-3 18"/><path d="M9 3h8"/><path d="M7 21h8"/>',
    "sigma": '<path d="M18 4H7l5 8-5 8h11"/>',
    "dice": '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1"/><circle cx="16" cy="8" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="8" cy="16" r="1"/><circle cx="16" cy="16" r="1"/>',
    "infinity": '<path d="M6 8a4 4 0 1 0 0 8c4 0 8-8 12-8a4 4 0 1 1 0 8c-4 0-8-8-12-8Z"/>',
    "rocket": '<path d="M5 15c-1 3-1 5-1 5s2 0 5-1"/><path d="M14.5 4.5C18 3 21 3 21 3s0 3-1.5 6.5L13 16l-5-5 6.5-6.5Z"/><circle cx="15.5" cy="8.5" r="1.3"/>',
    "magnet": '<path d="M6 3v8a6 6 0 0 0 12 0V3"/><path d="M6 8h4M14 8h4"/>',
    "eye": '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    "scale": '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 6h6L5 7ZM19 7l-3 6h6l-3-6Z"/>',
    "gear": '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    "globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    "star": '<path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.2 6L12 16.8 6.6 19.6l1.2-6-4.5-4.2 6.1-.8L12 3Z"/>',
    "wind": '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8a2 2 0 1 1-2 2"/>',
    "plane": '<path d="m21 3-7 18-4-7-7-4 18-7Z"/><path d="M10 14 21 3"/>',
    "mountain": '<path d="m3 20 6-12 4 7 2-3 6 8H3Z"/>',
    "network": '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="m6.5 7.5 4 8M17.5 7.5l-4 8M7 6h10"/>',
    "broadcast": '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13"/>',
    "gauge": '<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 14 4-4"/><circle cx="12" cy="18" r="1"/>',
    "weight": '<path d="M6 8h12l3 12H3L6 8Z"/><path d="M9 8a3 3 0 1 1 6 0"/>',
    "cube": '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    "half-circle": '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
    "rotate": '<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>',
    "music": '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    "volume": '<path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
    "battery": '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M6 10v4M10 10v4M14 10v4"/>',
    "plug": '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8ZM12 17v5"/>',
    "chip": '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3"/>',
    "location": '<path d="m21 3-9 18-2-7-7-2 18-9Z"/>',
    "trend": '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    "ellipsis": '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    "ruler": '<rect x="2" y="8" width="20" height="8" rx="2"/><path d="M6 8v4M10 8v4M14 8v4M18 8v4"/>',
    "x": '<path d="M18 6 6 18M6 6l12 12"/>',
    "search": '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    "move": '<path d="M12 2v20M2 12h20"/><path d="m9 5 3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>',
    "brain": '<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3c0 2 1 3 3 3V3c-2 0-3 1-3 3Z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3c0 2-1 3-3 3V3c2 0 3 1 3 3Z"/>',
    "bridge": '<path d="M2 18h20"/><path d="M4 18V9M20 18V9"/><path d="M4 12c4-5 12-5 16 0"/><path d="M12 8v10"/>',
    "briefcase": '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    "building": '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
    "city": '<path d="M3 21h18"/><rect x="4" y="8" width="5" height="13"/><rect x="11" y="3" width="5" height="18"/><rect x="18" y="12" width="3" height="9"/>',
    "cloud": '<path d="M7 18a4 4 0 1 1 .5-7.97A5.5 5.5 0 0 1 18 8.5 4.5 4.5 0 0 1 17.5 18H7Z"/>',
    "coins": '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M3 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    "compact-disc": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>',
    "dna": '<path d="M7 3c0 5 10 5 10 10s-10 5-10 10M17 3c0 5-10 5-10 10s10 5 10 10"/><path d="M7 7h10M7 12h10M7 17h10"/>',
    "feather": '<path d="M20 4c-6 0-12 6-13 13l-3 3"/><path d="M20 4c1 6-5 12-12 13"/><path d="M8 16l3-3"/>',
    "fire": '<path d="M12 21c-4 0-6.5-2.5-6.5-6C5.5 10 9 7 12 2c3 5 6.5 8 6.5 13 0 3.5-2.5 6-6.5 6Z"/>',
    "flag": '<path d="M5 21V4"/><path d="M5 4h13l-3 4 3 4H5"/>',
    "hashtag": '<path d="M9 3 7 21M17 3l-2 18M4 8h17M3 16h17"/>',
    "heart-pulse": '<path d="M12 20s-7-4.5-9-9c-1.5-3.5 1-7 4.5-6C10 6 12 9 12 9s2-3 4.5-4c3.5-1 6 2.5 4.5 6-2 4.5-9 9-9 9Z"/><path d="M4 12h4l2-3 3 6 2-3h5"/>',
    "key": '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4M15 12v3"/>',
    "landmark": '<path d="m12 3 10 5H2l10-5Z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 21h18M5 18h14"/>',
    "leaf": '<path d="M5 19C5 9 12 4 20 4c0 8-5 15-15 15Z"/><path d="M5 19c3-5 7-9 11-11"/>',
    "life-ring": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
    "lightbulb": '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.7 1 1.5 1 2.5h6c0-1 .2-1.8 1-2.5A6 6 0 0 0 12 3Z"/>',
    "link": '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6L12.5 17.5"/>',
    "lock": '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1"/>',
    "map": '<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/>',
    "palette": '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2"/><circle cx="14.5" cy="9.5" r="1.2"/><circle cx="15" cy="14.5" r="1.2"/><circle cx="10" cy="15" r="1.2"/>',
    "radiation": '<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5V3a9 9 0 0 1 7.8 4.5L12 10.5ZM12 10.5 4.2 7.5A9 9 0 0 1 12 3v7.5Z"/><path d="M9.5 13.5 5 20.5A9 9 0 0 0 19 20.5l-4.5-7a3 3 0 0 1-5 0Z"/>',
    "scissors": '<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5 20 19M8 15.5 20 5"/>',
    "shield": '<path d="M12 2 20 6v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4Z"/>',
    "ship": '<path d="M4 16h16l-2 4H6l-2-4Z"/><path d="M12 16V4"/><path d="M12 4c3 2 5 5 5 8H7c0-3 2-6 5-8Z"/>',
    "shuffle": '<path d="M3 6h4l10 12h4M3 18h4l2.5-3M13.5 9 16 6h5"/><path d="m18 3 3 3-3 3M18 15l3 3-3 3"/>',
    "sliders": '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
    "snowflake": '<path d="M12 2v20M4 6l16 12M20 6 4 18"/><path d="M12 2l-2 2m2-2 2 2M12 22l-2-2m2 2 2-2"/>',
    "tag": '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9Z"/><circle cx="8" cy="8" r="1.2"/>',
    "toggle-on": '<rect x="2" y="7" width="20" height="10" rx="5"/><circle cx="16" cy="12" r="3"/>',
    "triangle-exclamation": '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5"/><circle cx="12" cy="17" r="0.5"/>',
    "users": '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 15c2.5.5 5 2 5 5"/>',
    "wine-glass": '<path d="M7 3h10v5a5 5 0 0 1-10 0V3Z"/><path d="M12 13v7M8 21h8"/>',
}

NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight"]


# FontAwesome-style topic names (without the fa- prefix) mapped onto built-in icons.
ICON_ALIASES = {
    "arrow-down-wide-short": "trend", "arrow-right-arrow-left": "droplet",
    "arrow-trend-up": "trend", "arrow-up-right-dots": "trend",
    "arrows-left-right": "move", "arrows-rotate": "rotate",
    "arrows-up-down-left-right": "move", "bars-staggered": "code",
    "battery-full": "battery", "book-open": "book", "box": "cube",
    "broadcast-tower": "broadcast", "bullhorn": "volume", "bullseye": "target",
    "calculator": "sigma", "chart-line": "trend", "chart-simple": "chart",
    "check-double": "check", "chess-rook": "shield", "circle-dot": "target",
    "circle-half-stroke": "half-circle", "circle-nodes": "network",
    "circle-notch": "rotate", "clock-rotate-left": "clock", "columns": "landmark",
    "compass-drafting": "compass", "cubes": "cube", "database": "layers",
    "diagram-project": "network", "draw-polygon": "shapes",
    "earth-americas": "globe", "fan": "rotate", "faucet": "droplet",
    "fighter-jet": "plane", "filter": "flask", "galaxy": "orbit",
    "gauge-high": "gauge", "gears": "gear", "gem": "shapes",
    "hand-rock": "mountain", "hands": "half-circle", "handshake": "globe",
    "hexagon": "shapes", "horse": "wind", "hurricane": "rotate",
    "industry": "gear", "integral": "calculus", "jet-fighter": "plane",
    "layer-group": "layers", "location-arrow": "location", "lungs": "wind",
    "magnifying-glass": "search", "masks-theater": "eye", "meteor": "bolt",
    "microchip": "chip", "microscope": "search", "money-bill-transfer": "coins",
    "moon-star": "moon", "network-wired": "network", "pencil-ruler": "ruler",
    "plug-circle-bolt": "plug", "plus-minus": "sigma", "puzzle-piece": "shapes",
    "pyramid": "mountain", "rainbow": "half-circle", "recycle": "rotate",
    "repeat": "rotate", "robot": "chip", "ruler-combined": "ruler",
    "satellite": "orbit", "satellite-dish": "broadcast",
    "scale-balanced": "scale", "seedling": "leaf",
    "square-root-variable": "function", "superscript": "function",
    "sync": "rotate", "table-cells": "grid", "temperature-arrow-up": "thermometer",
    "temperature-half": "thermometer", "temperature-high": "thermometer",
    "tornado": "rotate", "tower-broadcast": "broadcast", "vial": "flask",
    "volume-high": "volume", "water": "droplet", "wave-square": "wave",
    "weights": "weight", "window-restore": "grid",
    "list-check": "check", "cloud-sun": "cloud", "list-ol": "ellipsis",
    "smog": "wind",
}


def icon(name, cls="", extra=""):
    key = str(name or "")
    if key.startswith("fa-"):
        key = key[3:]
    key = ICON_ALIASES.get(key, key)
    body = ICONS.get(key, ICONS["spark"])
    klass = ' class="%s"' % htmlmod.escape(cls, quote=True) if cls else ""
    return (
        '<svg%s viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '
        'aria-hidden="true"%s>%s</svg>' % (klass, extra, body)
    )


def read_json(path):
    with open(path, "r", encoding="utf-8-sig") as fh:
        return json.load(fh)


def write_text(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)


def escape_attr(value):
    return htmlmod.escape(str(value), quote=True)


def escape_text(value):
    text = str(value)
    text = re.sub(
        r"&(?!(?:[a-zA-Z][a-zA-Z0-9]{1,31}|#\d{1,7}|#x[0-9a-fA-F]{1,6});)",
        "&amp;",
        text,
    )
    return text.replace("<", "&lt;").replace(">", "&gt;")


ALLOWED_PROSE_TAGS = {"strong", "em", "code", "sub", "sup", "br"}
TAG_RE = re.compile(r"<\s*(/?)\s*([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>")


def sanitize_prose(value):
    """Allow a tiny inline-tag whitelist, neutralise everything else."""
    text = str(value or "")
    out = []
    pos = 0
    for m in TAG_RE.finditer(text):
        out.append(escape_text(text[pos:m.start()]))
        closing, tag, _attrs = m.groups()
        tag = tag.lower()
        if tag in ALLOWED_PROSE_TAGS:
            if tag == "br":
                out.append("<br>")
            elif closing:
                out.append("</%s>" % tag)
            else:
                out.append("<%s>" % tag)
        else:
            out.append(escape_text(m.group(0)))
        pos = m.end()
    out.append(escape_text(text[pos:]))
    return "".join(out)


def strip_markup(value):
    text = re.sub(r"<[^>]+>", " ", str(value or ""))
    text = re.sub(r"\$[^$]*\$", " ", text)
    text = re.sub(r"\\[a-zA-Z]+", " ", text)
    return text


def word_count(value):
    return len(re.findall(r"[A-Za-z0-9°µΩπ][A-Za-z0-9'\-]*", strip_markup(value)))


def clean_math_tex(tex):
    tex = str(tex or "").strip()
    if not tex:
        return ""
    if not (tex.startswith("$$") or tex.startswith("\\[")):
        tex = "$$" + tex + "$$"
    return escape_text(tex)


def normalize_quiz(quiz_obj):
    raw = quiz_obj.get("quiz") if isinstance(quiz_obj, dict) else quiz_obj
    if not isinstance(raw, list):
        return []
    out = []
    for item in raw:
        if not isinstance(item, dict):
            continue
        q = str(item.get("q") or "").strip()
        if not q:
            continue
        qtype = item.get("t") if item.get("t") in ("mc", "sa") else None
        if qtype is None and isinstance(item.get("o"), list):
            qtype = "mc"
        diff = item.get("d")
        try:
            diff = int(diff)
        except (TypeError, ValueError):
            diff = 1
        diff = max(1, min(5, diff))
        answer = item.get("a")
        if qtype == "mc":
            opts = item.get("o")
            if not isinstance(opts, list) or len(opts) < 2:
                continue
            opts = [str(o) for o in opts]
            try:
                ans_idx = int(answer)
            except (TypeError, ValueError):
                continue
            if ans_idx < 0 or ans_idx >= len(opts):
                continue
            out.append({"t": "mc", "d": diff, "q": q, "o": opts, "a": ans_idx})
        else:
            if not isinstance(answer, (int, float, str, list)):
                continue
            if isinstance(answer, list) and not answer:
                continue
            out.append({"t": "sa", "d": diff, "q": q, "a": answer})
    return out


def fallback_svg(title, caption, index=1, accent="#4f46e5"):
    """A clean, topic-neutral textbook figure used only when an agent SVG is invalid."""
    title = str(title or "Concept diagram").strip()
    caption = str(caption or "").strip()
    safe_title = escape_text(title[:56])
    tones = ["#4f46e5", "#0d9488", "#b45309"]
    tone = tones[index % len(tones)]
    grid_lines = []
    for x in range(80, 760, 40):
        grid_lines.append('<path d="M%d 90V400" stroke="#eef2f7"/>' % x)
    for y in range(100, 410, 40):
        grid_lines.append('<path d="M40 %dH760" stroke="#eef2f7"/>' % y)
    # vary the central motif so fallbacks do not look identical
    motif = index % 3
    if motif == 0:
        shape = (
            '<path d="M90 350C170 190 250 150 330 250S490 360 590 180 700 120 730 140" '
            'fill="none" stroke="%s" stroke-width="4"/>' % tone
        )
        labels = (
            '<text x="140" y="150" font-size="15" fill="#0f172a">quantity 1</text>'
            '<text x="580" y="330" font-size="15" fill="#0f172a">quantity 2</text>'
            '<text x="405" y="380" font-size="14" fill="#64748b" text-anchor="middle">x</text>'
        )
    elif motif == 1:
        shape = (
            '<circle cx="400" cy="245" r="120" fill="none" stroke="%s" stroke-width="3"/>'
            '<ellipse cx="400" cy="245" rx="205" ry="82" fill="none" stroke="#0ea5e9" stroke-width="2.4" stroke-dasharray="7 6"/>'
            '<circle cx="400" cy="245" r="34" fill="#4f46e5" opacity="0.16" stroke="#4f46e5" stroke-width="3"/>'
            % tone
        )
        labels = (
            '<text x="400" y="250" font-size="15" fill="#0f172a" text-anchor="middle">system</text>'
            '<text x="612" y="250" font-size="14" fill="#0ea5e9">state</text>'
            '<text x="400" y="404" font-size="14" fill="#64748b" text-anchor="middle">time</text>'
        )
    else:
        shape = (
            '<path d="M250 120V370H560" fill="none" stroke="#64748b" stroke-width="2"/>'
            '<path d="M250 330 320 260 390 285 460 170 530 210 560 150" fill="none" stroke="%s" stroke-width="4"/>'
            '<path d="M250 350H560" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>'
            % tone
        )
        labels = (
            '<text x="238" y="112" font-size="14" fill="#64748b">y</text>'
            '<text x="572" y="382" font-size="14" fill="#64748b">x</text>'
            '<text x="360" y="205" font-size="15" fill="#0f172a">relation</text>'
        )
    return (
        '<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" '
        'aria-label="%s"><rect width="800" height="450" fill="#ffffff"/>%s'
        '<text x="400" y="48" font-family="Inter, system-ui, sans-serif" font-size="20" '
        'font-weight="700" fill="#0f172a" text-anchor="middle">%s</text>'
        '<text x="400" y="72" font-family="Inter, system-ui, sans-serif" font-size="13" '
        'fill="#64748b" text-anchor="middle">%s</text>%s%s'
        '<text x="400" y="428" font-family="Inter, system-ui, sans-serif" font-size="13" '
        'fill="#64748b" text-anchor="middle">%s</text></svg>'
    ) % (
        escape_attr(caption[:90] or title),
        "".join(grid_lines),
        safe_title,
        escape_text(("Chapter %d" % index)),
        shape,
        labels,
        escape_text(caption[:110]),
    )


def sanitize_svg(raw, title, caption, index):
    svg = str(raw or "").strip()
    if "<svg" not in svg.lower():
        return fallback_svg(title, caption, index), "missing"
    svg = re.sub(r"<\s*script\b[^>]*>.*?<\s*/\s*script\s*>", "", svg, flags=re.S | re.I)
    svg = re.sub(r"<\s*foreignObject\b[^>]*>.*?<\s*/\s*foreignObject\s*>", "", svg, flags=re.S | re.I)
    svg = re.sub(r"<\s*(?:iframe|object|embed|image|use)\b[^>]*?/?>", "", svg, flags=re.I)
    svg = re.sub(r"\son[a-zA-Z]+\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s>]+)", "", svg)
    svg = re.sub(r"(?:href|xlink:href)\s*=\s*(\"|')\s*(?:https?:)?//[^\"']*\1", "", svg, flags=re.I)
    svg = re.sub(r"javascript:", "", svg, flags=re.I)
    svg = re.sub(r"^\s*<\?xml[^>]*\?>", "", svg)
    m = re.search(r"<svg\b([^>]*)>", svg, re.I)
    if not m:
        return fallback_svg(title, caption, index), "no-root"
    attrs = m.group(1)
    if "viewBox" not in attrs and "viewbox" not in attrs.lower():
        return fallback_svg(title, caption, index), "no-viewbox"
    attrs = re.sub(r"\s(width|height)\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s>]+)", "", attrs, flags=re.I)
    attrs = re.sub(r"\s(role|aria-label)\s*=\s*(\"[^\"]*\"|'[^']*')", "", attrs, flags=re.I)
    svg = svg[:m.start(1)] + attrs + svg[m.end(1):]
    aria = escape_attr((caption or title or "Diagram")[:90])
    svg = re.sub(r"<svg\b", lambda _m: '<svg role="img" aria-label="%s"' % aria, svg, count=1, flags=re.I)
    try:
        ET.fromstring(svg)
        return svg, "ok"
    except ET.ParseError:
        fixed = re.sub(
            r"&(?!(?:[a-zA-Z][a-zA-Z0-9]{1,31}|#\d{1,7}|#x[0-9a-fA-F]{1,6});)",
            "&amp;",
            svg,
        )
        try:
            ET.fromstring(fixed)
            return fixed, "fixed-entities"
        except ET.ParseError:
            return fallback_svg(title, caption, index), "invalid-xml"


def load_legacy_lessons():
    """The 14 hand-authored pre-v8 lessons were rebuilt as full v8.1 specs in
    v8.1 (topics.json now carries all 300 as specVersion 8.1), so the legacy
    loader stays empty to avoid duplicate catalog entries."""
    entries = [
        dict(
            file="physics_interactive_simple_harmonic_motion.html",
            title="Simple Harmonic Motion & Resonance",
            subject="Physics", category="Mechanics", icon="wave", brand="#0d9488",
            blurb="Springs, pendulums and resonance explored through three live simulations, with the mathematics of oscillation made visual.",
        ),
        dict(
            file="interactive_guide_to_rotational_dynamics_angular_acceleration.html",
            title="Rotational Dynamics & Angular Acceleration",
            subject="Physics", category="Mechanics", icon="rotation", brand="#4f46e5",
            blurb="Torque, moment of inertia and angular acceleration connected across rolling bodies, pulleys and spinning systems.",
        ),
        dict(
            file="vector_dynamics_the_interactive_guide_to_cross_products_geometry.html",
            title="Vector Dynamics: Cross Products & 3D Geometry",
            subject="Physics", category="Mechanics", icon="vector", brand="#0ea5e9",
            blurb="A visual guide to vectors, the cross product and the geometry behind torque, angular momentum and magnetic force.",
        ),
        dict(
            file="mastering_electrostatics_fields_and_potential_mapping.html",
            title="Electrostatics: Fields & Potential Mapping",
            subject="Physics", category="Electromagnetism", icon="field", brand="#e11d48",
            blurb="Map electric fields, equipotentials and potential energy around charge distributions with interactive canvases.",
        ),
        dict(
            file="electromagnetic_induction_masterclass.html",
            title="Electromagnetic Induction: Faraday & Lenz",
            subject="Physics", category="Electromagnetism", icon="circuit", brand="#d97706",
            blurb="Changing flux, induced EMF and Lenz's law built up from experiment to quantitative problem solving.",
        ),
        dict(
            file="fluid_dynamics_bernoulli.html",
            title="Fluid Dynamics & Bernoulli's Principle",
            subject="Physics", category="Fluids", icon="fluid", brand="#0ea5e9",
            blurb="Continuity, pressure and Bernoulli's equation illustrated through pipes, wings and real flow experiments.",
        ),
        dict(
            file="gravitational_potential_funnels.html",
            title="Gravitational Potential Funnels",
            subject="Physics", category="Gravitation & Astrophysics", icon="gravity", brand="#4f46e5",
            blurb="Potential wells, escape energy and orbital energy drawn as geometry you can explore directly.",
        ),
        dict(
            file="orbital_mechanics_elliptical_trajectories.html",
            title="Orbital Mechanics: Elliptical Trajectories",
            subject="Physics", category="Gravitation & Astrophysics", icon="orbit", brand="#0d9488",
            blurb="Kepler's laws, conic-section orbits and transfer trajectories, with a full orbital sandbox and question bank.",
        ),
        dict(
            file="thermodynamics_heat_engines_an_interactive_physics_guide.html",
            title="Thermodynamics & Heat Engines",
            subject="Physics", category="Thermodynamics", icon="thermo", brand="#b45309",
            blurb="Cycles, efficiency and entropy explained through pistons, reservoirs and interactive P–V diagrams.",
        ),
        dict(
            file="quantum_mechanics_lesson.html",
            title="Quantum Foundations: Duality & Interference",
            subject="Physics", category="Quantum", icon="quantum", brand="#6d28d9",
            blurb="Wave–particle duality, interference and the measurement problem introduced through visual experiments.",
        ),
        dict(
            file="relativity_explorer_special_relativity_lesson.html",
            title="Relativity Explorer: Spacetime",
            subject="Physics", category="Relativity", icon="relativity", brand="#0ea5e9",
            blurb="Time dilation, length contraction and Minkowski geometry explored with clocks, trains and light signals.",
        ),
        dict(
            file="wave_optics_thin_film_interference.html",
            title="Wave Optics & Thin-Film Interference",
            subject="Physics", category="Waves & Optics", icon="wave", brand="#d97706",
            blurb="Phase, optical path difference and the colours of soap films, with adjustable film thickness and index.",
        ),
        dict(
            file="interactive_trigonometry_the_unit_circle_and_wave_generation.html",
            title="Trigonometry: Unit Circle & Wave Generation",
            subject="Mathematics", category="Trigonometry", icon="trig", brand="#4f46e5",
            blurb="Connect the unit circle to sine and cosine graphs, phase shifts and the geometry of waves.",
        ),
        dict(
            file="riemann_sums_integration_boundaries.html",
            title="Riemann Sums & Integration Boundaries",
            subject="Mathematics", category="Calculus", icon="calculus", brand="#0d9488",
            blurb="Build the definite integral from rectangles, limits and boundary conditions with an interactive accumulator.",
        ),
    ]
    out = []
    # Legacy retired in v8.1: all 300 lessons are now spec-built from topics.json.
    for idx, e in enumerate([]):
        path = LESSONS_DIR / e["file"]
        if not path.exists():
            continue
        try:
            text = path.read_text(encoding="utf-8-sig", errors="replace")
        except OSError:
            text = ""
        words = word_count(re.sub(r"<script.*?</script>|<style.*?</style>", " ", text, flags=re.S | re.I))
        e = dict(e)
        e.update({
            "slug": e["file"][:-5],
            "path": "lessons/" + e["file"],
            "legacy": True,
            "chapters": max(1, len(re.findall(r"<h2\b", text, re.I))),
            "sims": len(re.findall(r"<canvas\b", text, re.I)),
            "quiz": 0,
            "minutes": max(8, min(28, int(round(words / 190.0)))),
            "order": 10000 + idx,
        })
        out.append(e)
    return out


def topic_meta(topic):
    return {
        "slug": topic["slug"],
        "title": topic["title"],
        "subject": topic.get("subject", "Physics"),
        "category": topic.get("category", "Physics"),
        "icon": topic.get("icon", "spark"),
        "brand": topic.get("brand", "#0d9488"),
        "blurb": topic.get("blurb", ""),
        "legacy": False,
    }


def validate_spec(topic):
    """Dispatch to the frozen v8.0 validator or the v8.1 validator by topic."""
    if str(topic.get("specVersion") or "8.0") == "8.1":
        return validate_spec_81(topic)
    return validate_spec_80(topic)


def validate_spec_80(topic):
    """Return (lesson_dict_or_None, report). Fatal issues skip the lesson."""
    slug = topic["slug"]
    folder = SPECS_DIR / slug
    report = {"slug": slug, "title": topic.get("title", slug), "errors": [], "warnings": [], "built": False}
    paths = {
        "content": folder / "content.json",
        "figures": folder / "figures.json",
        "quiz": folder / "quiz.json",
    }
    missing = [name for name, p in paths.items() if not p.exists()]
    if missing:
        report["errors"].append("missing files: " + ", ".join(missing))
        return None, report

    try:
        content = read_json(paths["content"])
    except Exception as exc:
        report["errors"].append("content.json does not parse: %s" % exc)
        return None, report
    try:
        figures_obj = read_json(paths["figures"])
    except Exception as exc:
        figures_obj = {}
        report["warnings"].append("figures.json does not parse: %s" % exc)
    try:
        quiz_obj = read_json(paths["quiz"])
    except Exception as exc:
        quiz_obj = {}
        report["warnings"].append("quiz.json does not parse: %s" % exc)

    if not isinstance(content, dict):
        report["errors"].append("content.json is not an object")
        return None, report

    chapters = content.get("chapters")
    if not isinstance(chapters, list) or len(chapters) != 6:
        report["errors"].append("expected exactly 6 chapters, found %s" % (len(chapters) if isinstance(chapters, list) else "none"))
        return None, report

    title = str(content.get("title") or topic.get("title") or slug)
    for idx, ch in enumerate(chapters):
        if not isinstance(ch, dict):
            report["errors"].append("chapter %d is not an object" % (idx + 1))
            return None, report
        if not str(ch.get("title") or "").strip():
            report["errors"].append("chapter %d has no title" % (idx + 1))
            return None, report
        paras = ch.get("paragraphs")
        if not isinstance(paras, list) or len(paras) < 3:
            report["errors"].append("chapter %d needs 3 paragraphs" % (idx + 1))
            return None, report
        if len(paras) > 3:
            report["warnings"].append("chapter %d has %d paragraphs (expected 3)" % (idx + 1, len(paras)))
        for pidx, para in enumerate(paras[:3]):
            wc = word_count(para)
            if wc < 35:
                report["warnings"].append("chapter %d paragraph %d is short (%d words)" % (idx + 1, pidx + 1, wc))
            elif wc > 140:
                report["warnings"].append("chapter %d paragraph %d is long (%d words)" % (idx + 1, pidx + 1, wc))
            if PLACEHOLDER_RE.search(str(para)):
                report["warnings"].append("chapter %d paragraph %d contains placeholder text" % (idx + 1, pidx + 1))
        for field in ("formula", "example"):
            if not isinstance(ch.get(field), dict):
                report["warnings"].append("chapter %d has no %s" % (idx + 1, field))
        checks = ch.get("checks")
        if not isinstance(checks, list) or len(checks) < 2:
            report["warnings"].append("chapter %d has fewer than 2 checks" % (idx + 1))
        if idx in (1, 3, 5) and not isinstance(ch.get("miniSim"), dict):
            report["warnings"].append("chapter %d is missing its mini simulator" % (idx + 1))
        if idx in (0, 2, 4) and isinstance(ch.get("miniSim"), dict):
            report["warnings"].append("chapter %d has an unexpected mini simulator" % (idx + 1))

    sim = content.get("sim")
    if not isinstance(sim, dict):
        report["warnings"].append("main simulator missing; using topic engine defaults")
        sim = {
            "type": topic.get("engine", "graph"),
            "title": "Interactive lab",
            "description": "Adjust the simulation and watch how the quantities respond.",
            "config": {},
            "sliders": [],
        }
    if sim.get("type") not in ALLOWED_ENGINES:
        report["warnings"].append("unknown simulator engine %r; using graph" % sim.get("type"))
        sim["type"] = "graph"
    for s_idx, slider in enumerate(sim.get("sliders") or []):
        key = slider.get("key") if isinstance(slider, dict) else None
        if key not in SLIDER_KEYS.get(sim.get("type"), set()):
            report["warnings"].append("main simulator slider %r is not used by %s" % (key, sim.get("type")))
    for c_idx, ch in enumerate(chapters):
        mini = ch.get("miniSim")
        if isinstance(mini, dict):
            if mini.get("type") not in ALLOWED_ENGINES:
                report["warnings"].append("chapter %d mini simulator has unknown engine" % (c_idx + 1))
                mini["type"] = sim.get("type", "graph")
            for slider in mini.get("sliders") or []:
                key = slider.get("key") if isinstance(slider, dict) else None
                if key not in SLIDER_KEYS.get(mini.get("type"), set()):
                    report["warnings"].append("chapter %d mini slider %r is not used" % (c_idx + 1, key))

    figures = figures_obj.get("figures") if isinstance(figures_obj, dict) else figures_obj
    if not isinstance(figures, list):
        figures = []
    if len(figures) != 6:
        report["warnings"].append("expected 6 figures, found %d" % len(figures))
    clean_figures = []
    for idx in range(6):
        item = figures[idx] if idx < len(figures) and isinstance(figures[idx], dict) else {}
        fig_caption = str(item.get("caption") or "").strip()
        ch_title = str(chapters[idx].get("title") or title)
        ch_fig = chapters[idx].get("figure") if isinstance(chapters[idx].get("figure"), dict) else {}
        if not fig_caption:
            fig_caption = str(ch_fig.get("caption") or ("Diagram for %s" % ch_title)).strip()
        svg, svg_status = sanitize_svg(item.get("svg"), ch_title, fig_caption, idx + 1)
        if svg_status != "ok":
            report["warnings"].append("figure %d SVG %s; fallback used" % (idx + 1, svg_status))
        clean_figures.append({"caption": fig_caption, "svg": svg})

    quiz = normalize_quiz(quiz_obj)
    if len(quiz) != 25:
        report["warnings"].append("expected 25 quiz questions, found %d after validation" % len(quiz))
    dist = {d: sum(1 for q in quiz if q["d"] == d) for d in range(1, 6)}
    if any(dist[d] != 5 for d in range(1, 6)):
        report["warnings"].append("quiz difficulty distribution is %s (expected 5 each)" % dist)

    total_words = 0
    for ch in chapters:
        for para in ch.get("paragraphs") or []:
            total_words += word_count(para)
        formula = ch.get("formula") or {}
        total_words += word_count(formula.get("note") or "")
        example = ch.get("example") or {}
        total_words += word_count(example.get("problem") or "")
        total_words += sum(word_count(s) for s in (example.get("steps") or []))
    minutes = max(7, min(30, int(round(total_words / 170.0 + 2))))

    meta = topic_meta(topic)
    meta.update({
        "title": title,
        "overview": str(content.get("overview") or topic.get("blurb") or "").strip(),
        "minutes": minutes,
        "chapters": 6,
        "sims": 4,
        "quiz": len(quiz),
        "path": "lessons/%s.html" % slug,
    })
    lesson = {
        "meta": meta,
        "topic": topic,
        "content": content,
        "figures": clean_figures,
        "quiz": quiz,
        "sim": sim,
        "warnings": report["warnings"],
    }
    report["warnings_count"] = len(report["warnings"])
    return lesson, report


def normalize_review(raw):
    """Validate the 8.1 end-of-lesson review set: 10 short-answer items."""
    if not isinstance(raw, list):
        return []
    out = []
    for item in raw:
        if not isinstance(item, dict):
            continue
        q = str(item.get("q") or "").strip()
        if not q:
            continue
        answer = item.get("a")
        if not isinstance(answer, (int, float, str, list)):
            continue
        if isinstance(answer, list) and not answer:
            continue
        placeholder = item.get("placeholder")
        if not isinstance(placeholder, str) or not placeholder.strip():
            placeholder = "Enter a number" if isinstance(answer, (int, float)) else "Enter a keyword"
        out.append({"t": "sa", "q": q, "a": answer, "placeholder": placeholder.strip()})
    return out


def validate_spec_81(topic):
    """Return (lesson_dict_or_None, report) for the v8.1 long-lesson format."""
    slug = topic["slug"]
    folder = SPECS_DIR / slug
    report = {"slug": slug, "title": topic.get("title", slug), "errors": [], "warnings": [], "built": False}
    paths = {
        "content": folder / "content.json",
        "figures": folder / "figures.json",
        "quiz": folder / "quiz.json",
    }
    missing = [name for name, p in paths.items() if not p.exists()]
    if missing:
        report["errors"].append("missing files: " + ", ".join(missing))
        return None, report

    try:
        content = read_json(paths["content"])
    except Exception as exc:
        report["errors"].append("content.json does not parse: %s" % exc)
        return None, report
    try:
        figures_obj = read_json(paths["figures"])
    except Exception as exc:
        figures_obj = {}
        report["warnings"].append("figures.json does not parse: %s" % exc)
    try:
        quiz_obj = read_json(paths["quiz"])
    except Exception as exc:
        quiz_obj = {}
        report["warnings"].append("quiz.json does not parse: %s" % exc)

    if not isinstance(content, dict):
        report["errors"].append("content.json is not an object")
        return None, report

    chapters = content.get("chapters")
    if not isinstance(chapters, list) or len(chapters) != 8:
        report["errors"].append("expected exactly 8 chapters, found %s" % (len(chapters) if isinstance(chapters, list) else "none"))
        return None, report

    title = str(content.get("title") or topic.get("title") or slug)
    for idx, ch in enumerate(chapters):
        if not isinstance(ch, dict):
            report["errors"].append("chapter %d is not an object" % (idx + 1))
            return None, report
        if not str(ch.get("title") or "").strip():
            report["errors"].append("chapter %d has no title" % (idx + 1))
            return None, report
        paras = ch.get("paragraphs")
        if not isinstance(paras, list) or len(paras) < 3:
            report["errors"].append("chapter %d needs 3 paragraphs" % (idx + 1))
            return None, report
        if len(paras) > 3:
            report["warnings"].append("chapter %d has %d paragraphs (expected 3)" % (idx + 1, len(paras)))
        for pidx, para in enumerate(paras[:3]):
            wc = word_count(para)
            if wc < 35:
                report["warnings"].append("chapter %d paragraph %d is short (%d words)" % (idx + 1, pidx + 1, wc))
            elif wc > 140:
                report["warnings"].append("chapter %d paragraph %d is long (%d words)" % (idx + 1, pidx + 1, wc))
            if PLACEHOLDER_RE.search(str(para)):
                report["warnings"].append("chapter %d paragraph %d contains placeholder text" % (idx + 1, pidx + 1))
        for field in ("formula", "example"):
            if not isinstance(ch.get(field), dict):
                report["warnings"].append("chapter %d has no %s" % (idx + 1, field))
        checks = ch.get("checks")
        if not isinstance(checks, list) or len(checks) < 2:
            report["warnings"].append("chapter %d has fewer than 2 checks" % (idx + 1))
        if idx in (1, 3, 5, 7) and not isinstance(ch.get("miniSim"), dict):
            report["warnings"].append("chapter %d is missing its mini simulator" % (idx + 1))
        if idx in (0, 2, 4, 6) and isinstance(ch.get("miniSim"), dict):
            report["warnings"].append("chapter %d has an unexpected mini simulator" % (idx + 1))

    sim = content.get("sim")
    if not isinstance(sim, dict):
        report["warnings"].append("main simulator missing; using topic engine defaults")
        sim = {
            "type": topic.get("engine", "graph"),
            "title": "Interactive lab",
            "description": "Adjust the simulation and watch how the quantities respond.",
            "config": {},
            "sliders": [],
        }
    if sim.get("type") not in ALLOWED_ENGINES:
        report["warnings"].append("unknown simulator engine %r; using graph" % sim.get("type"))
        sim["type"] = "graph"
    for s_idx, slider in enumerate(sim.get("sliders") or []):
        key = slider.get("key") if isinstance(slider, dict) else None
        if key not in SLIDER_KEYS.get(sim.get("type"), set()):
            report["warnings"].append("main simulator slider %r is not used by %s" % (key, sim.get("type")))
    for c_idx, ch in enumerate(chapters):
        mini = ch.get("miniSim")
        if isinstance(mini, dict):
            if mini.get("type") not in ALLOWED_ENGINES:
                report["warnings"].append("chapter %d mini simulator has unknown engine" % (c_idx + 1))
                mini["type"] = sim.get("type", "graph")
            for slider in mini.get("sliders") or []:
                key = slider.get("key") if isinstance(slider, dict) else None
                if key not in SLIDER_KEYS.get(mini.get("type"), set()):
                    report["warnings"].append("chapter %d mini slider %r is not used" % (c_idx + 1, key))

    figures = figures_obj.get("figures") if isinstance(figures_obj, dict) else figures_obj
    if not isinstance(figures, list):
        figures = []
    if len(figures) != 8:
        report["warnings"].append("expected 8 figures, found %d" % len(figures))
    clean_figures = []
    for idx in range(8):
        item = figures[idx] if idx < len(figures) and isinstance(figures[idx], dict) else {}
        fig_caption = str(item.get("caption") or "").strip()
        ch_title = str(chapters[idx].get("title") or title)
        ch_fig = chapters[idx].get("figure") if isinstance(chapters[idx].get("figure"), dict) else {}
        if not fig_caption:
            fig_caption = str(ch_fig.get("caption") or ("Diagram for %s" % ch_title)).strip()
        svg, svg_status = sanitize_svg(item.get("svg"), ch_title, fig_caption, idx + 1)
        if svg_status != "ok":
            report["warnings"].append("figure %d SVG %s; fallback used" % (idx + 1, svg_status))
        clean_figures.append({"caption": fig_caption, "svg": svg})

    quiz = normalize_quiz(quiz_obj)
    if len(quiz) != 40:
        report["warnings"].append("expected 40 quiz questions, found %d after validation" % len(quiz))
    dist = {d: sum(1 for q in quiz if q["d"] == d) for d in range(1, 6)}
    if any(dist[d] != 8 for d in range(1, 6)):
        report["warnings"].append("quiz difficulty distribution is %s (expected 8 each)" % dist)

    review = []
    if isinstance(quiz_obj, dict):
        review = normalize_review(quiz_obj.get("review"))
    if len(review) != 10:
        report["warnings"].append("expected 10 review questions, found %d" % len(review))

    total_words = 0
    for ch in chapters:
        for para in ch.get("paragraphs") or []:
            total_words += word_count(para)
        formula = ch.get("formula") or {}
        total_words += word_count(formula.get("note") or "")
        example = ch.get("example") or {}
        total_words += word_count(example.get("problem") or "")
        total_words += sum(word_count(s) for s in (example.get("steps") or []))
    minutes = max(10, min(45, int(round(total_words / 170.0 + 2))))

    meta = topic_meta(topic)
    meta.update({
        "title": title,
        "overview": str(content.get("overview") or topic.get("blurb") or "").strip(),
        "minutes": minutes,
        "chapters": 8,
        "sims": 5,
        "quiz": len(quiz),
        "review": len(review),
        "path": "lessons/%s.html" % slug,
    })
    lesson = {
        "meta": meta,
        "topic": topic,
        "content": content,
        "figures": clean_figures,
        "quiz": quiz,
        "review": review,
        "sim": sim,
        "warnings": report["warnings"],
    }
    report["warnings_count"] = len(report["warnings"])
    return lesson, report


def slider_defaults(engine):
    defaults = {
        "projectile": [("v0", "Launch speed", 5, 60, 1, 25, "m/s"), ("angle", "Launch angle", 5, 85, 1, 45, "°")],
        "forces": [("mass", "Mass", 1, 50, 1, 10, "kg"), ("angle", "Incline angle", 0, 70, 1, 30, "°")],
        "oscillator": [("amplitude", "Amplitude", 0.1, 3, 0.1, 1, "m"), ("frequency", "Frequency", 0.05, 2, 0.05, 0.5, "Hz")],
        "rotation": [("torque", "Torque", 0, 20, 0.5, 2, "N·m"), ("inertia", "Inertia", 0.1, 5, 0.1, 0.5, "kg·m²")],
        "collision": [("m1", "Mass 1", 0.5, 10, 0.5, 2, "kg"), ("m2", "Mass 2", 0.5, 10, 0.5, 3, "kg")],
        "energy": [("mass", "Mass", 0.5, 20, 0.5, 5, "kg"), ("height", "Height", 0.5, 20, 0.5, 5, "m")],
        "field": [("q1", "Charge 1", -10, 10, 0.5, 4, "nC"), ("q2", "Charge 2", -10, 10, 0.5, -2, "nC")],
        "circuit": [("voltage", "Voltage", 1, 24, 1, 12, "V"), ("resistance", "Resistance", 1, 100, 1, 10, "Ω")],
        "wave": [("amplitude", "Amplitude", 0.2, 3, 0.1, 1, ""), ("frequency", "Frequency", 0.1, 5, 0.1, 1, "Hz")],
        "orbit": [("altitude", "Altitude", 200, 36000, 100, 400, "km"), ("eccentricity", "Eccentricity", 0, 0.85, 0.01, 0.2, "")],
        "gravity": [("mass", "Mass", 0.5, 20, 0.5, 1, "M☉"), ("energy", "Energy", -3, -0.05, 0.05, -1, "")],
        "gas": [("temperature", "Temperature", 50, 1200, 10, 300, "K"), ("volume", "Volume", 1, 50, 1, 10, "L")],
        "thermo": [("Th", "Hot reservoir", 310, 1200, 10, 600, "K"), ("Tc", "Cold reservoir", 100, 500, 10, 300, "K")],
        "fluid": [("speed", "Flow speed", 0.2, 10, 0.1, 2, "m/s"), ("areaRatio", "Area ratio", 0.2, 1.2, 0.1, 0.5, "")],
        "optics": [("objectDistance", "Object distance", 5, 100, 1, 30, "cm"), ("focalLength", "Focal length", 2, 50, 1, 10, "cm")],
        "quantum": [("n", "Quantum number", 1, 6, 1, 1, ""), ("photonEnergy", "Photon energy", 0.5, 15, 0.1, 3, "eV")],
        "relativity": [("beta", "Speed β", 0.01, 0.99, 0.01, 0.5, ""), ("time", "Time", 1, 50, 1, 10, "yr")],
        "trig": [("angle", "Angle", 0, 360, 1, 30, "°"), ("amplitude", "Amplitude", 0.2, 3, 0.1, 1, "")],
        "graph": [("a", "Coefficient a", -3, 3, 0.1, 1, ""), ("b", "Coefficient b", -3, 3, 0.1, 0, "")],
        "vector": [("ax", "aₓ", -6, 6, 0.5, 3, ""), ("ay", "aᵧ", -6, 6, 0.5, 2, "")],
        "probability": [("n", "Trials", 1, 40, 1, 10, ""), ("p", "Probability p", 0.05, 0.95, 0.01, 0.5, "")],
        "stats": [("slope", "True slope", -2, 3, 0.1, 1.2, ""), ("noise", "Noise", 0, 3, 0.1, 0.5, "")],
        "series": [("n", "Terms", 1, 30, 1, 10, ""), ("r", "Ratio r", -0.95, 0.95, 0.05, 0.5, "")],
        "chem": [("concentration", "Titrant conc.", 0.01, 1, 0.01, 0.1, "M"), ("temperature", "Temperature", 0, 100, 1, 25, "°C")],
        "bio": [("growthRate", "Growth rate", 0.05, 1.5, 0.05, 0.5, ""), ("capacity", "Capacity", 100, 5000, 100, 1000, "")],
        "cs": [("n", "Array size", 4, 32, 1, 16, ""), ("speed", "Speed", 1, 10, 1, 5, "x")],
        "timeline": [("year", "Cursor year", 0, 2026, 1, 1900, ""), ("span", "Window", 10, 500, 10, 100, "yr")],
        "earth": [("latitude", "Latitude", -65, 65, 1, 40, "°"), ("day", "Day of year", 1, 365, 1, 172, "")],
        "econ": [("supply", "Supply shift", 0, 100, 1, 50, ""), ("demand", "Demand shift", 0, 100, 1, 50, "")],
        "matrix": [("a", "a", -2, 2, 0.1, 1, ""), ("b", "b", -2, 2, 0.1, 0.5, "")],
        "art": [("hue", "Hue", 0, 360, 1, 160, "°"), ("saturation", "Saturation", 0, 100, 1, 70, "%")],
        "text": [("topN", "Top words", 3, 20, 1, 10, ""), ("minLen", "Min length", 1, 10, 1, 4, "")],
    }
    rows = defaults.get(engine, defaults["graph"])
    out = []
    for key, label, mn, mx, step, value, unit in rows:
        out.append({"key": key, "label": label, "min": mn, "max": mx, "step": step, "value": value, "unit": unit})
    return out


def normalize_sim(sim, topic, mini=False):
    sim = dict(sim or {})
    engine = sim.get("type") if sim.get("type") in ALLOWED_ENGINES else topic.get("engine", "graph")
    sim["type"] = engine
    sim.setdefault("title", ("Mini experiment" if mini else "Interactive lab"))
    sim.setdefault("description", "Adjust the controls and watch the physical quantities respond.")
    sim.setdefault("config", {})
    sliders = sim.get("sliders")
    if not isinstance(sliders, list) or not sliders:
        sliders = slider_defaults(engine)
    clean = []
    allowed = SLIDER_KEYS.get(engine, set())
    for sl in sliders:
        if not isinstance(sl, dict):
            continue
        key = sl.get("key")
        if key not in allowed:
            continue
        try:
            mn = float(sl.get("min"))
            mx = float(sl.get("max"))
            step = float(sl.get("step", 0.01))
            value = float(sl.get("value"))
        except (TypeError, ValueError):
            continue
        if mn == mx:
            mx = mn + 1
        if mn > mx:
            mn, mx = mx, mn
        if step <= 0:
            step = (mx - mn) / 100.0
        value = min(max(value, mn), mx)
        clean.append({
            "key": key,
            "label": str(sl.get("label") or key),
            "min": mn,
            "max": mx,
            "step": step,
            "value": value,
            "unit": str(sl.get("unit") or ""),
        })
    if mini:
        clean = clean[:2]
    elif len(clean) > 3:
        clean = clean[:3]
    sim["sliders"] = clean
    return sim


def chapter_html(ch, idx, figure, mini_sim, meta):
    number = idx + 1
    ch_title = sanitize_prose(ch.get("title") or "Chapter %d" % number)
    paras = [sanitize_prose(p) for p in (ch.get("paragraphs") or [])[:3]]
    prose = "".join("<p>%s</p>" % p for p in paras)
    formula = ch.get("formula") if isinstance(ch.get("formula"), dict) else {}
    formula_html = ""
    tex = clean_math_tex(formula.get("tex"))
    if tex or formula.get("note"):
        formula_html = (
            '<div class="formula-card">'
            '<div class="formula-label">%s</div>'
            '<div class="formula-tex">%s</div>'
            '<div class="formula-note">%s</div>'
            "</div>"
        ) % (
            sanitize_prose(formula.get("heading") or "Key relation"),
            tex,
            sanitize_prose(formula.get("note") or ""),
        )
    figure_html = (
        '<figure class="figure-card">'
        '<div class="figure-svg">%s</div>'
        '<figcaption><span class="fig-num">Figure %d.1</span> %s</figcaption>'
        "</figure>"
    ) % (figure["svg"], number, sanitize_prose(figure.get("caption") or ""))
    example = ch.get("example") if isinstance(ch.get("example"), dict) else {}
    steps = [sanitize_prose(s) for s in (example.get("steps") or []) if str(s).strip()]
    steps_html = "".join("<li>%s</li>" % s for s in steps)
    example_html = ""
    if steps_html or example.get("problem"):
        example_html = (
            '<div class="example-card">'
            '<div class="example-top"><span class="example-label">%s Worked example</span>'
            "<h3>%s</h3></div>"
            '<div class="example-problem">%s</div>'
            '<ol class="example-steps">%s</ol>'
            '<div class="example-result">%s</div>'
            "</div>"
        ) % (
            icon("check-circle"),
            sanitize_prose(example.get("title") or "Apply the idea"),
            sanitize_prose(example.get("problem") or ""),
            steps_html,
            sanitize_prose(example.get("result") or ""),
        )
    checks = ch.get("checks") if isinstance(ch.get("checks"), list) else []
    checks_html = ""
    if checks:
        cards = []
        for c_idx, check in enumerate(checks[:2]):
            if not isinstance(check, dict):
                continue
            answer = check.get("answer")
            if not isinstance(answer, (int, float, str, list)):
                continue
            answer_json = json.dumps(answer, ensure_ascii=False)
            card = (
                '<div class="check" data-check data-answer="%s">'
                '<div class="check-q"><span class="check-num">%d</span><span>%s</span></div>'
                '<form class="check-form" autocomplete="off">'
                '<input class="check-input" type="text" placeholder="%s" aria-label="%s">'
                '<button class="check-btn" type="submit">Check</button>'
                '<button class="check-reveal" type="button">Show answer</button>'
                "</form>"
                '<div class="check-feedback" role="status"></div>'
                "</div>"
            ) % (
                escape_attr(answer_json),
                c_idx + 1,
                sanitize_prose(check.get("question") or ""),
                escape_attr(check.get("placeholder") or "Your answer"),
                escape_attr("Answer for check %d" % (c_idx + 1)),
            )
            cards.append(card)
        if cards:
            checks_html = (
                '<div class="checks"><div class="checks-title">%s Check your understanding</div>%s</div>'
            ) % (icon("target"), "".join(cards))
    mini_html = ""
    if mini_sim:
        mini_html = (
            '<div class="sim-block mini">'
            '<div class="sim-head"><div><div class="eyebrow">%s Try it</div>'
            "<h3>%s</h3><p>%s</p></div>"
            '<span class="sim-live">Live</span></div>'
            '<div class="sim-mount" data-sim-mount="mini-%d"></div>'
            "</div>"
        ) % (
            icon("flask"),
            sanitize_prose(mini_sim.get("title") or "Mini experiment"),
            sanitize_prose(mini_sim.get("description") or ""),
            number,
        )
    return (
        '<section class="chapter" id="chapter-%d">'
        '<div class="chapter-head">'
        '<div class="chapter-num">%02d</div>'
        '<div><div class="eyebrow">Chapter %s</div><h2>%s</h2></div>'
        "</div>"
        '<div class="prose">%s</div>%s%s%s%s%s'
        "</section>"
    ) % (
        number, number, NUMBER_WORDS[number], ch_title, prose,
        formula_html, figure_html, example_html, checks_html, mini_html,
    )


def review_html(lesson):
    """Render the v8.1 end-of-lesson review set as check cards (no JS data needed)."""
    items = lesson.get("review") or []
    if not items:
        return ""
    cards = []
    for r_idx, item in enumerate(items[:10]):
        if not isinstance(item, dict):
            continue
        answer = item.get("a")
        if not isinstance(answer, (int, float, str, list)):
            continue
        answer_json = json.dumps(answer, ensure_ascii=False)
        ph = item.get("placeholder")
        if not isinstance(ph, str) or not ph.strip():
            ph = "Enter a number" if isinstance(answer, (int, float)) else "Enter a keyword"
        card = (
            '<div class="check" data-check data-answer="%s">'
            '<div class="check-q"><span class="check-num">%d</span><span>%s</span></div>'
            '<form class="check-form" autocomplete="off">'
            '<input class="check-input" type="text" placeholder="%s" aria-label="%s">'
            '<button class="check-btn" type="submit">Check</button>'
            '<button class="check-reveal" type="button">Show answer</button>'
            "</form>"
            '<div class="check-feedback" role="status"></div>'
            "</div>"
        ) % (
            escape_attr(answer_json),
            r_idx + 1,
            sanitize_prose(item.get("q") or ""),
            escape_attr(ph),
            escape_attr("Review question %d" % (r_idx + 1)),
        )
        cards.append(card)
    if not cards:
        return ""
    return (
        '<section class="review-section" id="review">'
        '<div class="checks-title">%s Review questions</div>'
        '<p class="review-lede">Ten questions revisiting every chapter. Answer from memory, then check.</p>'
        "%s</section>"
    ) % (icon("target"), "".join(cards))


def render_lesson(lesson, core_css, core_js, prev_entry, next_entry):
    meta = lesson["meta"]
    topic = lesson["topic"]
    content = lesson["content"]
    sim = normalize_sim(lesson["sim"], topic, mini=False)
    chapters = content["chapters"]

    # Mini sims, one per chapter 2/4/6 (plus 8 for v8.1 long lessons)
    minis = {}
    for idx in ([1, 3, 5, 7] if len(chapters) > 6 else [1, 3, 5]):
        mini = chapters[idx].get("miniSim") if isinstance(chapters[idx].get("miniSim"), dict) else None
        if mini:
            minis[idx] = normalize_sim(mini, topic, mini=True)
        else:
            fallback = normalize_sim(sim, topic, mini=True)
            fallback["title"] = "Mini experiment: change a variable"
            fallback["description"] = "Reset the experiment here with a second set of controls, then compare with the main simulator."
            minis[idx] = fallback

    chapter_blocks = []
    for idx, ch in enumerate(chapters):
        chapter_blocks.append(chapter_html(ch, idx, lesson["figures"][idx], minis.get(idx), meta))

    title = meta["title"]
    subtitle = sanitize_prose(content.get("subtitle") or topic.get("blurb") or "")
    hero_lead = sanitize_prose(content.get("heroLead") or "Interactive lesson")
    overview = sanitize_prose(content.get("overview") or topic.get("blurb") or "")
    subject = meta["subject"]
    category = meta["category"]
    sim_count = 1 + len(minis)
    quiz_count = len(lesson["quiz"])
    minutes = meta["minutes"]

    toc_chapters = "".join(
        '<a href="#chapter-%d"><span class="toc-num">%02d</span>%s</a>'
        % (i + 1, i + 2, sanitize_prose(str(chapters[i].get("title") or "Chapter")))
        for i in range(len(chapters))
    )

    sim_section = (
        '<section class="sim-block" id="simulator">'
        '<div class="sim-head"><div>'
        '<div class="eyebrow">%s Interactive laboratory</div>'
        "<h2>%s</h2><p>%s</p></div>"
        '<span class="sim-live">Live</span></div>'
        '<div class="sim-mount" data-sim-mount="main"></div>'
        "</section>"
    ) % (
        icon("flask"),
        sanitize_prose(sim.get("title") or "Interactive simulator"),
        sanitize_prose(sim.get("description") or ""),
    )

    quiz_section = (
        '<section class="quiz-section" id="quiz">'
        '<div class="quiz-header"><div>'
        '<div class="eyebrow">%s Assessment</div>'
        "<h2>Check your understanding</h2>"
        "<p>%d questions across five difficulty levels. Multiple-choice answers mark instantly; "
        "short answers accept numbers within ±5%%. Your progress is saved in this browser.</p>"
        "</div>"
        '<div class="quiz-score">'
        '<div class="score-ring"><svg viewBox="0 0 52 52" aria-hidden="true">'
        '<circle class="ring-bg" cx="26" cy="26" r="22"></circle>'
        '<circle class="ring-fg" cx="26" cy="26" r="22"></circle></svg>'
        "<b>0/%d</b></div>"
        '<div class="score-text"><b>0 correct</b><span>0 of %d answered</span></div>'
        "</div></div>"
        '<div class="quiz-toolbar">'
        '<button class="quiz-filter" type="button" data-level="all" aria-pressed="true">All levels</button>'
        '<button class="quiz-filter" type="button" data-level="1" aria-pressed="false">Level 1</button>'
        '<button class="quiz-filter" type="button" data-level="2" aria-pressed="false">Level 2</button>'
        '<button class="quiz-filter" type="button" data-level="3" aria-pressed="false">Level 3</button>'
        '<button class="quiz-filter" type="button" data-level="4" aria-pressed="false">Level 4</button>'
        '<button class="quiz-filter" type="button" data-level="5" aria-pressed="false">Level 5</button>'
        '<span class="spacer"></span>'
        '<button class="quiz-reset" type="button" id="quiz-reset">Reset quiz</button>'
        "</div>"
        '<div id="quiz-list"></div>'
        '<div class="quiz-summary" id="quiz-summary">'
        "<h3>Keep building</h3>"
        "<p>Answer every question to see your summary. Review the chapters and simulations, then retry.</p>"
        '<div class="summary-score">0 / %d</div>'
        '<div class="summary-actions"><a class="btn btn-ghost" href="#simulator">Review the simulator</a>'
        '<button class="btn btn-primary" type="button" id="quiz-retake">Retake quiz</button></div>'
        "</div></section>"
    ) % (icon("target"), quiz_count, quiz_count, quiz_count, quiz_count)

    def nav_link(entry, direction):
        if not entry:
            return '<span class="placeholder" aria-hidden="true"></span>'
        is_next = direction == "next"
        arrow = icon("arrow-right") if is_next else icon("arrow-left")
        label = "Next lesson" if is_next else "Previous lesson"
        return (
            '<a class="%s" href="%s"><span class="dir">%s %s</span>'
            '<span class="name">%s</span></a>'
        ) % (
            direction,
            escape_attr(entry.get("path", "../lessons.html")),
            arrow if not is_next else "",
            label,
            sanitize_prose(entry.get("title", "Lesson")),
        ) if not is_next else (
            '<a class="next" href="%s"><span class="dir">%s %s</span>'
            '<span class="name">%s</span></a>'
        ) % (
            escape_attr(entry.get("path", "../lessons.html")),
            label,
            arrow,
            sanitize_prose(entry.get("title", "Lesson")),
        )

    prev_link = nav_link(prev_entry, "prev")
    next_link = nav_link(next_entry, "next")
    lesson_nav = (
        '<nav class="lesson-nav" aria-label="Lesson navigation">%s%s'
        '<a class="back" href="../lessons.html"><span class="dir">%s All lessons</span>'
        '<span class="name">Browse the full library</span></a></nav>'
    ) % (prev_link, next_link, icon("grid"))

    data_payload = {
        "meta": {
            "slug": meta["slug"],
            "title": title,
            "subject": subject,
            "category": category,
            "minutes": minutes,
        },
        "content": {
            "slug": meta["slug"],
            "title": title,
            "sim": sim,
            "chapters": [
                {"miniSim": minis[i] if i in minis else None}
                for i in range(len(chapters))
            ],
        },
        "quiz": lesson["quiz"],
    }
    data_json = json.dumps(data_payload, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

    initial_theme = (
        "(function(){try{var t=localStorage.getItem('anthocyan_theme');"
        "if(t!=='dark'&&t!=='light'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}"
        "document.documentElement.setAttribute('data-theme',t);}"
        "catch(e){document.documentElement.setAttribute('data-theme','light');}})();"
    )

    mathjax_cfg = (
        "window.MathJax={tex:{inlineMath:[['$','$'],['\\\\(','\\\\)']],"
        "displayMath:[['$$','$$'],['\\\\[','\\\\]']]},"
        "options:{skipHtmlTags:['script','noscript','style','textarea','pre','code']}};"
    )

    brand_header = (
        '<a class="brand" href="../about.html" aria-label="Anthocyan AI home">'
        '<span class="brand-mark">%s</span><span>Anthocyan<span class="brand-ai">AI</span></span></a>'
    ) % icon("logo")

    header = (
        '<header class="site-header"><div class="header-inner">%s'
        '<nav class="header-nav" aria-label="Primary">'
        '<a href="../about.html">Home</a>'
        '<a class="mobile-keep" href="../lessons.html">Lessons</a>'
        '<a href="../8.0.html">Workspace</a>'
        "</nav>"
        '<span class="version-pill">v8.0</span>'
        '<button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false">'
        '%s%s</button></div></header>'
    ) % (brand_header, icon("sun", "icon-sun"), icon("moon", "icon-moon"))

    toc = (
        '<aside class="toc" aria-label="Lesson contents"><div class="toc-card">'
        '<div class="toc-title">%s On this page</div>'
        '<nav class="toc-nav">'
        '<a href="#overview"><span class="toc-num">00</span>Overview</a>'
        '<a href="#simulator"><span class="toc-num">01</span>Interactive simulator</a>'
        "%s"
        '<a href="#quiz"><span class="toc-num">%s</span>Check your understanding</a>'
        "</nav>"
        '<div class="toc-divider"></div>'
        '<div class="toc-progress"><div class="toc-progress-label">Reading progress <b>0%%</b></div>'
        '<div class="toc-bar"><span></span></div></div>'
        '<div class="toc-tip">%s<span>Every simulation and quiz runs locally in your browser. '
        "No account, no uploads.</span></div>"
        "</div></aside>"
    ) % (icon("book"), toc_chapters, "%02d" % (len(chapters) + 2), icon("spark"))

    overview_card = (
        '<section class="overview-card" id="overview"><div>'
        "<h2>Lesson overview</h2><p>%s</p></div>"
        '<div class="overview-stats">'
        '<div class="overview-stat"><b>%d</b><span>chapters</span></div>'
        '<div class="overview-stat"><b>%d</b><span>simulations</span></div>'
        '<div class="overview-stat"><b>%d</b><span>quiz questions</span></div>'
        "</div></section>"
    ) % (overview, len(chapters), sim_count, quiz_count)

    noscript = (
        '<noscript><div class="noscript-note">%s This lesson needs JavaScript for the '
        "interactive simulations, checks and quiz. The written chapters and figures remain readable.</div></noscript>"
    ) % icon("spark")

    hero = (
        '<section class="hero"><div class="hero-inner">'
        '<nav class="breadcrumb" aria-label="Breadcrumb">'
        '<a href="../lessons.html">Lessons</a><span class="sep">/</span>'
        '<a href="../lessons.html?category=%s">%s</a><span class="sep">/</span>'
        '<span class="current">%s</span></nav>'
        '<div class="hero-badges"><span class="badge subject">%s</span>'
        '<span class="badge category">%s</span>'
        '<span class="badge interactive">%s %d sims</span></div>'
        '<h1 class="hero-title"><span class="hero-lead">%s</span><span class="hero-main">%s</span></h1>'
        '<p class="hero-sub">%s</p>'
        '<div class="hero-meta">'
        '<span>%s %d chapters</span><span>%s %d simulations</span>'
        '<span>%s %d questions</span><span>%s ~%d min</span></div>'
        '<div class="hero-actions"><a class="btn btn-primary" href="#simulator">%s Open the simulator</a>'
        '<a class="btn btn-ghost" href="#quiz">%s Take the quiz</a></div>'
        "</div></section>"
    ) % (
        escape_attr(category.replace(" ", "%20")),
        sanitize_prose(category),
        sanitize_prose(title),
        sanitize_prose(subject),
        sanitize_prose(category),
        icon("flask"),
        sim_count,
        hero_lead,
        title,
        subtitle,
        icon("book"),
        len(chapters),
        icon("flask"),
        sim_count,
        icon("target"),
        quiz_count,
        icon("clock"),
        minutes,
        icon("play"),
        icon("check"),
    )

    footer = (
        '<footer class="site-footer"><div class="footer-inner">%s'
        '<nav class="footer-links" aria-label="Footer">'
        '<a href="../about.html">Home</a><a href="../lessons.html">Lesson library</a>'
        '<a href="../8.0.html">Workspace</a></nav>'
        '<p class="footer-note">Anthocyan AI v8.0 · Interactive physics and mathematics. '
        "Everything on this page runs offline in your browser. Local AI models are still in development; "
        "the workspace uses a cloud provider only when you add your own API key.</p>"
        "</div></footer>"
    ) % brand_header

    doc = "\n".join([
        "<!DOCTYPE html>",
        '<html lang="en">',
        "<head>",
        '<meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        "<title>%s · Anthocyan AI Lessons</title>" % escape_text(title),
        '<meta name="description" content="%s">' % escape_attr(meta.get("overview") or subtitle),
        '<meta name="theme-color" content="#0d9488">',
        '<link rel="icon" type="image/png" href="../logo.png">',
        '<link rel="apple-touch-icon" href="../logo.png">',
        "<script>%s</script>" % initial_theme,
        '<link rel="preconnect" href="https://fonts.googleapis.com">',
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
        '<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">',
        "<style>%s</style>" % core_css,
        "<script>%s</script>" % mathjax_cfg,
        '<script defer src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js"></script>',
        "</head>",
        "<body>",
        '<a class="skip-link" href="#main">Skip to lesson content</a>',
        '<div class="reading-progress" aria-hidden="true"><span></span></div>',
        header,
        '<main id="main">',
        hero,
        '<div class="page-shell">',
        toc,
        '<article class="lesson">',
        noscript,
        overview_card,
        sim_section,
        "".join(chapter_blocks),
        review_html(lesson),
        quiz_section,
        lesson_nav,
        "</article></div></main>",
        footer,
        '<script id="lesson-data" type="application/json">%s</script>' % data_json,
        "<script>%s</script>" % core_js,
        "</body></html>",
        "",
    ])
    return doc


def build_catalog(new_entries, legacy_entries):
    entries = list(new_entries) + list(legacy_entries)
    for i, entry in enumerate(entries):
        entry["order"] = i
    return entries


def write_lessons_page(catalog):
    # The full library page is generated by build_site.py; this placeholder keeps
    # catalog.json as the single source of truth for that builder.
    return catalog


def main():
    parser = argparse.ArgumentParser(description="Render Anthocyan AI v8 lessons from JSON specs.")
    parser.add_argument("--only", help="Render a single slug")
    parser.add_argument("--no-legacy", action="store_true", help="Exclude the 14 pre-v8 lessons from the catalog")
    parser.add_argument("--quiet", action="store_true")
    args = parser.parse_args()

    core_css = CORE_CSS_PATH.read_text(encoding="utf-8")
    core_js = CORE_JS_PATH.read_text(encoding="utf-8")
    topics = read_json(TOPICS_PATH)
    if not isinstance(topics, list):
        print("topics.json must contain a list", file=sys.stderr)
        return 1

    if args.only:
        topics = [t for t in topics if t.get("slug") == args.only]
        if not topics:
            print("No topic with slug %r" % args.only, file=sys.stderr)
            return 1

    lessons = []
    reports = []
    for topic in topics:
        lesson, report = validate_spec(topic)
        reports.append(report)
        if lesson:
            lessons.append(lesson)
            if not args.quiet:
                warn = " (%d warnings)" % len(report["warnings"]) if report["warnings"] else ""
                print("  ok   %-42s %s%s" % (topic["slug"], lesson["meta"]["title"], warn))
        else:
            print("  FAIL %-42s %s" % (topic["slug"], "; ".join(report["errors"])), file=sys.stderr)

    # Order new lessons by topics.json (already grouped by category)
    order = {t["slug"]: i for i, t in enumerate(read_json(TOPICS_PATH))}
    lessons.sort(key=lambda l: order.get(l["meta"]["slug"], 9999))

    entries = []
    for idx, lesson in enumerate(lessons):
        prev_entry = lessons[idx - 1]["meta"] if idx > 0 else None
        next_entry = lessons[idx + 1]["meta"] if idx + 1 < len(lessons) else None
        doc = render_lesson(lesson, core_css, core_js, prev_entry, next_entry)
        out_path = LESSONS_DIR / ("%s.html" % lesson["meta"]["slug"])
        write_text(out_path, doc)
        lesson["meta"]["order"] = idx
        lesson["meta"]["bytes"] = len(doc.encode("utf-8"))
        entries.append(lesson["meta"])

    legacy = [] if args.no_legacy else load_legacy_lessons()
    catalog = build_catalog(entries, legacy)

    if not args.only:
        write_text(CATALOG_PATH, json.dumps(catalog, ensure_ascii=False, indent=2))
        write_text(REPORT_PATH, json.dumps(reports, ensure_ascii=False, indent=2))

    built = len(entries)
    total = len(topics)
    warns = sum(len(r["warnings"]) for r in reports)
    print("")
    print("Rendered %d of %d lesson specs (%d skipped)." % (built, total, total - built))
    print("Catalog: %d lessons (%d new + %d legacy). Warnings: %d." % (len(catalog), built, len(legacy), warns))
    if built != total:
        skipped = [r["slug"] for r in reports if not r["built"] and r["errors"]]
        if skipped:
            print("Skipped: " + ", ".join(skipped))
    return 0


if __name__ == "__main__":
    sys.exit(main())
