/* ===== GALÈRE v5.90 — la vie de star (paparazzis, fans, entourage, garde du corps, scandales, cures, galas) et le cinéma
   approfondi (séries télé et plateformes, saisons renouvelées ou annulées, réaliser ton propre film, la soirée des prix). ===== */
const r21Star = s => (s.p.fame || 0) >= 50 && yearNow() >= 1920 && !s.p.prison && s.p.age >= 16;
const r21S = () => S.p.r21 || (S.p.r21 = { guard: 0, stalk: 0 });

/* ---------- La vie de star : un événement de temps en temps ---------- */
fameYear = (orig => function () {
  orig(); const p = S.p; if (S.dead || !r21Star(S)) return; const st = r21S();
  if (st.guard) { const c = EM(60000); p.money -= c; }
  if (!chance(.35)) return;
  const L = ['r21_paparazzi', 'r21_rumeur', 'r21_entourage', 'r21_gala'];
  if (!st.guard) L.push('r21_fan');
  if ((p.st.happy || 50) < 45 || (p.st.health || 50) < 45) L.push('r21_cure');
  queue(pick(L));
})(fameYear);

ev({ id: 'r21_paparazzi', title: 'Les paparazzis', keep: true, if: r21Star,
  t: () => pick(['Un magazine people publie des photos de toi en maillot de bain sur une plage privée, prises au téléobjectif depuis un bateau.', 'Un paparazzi te suit depuis trois jours. Ce matin, il était caché dans la haie de ton jardin.', 'Des photos de toi sans maquillage, en jogging, au supermarché, font la une : « La star comme vous ne l\'avez jamais vue ».']),
  c: [['Porter plainte pour atteinte à la vie privée', () => { if (chance(.6)) { const g = EM(rnd(20000, 80000)); fx({ money: g }); return [`Le tribunal te donne raison : le magazine te verse ${fmt(g)} de dommages et intérêts. Il publiera d'autres photos la semaine prochaine.`, 'g']; } fx({ money: -EM(8000) }); return ['Tu perds : les photos ont été prises dans un lieu public. Tu paies les frais d\'avocat.', 'b']; }],
    ['Poser pour eux, à ta façon', s => { s.p.fame = clamp(s.p.fame + 3); return ['Tu organises toi-même une séance photo « volée » avec le photographe. Tout le monde y gagne, sauf la vérité.', 'g']; }],
    ['Ignorer', () => ['Tu ignores. Les photos font le tour d\'internet, puis tout le monde passe à autre chose.', 'n']]] });
ev({ id: 'r21_fan', title: 'Un fan de trop', keep: true, if: s => r21Star(s) && !r21S().guard,
  t: () => 'Un fan t\'envoie des lettres tous les jours depuis six mois. Ce matin, il attendait devant chez toi avec des fleurs, et il connaissait le nom de ton chat.',
  c: [[() => `Embaucher un garde du corps (${fmt(EM(60000))} par an)`, s => { r21S().guard = 1; fx({ happy: 4 }); return ['Ton garde du corps s\'appelle Moussa. Il fait deux mètres, il parle peu, et il t\'accompagne même chez le boulanger.', 'g']; }],
    ['Porter plainte', () => { if (chance(.6)) return ['La police lui interdit de s\'approcher de toi. Les lettres s\'arrêtent.', 'g']; fx({ happy: -8 }); return ['La plainte traîne. Il revient la semaine suivante, avec un cadeau plus gros.', 'b']; }],
    ['Lui parler gentiment', () => { if (chance(.5)) { fx({ happy: 3 }); return ['Tu lui parles calmement. Il s\'excuse, gêné, et repart. Tu n\'as plus de nouvelles.', 'g']; } fx({ happy: -10 }); return ['Il prend ton geste pour une déclaration. Les lettres doublent.', 'b']; }]] });
ev({ id: 'r21_entourage', title: 'L\'entourage', keep: true, if: r21Star,
  init: () => { const o = npc('M', 20, 45); return { n: o.first }; },
  t: (s, c) => pick([`${c.n}, ton ami d'enfance devenu ton « manager », a acheté une Ferrari. Avec ton argent. Il dit que c'est « pour ton image ».`, `Tu payes l'appartement, la voiture et les vacances de huit « potes ». ${c.n}, l'un d'eux, vient de te demander de financer son album de rap.`, `Ta mère veut gérer ta carrière. ${c.n}, ton agent, menace de partir si elle s'en mêle.`]),
  c: [['Faire le ménage autour de toi', () => { fx({ happy: -4 }); return ['Tu coupes les ponts avec ceux qui vivaient sur ton dos. Tu te sens seul·e une semaine, puis beaucoup plus léger·e.', 'g']; }],
    ['Laisser faire, c\'est la famille', () => { fx({ money: -EM(rnd(40000, 150000)), happy: 2 }); return ['Tu laisses faire. Tout le monde est content, sauf ton comptable, qui t\'envoie un tableau en rouge.', 'n']; }],
    ['Prendre un vrai gestionnaire de patrimoine', () => { fx({ money: -EM(10000) }); return ['Un gestionnaire professionnel reprend tes comptes. Il découvre trois abonnements à des salles de sport où tu n\'es jamais allé·e.', 'g']; }]] });
ev({ id: 'r21_rumeur', title: 'La rumeur', keep: true, if: r21Star,
  t: () => pick(['La presse people annonce ta liaison avec une autre célébrité, que tu as croisée cinq minutes dans un ascenseur.', 'Un site affirme que tu es gravement malade. Tu es en pleine forme, tu es au restaurant.', 'Une rumeur dit que tu as exigé 200 serviettes blanches et un chaton dans ta loge.']),
  c: [['Démentir officiellement', () => ['Tu publies un démenti. Le démenti fait encore plus parler que la rumeur.', 'n']],
    ['Laisser planer le doute', s => { s.p.fame = clamp(s.p.fame + 4); return ['Tu ne confirmes rien, tu ne démens rien. Les audiences de ta prochaine interview explosent.', 'g']; }],
    ['En rire sur les réseaux', s => { s.p.fame = clamp(s.p.fame + 2); fx({ happy: 3 }); return ['Ta réponse pleine d\'autodérision fait plus de vues que la rumeur elle-même.', 'g']; }]] });
ev({ id: 'r21_gala', title: 'Le grand gala', keep: true, if: r21Star,
  t: () => yearNow() >= 1948 ? 'Tu es invité·e au grand gala de charité de l\'année, à New York. Tapis rouge, photographes du monde entier, et une tenue à choisir.' : 'Tu es invité·e au grand bal de la saison. Tout le monde sera là, et tout le monde regardera ta tenue.',
  c: [['Une tenue extravagante', s => { if (chance(.5)) { s.p.fame = clamp(s.p.fame + 8); return ['Ta tenue est la plus commentée de la soirée. On parle de toi dans toutes les rubriques mode.', 'g']; } fx({ happy: -5 }); return ['Ta tenue est élue « pire look de la soirée ». Les mèmes tournent pendant un mois.', 'b']; }],
    ['Une tenue classique et élégante', s => { s.p.fame = clamp(s.p.fame + 2); return ['Élégance sobre. On te trouve « intemporel·le ». Personne ne s\'en souviendra demain.', 'n']; }],
    ['Faire un don à la cause, sans y aller', s => { fx({ money: -EM(20000), happy: 5 }); return ['Tu fais un don discret et tu restes chez toi en pyjama. La cause te remercie, et ta soirée est parfaite.', 'g']; }]] });
ev({ id: 'r21_cure', title: 'Ça ne va pas', keep: true, if: r21Star,
  t: () => 'La gloire, les soirées, la pression, le manque de sommeil. Tu tiens au café le jour, à autre chose la nuit. Ton entourage s\'inquiète.',
  c: [['Partir en cure, loin de tout', () => { fx({ happy: 15, health: 15, money: -EM(40000) }); return ['Six semaines dans une clinique en Suisse : marche, silence, thérapie. Tu reviens transformé·e.', 'g']; }],
    ['En parler publiquement', s => { fx({ happy: 10, health: 5 }); s.p.fame = clamp(s.p.fame + 5); return ['Tu racontes tes difficultés dans une interview. Des milliers de messages de soutien. Tu te sens moins seul·e.', 'g']; }],
    ['Continuer comme avant', () => { fx({ happy: -10, health: -12 }); return ['Tu continues. Tu tiens debout, mais de moins en moins.', 'b']; }]] });

/* ---------- Activités de star ---------- */
ACTIVITIES.push({ id: 'r21_vie', cat: 'fun', ic: 'star', from: 1920, n: 'La vie de star', d: 'Garde du corps, chirurgie, autobiographie, villa', w: 'free', ok: p => (p.fame || 0) >= 50 && p.age >= 16 && !p.prison, why: () => 'Il faut être célèbre', menu: () => {
  const p = S.p, st = r21S(), L = [];
  L.push({ n: st.guard ? 'Renvoyer ton garde du corps' : 'Embaucher un garde du corps', d: `${fmt(EM(60000))} par an`, run: () => { st.guard = st.guard ? 0 : 1; return [st.guard ? 'Ton garde du corps te suit partout, même aux toilettes du restaurant. Tu te sens en sécurité, et un peu surveillé·e.' : 'Tu te passes de garde du corps. Au supermarché, on te reconnaît dans chaque rayon.', 'n']; } });
  if (yearNow() >= 1950) L.push({ n: 'Chirurgie esthétique', d: `${fmt(EM(15000))}, un résultat jamais garanti`, run: () => { if (lim('r21chir', 1)) return ['Ton chirurgien refuse d\'opérer deux fois dans l\'année.', 'x']; const e = pay(EM(15000)); if (e) return [e, 'x']; if (chance(.75)) { fx({ looks: rnd(4, 9) }); return ['Le résultat est naturel. Tout le monde dit que tu as « l\'air reposé·e ».', 'g']; } fx({ looks: -rnd(5, 10), happy: -8 }); return ['Le résultat est raté. Les magazines comparent les photos avant et après. Ça fait mal.', 'b']; } });
  if (!p.flags.r21bio) L.push({ n: 'Écrire ton autobiographie', d: 'Tout raconter, ou presque', run: () => { p.flags.r21bio = 1; const g = EM(Math.round(rnd(50000, 400000) * (p.fame / 60))); fx({ money: g }); p.fame = clamp(p.fame + 4); return [`Ton autobiographie sort, écrite avec un prête-plume qui a tout embelli. Elle se vend très bien : ${fmt(g)} d'avance et de droits.`, 'g']; } });
  if (!p.assets.some(a => a.r21villa) && yearNow() >= 1930) L.push({ n: 'Acheter une villa à Los Angeles', d: fmt(EM(4000000)), run: () => { const c = EM(4000000); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c, happy: 10 }); const a = addAsset({ k: 'home', n: 'Villa à Los Angeles, sur les collines', value: c, cost: c }); a.r21villa = 1; return ['Piscine à débordement, vue sur la ville, et un voisin acteur qui te salue depuis son jardin. Tu es arrivé·e.', 'big']; } });
  L.push({ n: 'Organiser un gala de charité', d: 'Pour une cause qui te tient à cœur', run: () => { if (lim('r21charite', 1)) return ['Un gala par an, c\'est déjà beaucoup d\'organisation.', 'x']; fx({ money: -EM(30000), happy: 8 }); p.fame = clamp(p.fame + 3); return [pick(['Ton gala lève des millions pour la recherche médicale. Tu as dansé avec un ministre.', 'Ton gala pour les enfants hospitalisés est un succès. Tu as chanté faux, mais pour la bonne cause.']), 'g']; } });
  return L;
} });

/* ---------- Cinéma : saisons de séries, réalisation, soirée des prix ---------- */
ev({ id: 'r21_saison', title: 'La saison suivante', keep: true, if: s => !!s.p.cinema && !s.p.cinema.ret,
  t: (s, c) => `« ${c.n} » marche bien. La chaîne hésite entre commander une nouvelle saison et passer à autre chose. Ton agent te dit que tu peux peser dans la décision.`,
  c: [['Exiger une augmentation pour rempiler', (s, c) => { const m = s.p.cinema; if (chance(.55)) { const g = EM(rnd(80000, 400000)); fx({ money: g }); m.bank = clamp(m.bank + 4); return [`La production cède. Nouvelle saison, et ${fmt(g)} de plus pour toi. Tes partenaires de jeu, eux, n'ont rien eu.`, 'g']; } return ['La production refuse et écrit la mort de ton personnage dans le premier épisode de la saison suivante.', 'b']; }],
    ['Signer pour trois saisons de plus', (s, c) => { const m = s.p.cinema; const g = EM(rnd(100000, 300000)); fx({ money: g }); m.bank = clamp(m.bank + 6); m.prestige = clamp(m.prestige - 2); return [`Trois saisons de plus, ${fmt(g)} garantis. Tu seras ce personnage pour toujours, que tu le veuilles ou non.`, 'g']; }],
    ['Partir au sommet', (s, c) => { const m = s.p.cinema; m.prestige = clamp(m.prestige + 4); return ['Tu quittes la série au sommet. Les fans pleurent. Le cinéma d\'auteur t\'ouvre ses portes.', 'n']; }]] });
const r21Dir = () => { const m = S.p.cinema; return m && (m.r21dir || (m.r21dir = [])); };
cinemaActions = (orig => function () {
  const L = orig(), m = S.p.cinema; if (!m || m.ret) return L;
  if (m.prestige >= 35 || m.bank >= 45) L.splice(Math.min(3, L.length), 0, { n: 'Réaliser ton propre film', d: `Écrire, financer, diriger (mise : ${fmt(EM(200000))})`, ic: 'film', run: () => {
    if (lim('r21real', 1)) return ['Un film par an, c\'est déjà un exploit.', 'x'];
    const c = EM(200000); if (S.p.money < c) return [`Il te faut ${fmt(c)} pour boucler le financement.`, 'x'];
    fx({ money: -c }); queue('r21_real'); return ['', 'q']; } });
  return L;
})(cinemaActions);
ev({ id: 'r21_real', title: 'Ton film', keep: true, if: s => !!s.p.cinema,
  t: () => 'Tu passes derrière la caméra. Le scénario est prêt, l\'équipe est réunie. Reste à choisir le genre de film que tu veux faire.',
  c: [['Un film d\'auteur, personnel', s => r21Shoot('auteur')], ['Une comédie populaire', s => r21Shoot('comedie')], ['Un film d\'action, avec des explosions', s => r21Shoot('action')]] });
function r21Shoot(k) {
  const p = S.p, m = p.cinema, sk = cinemaSk(), base = sk * .4 + m.prestige * .3 + m.bank * .2 + rnd(-20, 20);
  const crit = clamp(base + (k === 'auteur' ? 15 : k === 'action' ? -10 : 0)), box = clamp(base + (k === 'action' ? 15 : k === 'comedie' ? 10 : -15));
  const n = cinemaTitleGen(), rec = EM(Math.round(Math.pow(10, 5 + box / 25)));
  r21Dir().push({ n, y: yearNow(), crit, box }); fx({ money: rec });
  m.prestige = clamp(m.prestige + (crit - 50) / 8); m.bank = clamp(m.bank + (box - 50) / 10);
  if (crit >= 80 && chance(.2)) { m.prizes.push(`${yearNow() >= 1976 && p.country === 'FR' ? 'César du meilleur réalisateur' : 'Prix de la mise en scène'} ${yearNow()}`); fx({ happy: 20 }); p.fame = clamp(p.fame + 8); return [`« ${n} », ton film, est salué par la critique et récompensé pour sa mise en scène ! Recettes : ${fmt(rec)}.`, 'big']; }
  if (box >= 70) return [`« ${n} », ton film, est un carton en salles. Recettes : ${fmt(rec)}. Les producteurs veulent déjà ton prochain.`, 'big'];
  if (crit >= 60) return [`« ${n} », ton film, est bien accueilli par la critique, sans attirer les foules. Recettes : ${fmt(rec)}.`, 'g'];
  return [`« ${n} », ton film, est un échec. Recettes : ${fmt(rec)}. Tu repasses devant la caméra, en tant qu'acteur·rice.`, 'b'];
}
/* La soirée des prix : le moment du discours */
cinemaPrizes = (orig => function () { const m = S.p.cinema, n = m ? m.prizes.length : 0; orig(); if (m && m.prizes.length > n && yearNow() >= 1950) queue('r21_discours'); })(cinemaPrizes);
ev({ id: 'r21_discours', title: 'Le discours', keep: true, if: s => !!s.p.cinema,
  t: () => 'Tu viens d\'être appelé·e sur scène. La statuette est lourde. Des millions de personnes te regardent. Tu as 45 secondes.',
  c: [['Remercier ta mère, en larmes', s => { fx({ happy: 8 }); s.p.fame = clamp(s.p.fame + 3); return ['Tu remercies ta mère, ta grand-mère et ton prof de théâtre du collège. Toute la salle est émue. Ta mère aussi, devant sa télé.', 'g']; }],
    ['Faire un discours engagé', s => { s.p.fame = clamp(s.p.fame + 6); if (chance(.5)) return ['Ton discours politique fait la une le lendemain. Certains t\'adorent, d\'autres te détestent.', 'n']; return ['Ton discours est repris dans le monde entier. On le cite encore des années plus tard.', 'g']; }],
    ['Faire rire la salle', s => { if (chance(.6)) { s.p.fame = clamp(s.p.fame + 5); return ['Ta blague fait rire toute la salle, même le présentateur. Le meilleur moment de la soirée.', 'g']; } return ['Ta blague tombe à plat. Un silence de trois secondes, qui dure une éternité.', 'b']; }]] });
