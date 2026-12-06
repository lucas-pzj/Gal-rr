# Extrait les textes français d'une liste de fichiers -> clés de traduction (texte exact ou modèle avec %s)
import re, json, sys
FILES = sys.argv[2:]
OUT = sys.argv[1]
def strip_patches(s):
    i = s.find('const PATCHES = [')
    if i < 0: return s
    j = s.find('\n];', i)
    return s[:i] + s[j+3:]
def literals(s):
    # chaines '...', "...", `...` (templates avec ${} imbriqués gérés grossièrement)
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c == '/' and i+1 < n and s[i+1] == '/':
            j = s.find('\n', i); i = n if j < 0 else j; continue
        if c == '/' and i+1 < n and s[i+1] == '*':
            j = s.find('*/', i+2); i = n if j < 0 else j+2; continue
        if c in '\'"':
            j = i+1; buf = ''
            while j < n and s[j] != c and s[j] != '\n':
                if s[j] == '\\': buf += s[j+1] if j+1<n else ''; j += 2; continue
                buf += s[j]; j += 1
            yield ('s', buf); i = j+1; continue
        if c == '`':
            j = i+1; parts = ['']; depth = 0; nested = []
            while j < n:
                if s[j] == '\\': parts[-1] += s[j+1]; j += 2; continue
                if s[j] == '`': break
                if s[j] == '$' and j+1<n and s[j+1] == '{':
                    # sauter l'expression
                    k = j+2; d = 1
                    while k < n and d:
                        if s[k] == '{': d += 1
                        elif s[k] == '}': d -= 1
                        elif s[k] == '`':
                            k2 = k+1
                            while k2 < n and s[k2] != '`':
                                k2 += 2 if s[k2] == '\\' else 1
                            k = k2
                        k += 1
                    nested.append(s[j+2:k-1]); parts.append('\x00'); parts.append(''); j = k; continue
                parts[-1] += s[j]; j += 1
            yield ('t', ''.join(parts))
            for e in nested: yield from literals(e)
            i = j+1; continue
        i += 1
FR = re.compile(r'[A-Za-zÀ-ÿ]{2,}')
keys = {}
def add(t):
    t = re.sub(r'\s+', ' ', t).strip()
    if not t or not FR.search(t.replace('\x00','')): return
    if ' ' not in t.replace('\x00','') and re.fullmatch(r'[a-z0-9_\-.#:;%(),/=\x00|\[\]"*]+', t): return  # identifiants, classes
    if t.startswith('[') or '|' in t and ' ' not in t: return
    if re.search(r'^(var|--|#|\.|@|rgba|url\()', t): return
    if re.search(r'function\s*\(|=>|&gt;|&lt;|getElementById|\bvar\b|\$\(|\bconst\b|\breturn\b', t): return
    if re.search(r'[{};]\s*[a-z-]+\s*:', t): return  # CSS
    k = t.replace('\x00', '%s')
    k = re.sub(r'(%s\s*)+%s', '%s', k)
    if k.strip('%s ') == '' : return
    keys[k] = 1
for f in FILES:
    s = open(f, encoding='utf-8').read()
    if f.endswith('ui3.js'): s = strip_patches(s)
    if f.endswith('.html'):
        s2 = re.sub(r'<(script|style)[^>]*>.*?</\1>', '', s, flags=re.S)
        for m in re.finditer(r'>([^<>]+)<', s2): add(m.group(1))
        for m in re.finditer(r'<script>(.*?)</script>', s, re.S):
            for kind, t in literals(m.group(1)): add(t)
        continue
    for kind, t in literals(s):
        # couper aux balises HTML : chaque morceau de texte est une clé
        for m in re.finditer(r'(?:aria-label|title|placeholder)="([^"]+)"', t): add(m.group(1))
        for piece in re.split(r'<[^>]*>', t):
            if '<' in piece or '>' in piece: continue
            add(piece)
json.dump(sorted(keys), open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(keys), sum(len(k.split()) for k in keys))
