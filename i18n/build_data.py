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
            if fr.count('%s') != tr.count('%s'): print('%s', f, n, l, fr[:50]); bad += 1; continue
            D[l][fr] = tr
out = 'const I18N_DATA = ' + json.dumps({l: list(D[l].items()) for l in L}, ensure_ascii=False, separators=(',', ':')) + ';\n'
open('i18n_data.js', 'w', encoding='utf-8').write(out)
keys = set(json.load(open('i18n/ui_keys.json', encoding='utf-8')))
have = set(D['en'])
print('entrées', len(have), 'erreurs', bad, 'clés UI couvertes', len(keys & have), '/', len(keys), 'hors clés', len(have - keys))
if '-v' in sys.argv: print('\n'.join(sorted(have - keys)))
