"""Build 8.0.html from the 7.1 workspace.

8.0 removes the in-browser WebLLM model manager (it never worked reliably),
keeps the cloud API + deterministic fallback engines, and adds a real,
persisted light/dark theme.
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "7.1.html"
OUT = ROOT / "8.0.html"

text = SRC.read_text(encoding="utf-8-sig")


def cut(start_marker: str, end_marker: str, replacement: str = "", label: str = "", include_end: bool = False):
    global text
    start = text.find(start_marker)
    if start == -1:
        raise SystemExit(f"missing start: {label or start_marker[:60]}")
    end = text.find(end_marker, start)
    if end == -1:
        raise SystemExit(f"missing end: {label or end_marker[:60]}")
    if include_end:
        end += len(end_marker)
    text = text[:start] + replacement + text[end:]


def replace_once(old: str, new: str, label: str = ""):
    global text
    if old not in text:
        raise SystemExit(f"missing: {label or old[:60]}")
    text = text.replace(old, new, 1)


# ---------------------------------------------------------------- head / theme
replace_once('<html lang="en" class="dark">', '<html lang="en">', "html tag")

early_theme = """<head>
    <script>
        /* Apply the saved theme before first paint to avoid a flash. */
        (function () {
            var theme = null;
            try { theme = localStorage.getItem('anthocyan_theme'); } catch (e) {}
            if (theme !== 'light' && theme !== 'dark') {
                theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }
            document.documentElement.classList.toggle('dark', theme === 'dark');
            document.documentElement.setAttribute('data-theme', theme);
            document.documentElement.style.colorScheme = theme;
        })();
    </script>"""
replace_once("<head>", early_theme, "early theme")

replace_once(
    "<title>Anthocyan AI 7.1 Workspace — Futuristic AI Suite</title>",
    "<title>Anthocyan AI 8.0 Workspace — Physics, Math & Writing Studio</title>\n"
    '    <meta name="description" content="Anthocyan AI 8.0 — a fast study workspace with cloud AI, deterministic physics and math tools, and 100+ interactive lessons.">',
    "title",
)

# Remove the WebLLM module and the duplicate import.
cut('<script type="module">\nimport * as webllm from "https://esm.run/@mlc-ai/web-llm";',
    "</script>", "", "webllm module", include_end=True)
replace_once("""    <script type="module">
        import * as webllm from "https://esm.run/@mlc-ai/web-llm";
        window.webllm = webllm;
    </script>
""", "", "webllm duplicate")

# Tailwind: restore the shades the old markup refers to + nicer fonts.
replace_once("""        tailwind.config = {
            darkMode: 'class',
        }""", """        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        slate: { 250: '#e2e8f0', 350: '#cbd5e1', 550: '#64748b', 650: '#475569', 850: '#1e293b' },
                        indigo: { 650: '#4f46e5' }
                    }
                }
            }
        }""", "tailwind config")

# ---------------------------------------------------------------- header
replace_once("ANTHOCYAN AI\n                            7.0</span>",
             "ANTHOCYAN AI\n                            8.0</span>", "header version")
replace_once(
    '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span> Offline Mode',
    '<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span> Cloud + Fallback',
    "engine badge",
)

# Add a visible theme toggle next to the header actions.
replace_once("""                    <button onclick="toggleSettings()" title="Settings"
                        class="flex items-center justify-center w-8 h-8 rounded-lg text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                        <i class="fa-solid fa-gear text-sm"></i>
                    </button>""", """                    <button onclick="toggleTheme()" id="theme-toggle-btn" title="Switch to light mode"
                        aria-label="Switch to light mode" aria-pressed="false"
                        class="flex items-center justify-center w-8 h-8 rounded-lg text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                        <i class="fa-solid fa-moon text-sm" id="theme-toggle-icon"></i>
                    </button>
                    <button onclick="toggleSettings()" title="Settings"
                        class="flex items-center justify-center w-8 h-8 rounded-lg text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
                        <i class="fa-solid fa-gear text-sm"></i>
                    </button>""", "theme toggle")

# ---------------------------------------------------------------- settings modal
cut("                    <!-- ══Model Manager (Anthocyan AI 7.1) ══-->",
    "                </div>\n\n                <!-- OK Button -->",
    "",
    "model manager panel")

# ---------------------------------------------------------------- chat selector
chat_engine_panel = """                    <!-- AI Engine -->
                    <div class="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
                        <label class="text-[11px] font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider mb-3 block">AI Engine</label>
                        <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-3 py-2.5">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-semibold text-slate-800 dark:text-slate-100">Cloud API + fallback</span>
                                <span class="text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">Ready</span>
                            </div>
                            <p class="mt-1.5 text-[10px] leading-relaxed text-slate-700 dark:text-slate-300">
                                Add a key in <button onclick="toggleSettings()" class="underline font-semibold hover:text-indigo-600 dark:hover:text-indigo-300">Settings</button> for live answers. Without one, the workspace uses built-in deterministic tools. In-browser local models are not part of 8.0.
                            </p>
                        </div>
                    </div>

"""
cut("                    <!-- AI Engine Selector -->",
    "                    <!-- Conversations History -->",
    chat_engine_panel,
    "chat engine selector")

# Compose / rephraser / solver local-model pickers.
compose_block = """                            <div class="mt-2">
                                <label class="text-xs text-slate-800 dark:text-slate-100 font-medium flex items-center justify-between">
                                    Local AI Engine
                                    <span class="text-[9px] bg-emerald-500/10 text-emerald-600 px-1.5 rounded">Offline</span>
                                </label>
                                <select id="compose-local-model" class="local-model-selector w-full mt-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-emerald-500">
                                    <option value="">(Use Cloud API)</option>
                                </select>
                            </div>
"""
replace_once(compose_block, "", "compose local model")

cut('                        <div class="mt-2" id="humanizer-engine-container" style="display: none;">',
    '                        <div>\n                            <label\n                                class="block text-xs font-semibold text-slate-900 dark:text-slate-300 uppercase tracking-wider mb-1.5">Raw',
    '                        <div>\n                            <label\n                                class="block text-xs font-semibold text-slate-900 dark:text-slate-300 uppercase tracking-wider mb-1.5">Raw',
    "rephraser local model")

solver_block = """                            <div class="mt-2">
                                <label class="text-xs text-slate-800 dark:text-slate-100 font-medium flex items-center justify-between">
                                    Local AI Engine
                                    <span class="text-[9px] bg-emerald-500/10 text-emerald-600 px-1.5 rounded">Offline</span>
                                </label>
                                <select id="solver-local-model" class="local-model-selector w-full mt-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:border-emerald-500">
                                    <option value="">(Use Cloud API)</option>
                                </select>
                            </div>
"""
replace_once(solver_block, "", "solver local model")

# ---------------------------------------------------------------- chat JS
cut("""                            const localModelSelector = document.getElementById('chat-local-model');
                            const useLocalModel = localModelSelector && localModelSelector.value !== "" && localModelSelector.value !== "none" && localModelSelector.value !== "cloud" && localModelSelector.options[localModelSelector.selectedIndex].textContent.startsWith('Local');
""", '                            } else if (intent === "MATH") {',
    '                            if (intent === "MATH") {', "chat local branch")

# ---------------------------------------------------------------- model manager JS
cut("""        <script>
            // Model Manager UI Rendering Logic""", "</script>\n        </body>",
    "        </body>", "model manager script", include_end=True)

# Stale hooks that pointed at the removed model manager.
cut("""                    if (window.renderModelControls) {
                        window.renderModelControls();
                    }
""", "                } else {", "", "renderModelControls hook")

replace_once("""
                // Fetch cloud models automatically when API connection is checked
                fetchCloudModels();""", "", "fetchCloudModels call")

cut("            window.cloudModelsCache = []", "            async function processQueryOnGemini",
    "", "fetchCloudModels fn")

replace_once("</span> Live Hybrid Engine`", "</span> Cloud API Connected`", "hybrid badge")

replace_once(' onchange="toggleHumanizerEngineVisibility()"', "", "humanizer onchange")

cut("""
                        function toggleHumanizerEngineVisibility() {""",
    "            async function runHumanizerUI() {",
    "",
    "humanizer visibility fn")

# ---------------------------------------------------------------- theme functions
replace_once("""            function toggleLightMode() {
                const isOn = document.getElementById('light-mode-toggle').checked;
                if (isOn) {
                    document.documentElement.classList.remove('dark');
                    localStorage.setItem('omni_light_mode', 'true');
                } else {
                    document.documentElement.classList.add('dark');
                    localStorage.setItem('omni_light_mode', 'false');
                }
            }""", """            function applyTheme(theme, persist) {
                const dark = theme === 'dark';
                document.documentElement.classList.toggle('dark', dark);
                document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
                document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
                const toggle = document.getElementById('light-mode-toggle');
                if (toggle) toggle.checked = !dark;
                const headerBtn = document.getElementById('theme-toggle-btn');
                const headerIcon = document.getElementById('theme-toggle-icon');
                if (headerBtn) {
                    headerBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
                    headerBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
                    headerBtn.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
                }
                if (headerIcon) headerIcon.className = dark ? 'fa-solid fa-sun text-sm' : 'fa-solid fa-moon text-sm';
                if (persist) {
                    try { localStorage.setItem('anthocyan_theme', theme); } catch (e) {}
                    try { localStorage.setItem('omni_light_mode', dark ? 'false' : 'true'); } catch (e) {}
                }
            }

            function toggleTheme() {
                applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark', true);
            }

            function toggleLightMode() {
                const isOn = document.getElementById('light-mode-toggle').checked;
                applyTheme(isOn ? 'light' : 'dark', true);
            }

            window.applyTheme = applyTheme;
            window.toggleTheme = toggleTheme;""", "toggleLightMode")

replace_once("""                // Restore light mode from localStorage
                if (localStorage.getItem('omni_light_mode') === 'true') {
                    document.getElementById('light-mode-toggle').checked = true;
                    document.documentElement.classList.remove('dark');
                }""", """                // Sync the settings switch with the theme applied before paint.
                applyTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light', false);""",
             "restore light mode")

# ---------------------------------------------------------------- copy
text = text.replace("the most advanced offline AI suite yet", "a fast, honest study workspace")
text = text.replace("unlock the full live hybrid engine", "unlock live cloud answers")
text = text.replace("Hybrid Engine Active", "Cloud Engine Ready")
text = text.replace("Anthocyan AI 7.1", "Anthocyan AI 8.0")
text = text.replace("ANTHOCYAN AI\n                            7.0", "ANTHOCYAN AI\n                            8.0")
text = text.replace("7.0 Nexus", "8.0 Nexus")
text = text.replace("Scroll spy disabled in 7.0", "Scroll spy disabled in 8.0")

# ---------------------------------------------------------------- light fixes
light_css = """
            /* 8.0 light-mode corrections for inline dark surfaces */
            html:not(.dark) body { background: #f4f6fb; }
            html:not(.dark) [style*="rgba(5,8,25"] { background: rgba(255, 255, 255, 0.85) !important; }
            html:not(.dark) .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(71, 85, 105, 0.35); }
            #theme-toggle-btn { flex: none; }
        </style>"""
replace_once("        </style>", light_css, "light css")

with open(OUT, "w", encoding="utf-8", newline="\n") as handle:
    handle.write(text)
print(f"wrote {OUT} ({len(text):,} chars)")

for marker in ["webllm", "modelManager", "LOCAL_MODELS", "local-model-selector", "7.1", "7.0"]:
    hits = text.count(marker)
    print(f"  {marker}: {hits}")
