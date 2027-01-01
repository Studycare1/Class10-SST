#!/usr/bin/env python3
import re, os, shutil, datetime

P = os.path.expanduser('~/Class10-SST/sst/app.js')
s = open(P, encoding='utf-8').read()
orig = s

# 1) Ensure global vars declared before initApp
needed_globals = [
    "const NAME_KEY = 'studycare_name_class10_sst';",
    "const VISIT_KEY = 'studycare_visited_class10_sst';",
    "let studentName = localStorage.getItem(NAME_KEY) || '';",
]
for g in needed_globals:
    key = g.split('=')[0].strip().replace('let ', '').replace('const ', '')
    if key not in s.split('\n')[4] and g not in s:
        # insert before initApp function
        s = s.replace('async function initApp()', g + '\n\nasync function initApp()', 1)

# 2) Ensure renderSets defines setList safely
if 'const setList =' not in s:
    s = s.replace('async function initApp()',
                  "let _setListEl = null;\nfunction getSetList(){ _setListEl = _setListEl || document.getElementById('setList'); return _setListEl; }\n\nasync function initApp()", 1)

# 3) Ensure initApp auto-called at end
if 'initApp();' not in s and 'DOMContentLoaded' not in s:
    s += """

// ---- AUTO INIT (added by fix_app.py) ----
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
"""

# 4) Ensure initApp sets total question count + renders sets even if errors
if 'totalQEl' not in s:
    s = s.replace('async function initApp() {',
                  "async function initApp() {\n  try {\n    const tq=document.getElementById('totalQ'); if(tq) tq.textContent=questions.length;\n    renderSets();\n    if(localStorage.getItem('studycare_name_class10_sst')){const wm=document.getElementById('welcomeMsg'); if(wm) wm.textContent='👤 '+localStorage.getItem('studycare_name_class10_sst');}\n  } catch(e){ console.error('init error',e); }\n  return;", 1)

# 5) Ensure renderSets uses correct id
s = s.replace("const div = document.getElementById('chapters');", "const div = document.getElementById('setList');")
s = s.replace("document.getElementById('chapters')", "document.getElementById('setList')")

# 6) Backup + write
ts = datetime.datetime.now().strftime('%Y%m%d_%H%M%S')
shutil.copy2(P, P + '.bak_' + ts)
open(P, 'w', encoding='utf-8').write(s)
print('✅ app.js patched (backup:', os.path.basename(P + '.bak_' + ts), ')')
print('   changed:', s != orig)
