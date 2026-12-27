#!/bin/sh
# Assemble le jeu en une seule page : head.html + tous les scripts, dans l'ordre de dépendance.
cd "$(dirname "$0")"
ORDER="icons.js era.js engine.js engine2.js challenges.js saves.js world.js communes_fr.js places_fr.js avatar.js careers.js careers2.js sports.js sports2.js events1.js events2.js events3.js crime.js assets.js content1.js content2.js events_era.js events_hist.js sports3.js sports_era.js reconv.js proces.js pro.js medecin.js justice.js police.js pol_data.js royal.js politics.js pol2.js noble.js odd.js entreprise.js art.js musique.js influence.js dealer.js minijeux.js famille.js illegal.js illegal2.js prison.js heritage.js religions.js amour.js voyages.js animaux.js maison.js sportsmonde.js minijeux2.js trophees.js ceo.js colonies.js pays.js monde.js metiers.js evenements.js coherence.js activites2.js relations2.js relations3.js biens2.js biens3.js fastfood.js colonies2.js colonies3.js combat2.js sports4.js sportsus.js sportsraq.js sportsprec.js sportsglisse.js sportsequipe2.js sportsold.js sportsdeep1.js sportsdeep2.js amateur.js police2.js star1.js star2.js commerce.js religion2.js religion3.js plans.js soin.js potes.js heros.js heros2.js magie.js magie2.js espace.js espace2.js fantasy.js univers.js heros3.js heros4.js heros5.js espace3.js magie3.js espace4.js espace5.js espace6.js mondes1.js aldaron.js apo.js apo2.js pirate.js pirate2.js mafia.js mafia2.js symbiose.js galaxie.js epique.js carrefour.js carrefour2.js bourse.js etudes.js cinema.js peinture.js sculpture.js theatre.js danse.js litterature.js humour.js photo.js sante.js guerre_data.js guerre.js worldmap.js fame.js splash.js ui1.js ui2.js ui4.js ui_lieux.js ui_pol.js ui_carte.js ui3.js"
mkdir -p dist
python3 i18n/build_data.py > /dev/null
{ cat head.html; echo '<script>'; cat i18n_data.js i18n.js; echo 'try { i18nInit(); } catch (e) { }'; echo '</script>'; echo '<script>'; for f in $ORDER; do cat "$f"; echo; done; echo '</script>'; } > dist/galere.html
echo "$ORDER" > dist/order.txt
wc -c dist/galere.html

# Version appli (GitHub Pages) : index.html = le jeu + manifeste, icônes et service worker
python3 - <<'PY'
s = open('dist/galere.html', encoding='utf-8').read()
tags = ('<link rel="manifest" href="app/manifest.webmanifest?v=2">'
        '<meta name="theme-color" content="#ff2e74">'
        '<meta name="apple-mobile-web-app-capable" content="yes">'
        '<meta name="mobile-web-app-capable" content="yes">'
        '<meta name="apple-mobile-web-app-status-bar-style" content="default">'
        '<meta name="apple-mobile-web-app-title" content="Galère">'
        '<link rel="apple-touch-icon" href="app/icon-180.png?v=3">')
s = s.replace('<head>', '<head>' + tags, 1)
s = s.replace('</body>', '<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});</script></body>', 1) if '</body>' in s else s + '<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});</script>'
import re
v = re.search(r"VERSION = '([^']+)'", open('engine.js', encoding='utf-8').read()).group(1)
open('version.txt', 'w').write(v + '\n')
U = """<script>(function(){var busy=0;function chk(){if(busy||navigator.onLine===false||typeof VERSION==='undefined')return;busy=1;fetch('version.txt?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():null}).then(function(t){busy=0;t=t&&t.trim();if(!t||t===VERSION)return;var k='galere-upd';try{if(sessionStorage.getItem(k)===t)return;sessionStorage.setItem(k,t)}catch(e){}try{save()}catch(e){}var go=function(){location.reload()};if(navigator.serviceWorker&&navigator.serviceWorker.getRegistration){navigator.serviceWorker.getRegistration().then(function(g){return g&&g.update()}).then(go,go)}else go()}).catch(function(){busy=0})}document.addEventListener('visibilitychange',function(){if(!document.hidden)chk()});window.addEventListener('focus',chk);window.addEventListener('pageshow',chk);setInterval(chk,180000);setTimeout(chk,2500)})();</script>"""
s = s.replace('</body>', U + '</body>', 1) if '</body>' in s else s + U
open('index.html', 'w', encoding='utf-8').write(s)
PY
