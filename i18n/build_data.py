# Assemble i18n/trad_*.tsv en i18n_data.js (const I18N_DATA = {en: [[fr, tr], ...], ...})
import glob, json, re, sys
L = ['en', 'es', 'pt', 'it', 'de']
D = {l: {} for l in L}; bad = 0
for f in sorted(glob.glob('i18n/trad_*.tsv')):
    for n, line in enumerate(open(f, encoding='utf-8'), 1):
        line = line.rstrip('\n')
        if not line.strip(): continue
        c = line.split('\t')
        if len(c) != 6: print('colonnes', f, n, len(c), c[0][:40]); bad += 1; continue
        fr = c[0]
        for i, l in enumerate(L):
            tr = c[i + 1]
            if fr.count('%s') != tr.count('%s') + tr.count('%_'): print('%s', f, n, l, fr[:50]); bad += 1; continue
            D[l][fr] = tr
for kf in sorted(glob.glob('i18n/w*_keys.json')):
    pre = kf[:-len('_keys.json')]; K = json.load(open(kf, encoding='utf-8'))
    for lf in sorted(glob.glob(pre + '_*_*.txt')):
        l = lf.split('_')[-2]
        if l not in D: continue
        for line in open(lf, encoding='utf-8'):
            line = line.rstrip('\n')
            if '\t' not in line: continue
            i, tr = line.split('\t', 1)
            fr = K[int(i)]
            if fr.count('%s') != tr.count('%s') + tr.count('%_'): print('%s', lf, i, fr[:60]); bad += 1; continue
            D[l].setdefault(fr, tr)
# variantes masculin / féminin des clés en écriture inclusive (·e, ·se, ·ve, ·ne, ·rice)
def gvar(k):
    m = re.sub(r'·(?:ve|se|e|ne|rice|le|ère|fe)\b', '', k)
    f = re.sub(r'f·ve\b', 'ive', k); f = re.sub(r'x·se\b', 'se', f); f = re.sub(r'teur·rice\b', 'trice', f); f = re.sub(r'eur·rice\b', 'euse', f)
    f = re.sub(r'er·ère\b', 'ère', f); f = re.sub(r'·(e|ne|le|se|ve)\b', r'\1', f)
    return m, f
for l in L:
    for k, tr in list(D[l].items()):
        if '·' not in k: continue
        t2 = re.sub(r'·(?:ve|se|e|ne|rice|le|ère|fe)\b', '', tr)
        for v in gvar(k):
            if v != k and '·' not in v: D[l].setdefault(v, t2)
for l in L:
    for k, tr in list(D[l].items()):
        for a, b in (('il ou elle', ('il', 'elle')), ('Il ou elle', ('Il', 'Elle'))):
            if a in k:
                for v in b: D[l].setdefault(k.replace(a, v), tr)
# variante en minuscule des libellés courts (rangs, métiers… affichés en minuscule dans les phrases)
for l in L:
    for k, tr in list(D[l].items()):
        if '%' in k or not k[:1].isupper() or len(k.split()) > 5 or not tr[:1].isupper(): continue
        if len(k) > 1 and k[1].isupper(): continue
        lk = k[0].lower() + k[1:]
        if lk not in D[l]: D[l][lk] = tr[0].lower() + tr[1:] if not (len(tr) > 1 and tr[1].isupper()) else tr
out = 'const I18N_DATA = ' + json.dumps({l: list(D[l].items()) for l in L}, ensure_ascii=False, separators=(',', ':')) + ';\n'
open('i18n_data.js', 'w', encoding='utf-8').write(out)
keys = set(json.load(open('i18n/ui_keys.json', encoding='utf-8')))
have = set(D['en'])
print('entrées', len(have), 'erreurs', bad, 'clés UI couvertes', len(keys & have), '/', len(keys), 'hors clés', len(have - keys))
if '-v' in sys.argv: print('\n'.join(sorted(have - keys)))
