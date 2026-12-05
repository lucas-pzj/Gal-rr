/* ===== GALÈRE v5.30 — influence : de la figure de salon au TikTokeur (et au-delà) ===== */
/* Une carrière à part (comme la musique), cumulable avec un métier. La « plateforme » suit l'époque :
   salons → gazettes mondaines → radio → télé → blog → YouTube → Instagram → TikTok → plateforme du futur.
   p.inf = { y0, niche, fol (abonnés/admirateurs), eng (engagement 0-100), img (image publique 0-100), deals, brand, scandals, earned, plat, last, pause } */
const INF_PLAT = [
  { id: 'salon', from: 1650, n: 'les salons', who: ['Dandy des salons', 'Salonnière en vue'], u: 'admirateurs', k: .02 },
  { id: 'gazette', from: 1850, n: 'les gazettes mondaines', who: ['Chroniqueur mondain', 'Chroniqueuse mondaine'], u: 'lecteurs', k: .05 },
  { id: 'radio', from: 1930, n: 'la radio', who: ['Vedette de la radio', 'Vedette de la radio'], u: 'auditeurs', k: .2 },
  { id: 'tele', from: 1960, n: 'la télévision', who: ['Personnalité de la télé', 'Personnalité de la télé'], u: 'téléspectateurs', k: .3 },
  { id: 'blog', from: 1998, n: 'les blogs', who: ['Blogueur', 'Blogueuse'], u: 'lecteurs', k: .4 },
  { id: 'yt', from: 2006, n: 'YouTube', who: ['Youtubeur', 'Youtubeuse'], u: 'abonnés', k: 1 },
  { id: 'insta', from: 2013, n: 'Instagram', who: ['Instagrameur', 'Instagrameuse'], u: 'abonnés', k: 1 },
  { id: 'tiktok', from: 2019, n: 'TikTok', who: ['TikTokeur', 'TikTokeuse'], u: 'abonnés', k: 1.2 },
  { id: 'holo', from: 2036, n: 'l\'HoloStream', who: ['Holo-créateur', 'Holo-créatrice'], u: 'abonnés', k: 1.4 }
];
const INF_NICHES = [
  { id: 'humour', n: 'Humour', from: 1650 }, { id: 'mode', n: 'Mode et beauté', from: 1650 }, { id: 'lifestyle', n: 'Lifestyle', from: 1650 },
  { id: 'polem', n: 'Polémiques et débats', from: 1650 }, { id: 'sport', n: 'Sport et muscu', from: 1900 }, { id: 'cuisine', n: 'Cuisine', from: 1930 },
  { id: 'voyage', n: 'Voyage', from: 1950 }, { id: 'gaming', n: 'Jeux vidéo', from: 2005 }
];
const infPlat = (y = yearNow()) => INF_PLAT.slice().reverse().find(x => y >= x.from);
const infOpen = () => yearNow() >= 1650;
const infFmt = n => n >= 1e6 ? `${(n / 1e6).toFixed(1).replace('.', ',').replace(',0', '')} M` : n >= 1000 ? `${Math.round(n / 1000)} k` : `${Math.round(n)}`;
const infK = () => 2500 * polPay();
function infStart(niche) {
  const p = S.p; if (p.inf && !p.inf.ret) return ['Tu as déjà une audience à entretenir.', 'x'];
  const pl = infPlat();
  p.inf = { y0: yearNow(), niche, fol: rnd(20, 120) + p.fame * 30, eng: rnd(40, 60), img: 55, deals: 0, brand: null, scandals: 0, earned: 0, plat: pl.id, last: null, pause: 0 };
  fx({ happy: 5 });
  return [`Te voilà ${lc1(gt(pl.who))}, côté ${lc1(INF_NICHES.find(x => x.id === niche).n)}. ${pl.id === 'salon' ? 'Tu soignes tes bons mots et ta perruque.' : pl.id === 'gazette' ? 'Ta première chronique paraît en page 6, entre deux réclames.' : pl.id === 'radio' || pl.id === 'tele' ? 'Premier passage à l\'antenne : tu as tremblé, personne ne l\'a vu.' : 'Premier post. Douze vues, dont ta mère.'}`, 'big'];
}
function infPost(kind) {
  const p = S.p, m = p.inf, pl = infPlat();
  if (lim('inf_post', 4)) return ['Ton public a besoin de respirer. Toi aussi.', 'x'];
  const tal = (p.st.looks - 50) / 6 + (hid('charm') - 50) / 6 + (p.st.smarts - 50) / 10;
  const R0 = { calme: [-2, 6, .02], tendance: [-6, 14, .04], choc: [-20, 30, .1] }[kind];
  const sc = rnd(R0[0], R0[1]) + tal + (m.eng - 50) / 6;
  const viral = chance(R0[2] + Math.max(0, sc) / 400);
  let g = Math.round(m.fol * (sc / 100) + 30 * pl.k * (1 + sc / 20));
  if (viral) g = Math.round(m.fol * rnd(30, 120) / 100 + 2000 * pl.k * 10);
  m.fol = Math.max(10, m.fol + g); m.eng = clamp(m.eng + (sc > 0 ? 3 : -4)); m.last = yearNow();
  if (kind === 'choc') { m.img = clamp(m.img - rnd(2, 8)); if (chance(.2)) queue('inf_badbuzz'); }
  if (viral) { p.fame = clamp(p.fame + 4); return [`${pick(pl.id === 'salon' ? ['Ton bon mot fait le tour de tous les salons de Paris en une semaine.'] : pl.id === 'gazette' ? ['Ta chronique est reprise dans toutes les gazettes du pays.'] : pl.id === 'radio' || pl.id === 'tele' ? ['Ta séquence est sur toutes les lèvres le lendemain.'] : ['VIRAL : ton contenu explose, des millions de vues en deux jours.'])} +${infFmt(g)} ${pl.u}.`, 'big']; }
  return [g >= 0 ? `${pick(['Bon accueil.', 'Ça plaît.', 'Ton public répond présent.'])} +${infFmt(g)} ${pl.u}.` : `Flop. Tu perds ${infFmt(-g)} ${pl.u}.`, g >= 0 ? 'g' : 'b'];
}
function infDeal(shady) {
  const p = S.p, m = p.inf;
  if (lim('inf_deal', 2)) return ['Ton agent a déjà signé assez de contrats cette année.', 'x'];
  if (m.fol < 5000) return ['Les marques ne s\'intéressent pas encore à toi (il faut au moins 5 k).', 'x'];
  const g = Math.round(m.fol * (shady ? .09 : .04) * polPay() / 10) * 10;
  fx({ money: g }); m.earned += g; m.deals++;
  if (shady) { m.img = clamp(m.img - rnd(6, 14)); if (chance(.35)) queue('inf_arnaque'); return [`Placement pour ${pick(yearNow() >= 2015 ? ['une appli de paris sportifs', 'une crypto « qui va x100 »', 'un complément « brûle-graisse »'] : ['un tonique miracle', 'une loterie douteuse'])} : ${fmt(g)}. Tes ${infPlat().u} grincent des dents.`, 'n']; }
  return [`Partenariat avec ${pick(['une marque de vêtements', 'une marque de cosmétiques', 'un équipementier', 'une chaîne de restaurants', 'une marque de boissons'])} : ${fmt(g)}.`, 'g'];
}
function infActions() {
  const p = S.p, m = p.inf, pl = infPlat(), L = [];
  if (m.ret) return [{ n: 'Faire ton retour', ic: 'star', run: () => { m.ret = 0; m.eng = 60; return ['Grand retour : « Vous m\'avez manqué. » Ton public t\'attendait.', 'big']; } }];
  L.push({ n: pl.id === 'salon' ? 'Briller en société' : pl.id === 'gazette' ? 'Écrire une chronique' : pl.id === 'radio' || pl.id === 'tele' ? 'Passer à l\'antenne' : 'Publier du contenu', d: 'Choisis le ton', ic: 'spark', menu: () => [
    { n: 'Contenu tranquille', d: 'Croissance lente, sans risque', run: () => infPost('calme') },
    { n: 'Surfer sur la tendance', d: 'Plus de vues, plus de variance', run: () => infPost('tendance') },
    { n: 'Contenu choc', d: 'Viral… ou bad buzz', danger: 1, run: () => infPost('choc') }] });
  L.push({ n: 'Collaboration avec un autre créateur', d: 'Échanger vos audiences', ic: 'users', run: () => { if (lim('inf_collab', 2)) return ['Tes collabs de l\'année sont déjà calées.', 'x']; const x = npc(null, 18, 40), big = chance(.4); const g = Math.round(m.fol * (big ? rnd(15, 40) : rnd(2, 10)) / 100) + 200; m.fol += g; return [`Collab avec ${x.first} ${x.last}${big ? ', une grosse pointure' : ''} : +${infFmt(g)} ${pl.u}.`, 'g']; } });
  L.push({ n: 'Partenariat de marque', d: m.fol < 5000 ? '5 k minimum' : 'De l\'argent, en échange de ton image', dis: m.fol < 5000, ic: 'coin', menu: () => [{ n: 'Une marque sérieuse', run: () => infDeal(false) }, { n: 'Un placement douteux, très bien payé', danger: 1, run: () => infDeal(true) }] });
  if (!m.brand && m.fol >= 200000) { const cost = Math.round(infK() * 8 / 100) * 100; L.push({ n: 'Lancer ta propre marque', d: `${fmt(cost)} · revenus chaque année`, ic: 'bag2', run: () => { const e = pay(cost); if (e) return [e, 'x']; m.brand = `${p.first} ${pick(['Paris', 'Studio', 'Club', 'Beauty', 'Wear'])}`; return [`Tu lances « ${m.brand} ». Ton public se rue dessus le premier jour.`, 'big']; } }); }
  L.push({ n: 'Faire une pause', d: 'Recharger les batteries, perdre un peu d\'audience', ic: 'moon', run: () => { if (lim('inf_pause', 1)) return ['Tu es déjà en pause.', 'x']; m.pause = 1; m.fol = Math.round(m.fol * .92); fx({ happy: 10, health: 3 }); return ['Tu coupes tout. Ça fait un bien fou.', 'g']; } });
  L.push({ n: 'Arrêter l\'influence', danger: 1, ic: 'moon', run: () => { m.ret = 1; return ['Tu supprimes tes applis. Silence radio.', 'n']; } });
  return L;
}
function infYear() {
  const p = S.p, m = p.inf; if (!m || S.dead) return;
  const y = yearNow(), pl = infPlat();
  if (m.plat !== pl.id) { const old = INF_PLAT.find(x => x.id === m.plat); m.plat = pl.id; m.fol = Math.round(m.fol * (old.k < pl.k ? rnd(40, 80) / 100 : rnd(60, 90) / 100)); say(`L'ère de ${old ? old.n : '…'} est finie : le public est parti sur ${pl.n}. Tu migres, et tu emmènes une partie de ton audience. Te voilà ${lc1(gt(pl.who))}.`, 'big', 'Influence'); }
  if (m.ret) { m.fol = Math.round(m.fol * .85); return; }
  const inc = Math.round(m.fol * .006 * pl.k * polPay() * (m.eng / 50) + (m.brand ? m.fol * .01 * polPay() : 0));
  if (inc > 0) { fx({ money: inc }); m.earned += inc; p.earned += inc; }
  if (!m.pause && (m.last == null || y - m.last >= 1)) { m.fol = Math.round(m.fol * .88); m.eng = clamp(m.eng - 6); }
  m.pause = 0;
  p.fame = clamp(Math.max(p.fame, Math.round(Math.log10(Math.max(10, m.fol)) * 10 - 20)));
  if (m.fol > 50000 && chance(.08)) { fx({ happy: -10 }); say('Burn-out numérique : les commentaires haineux, la course aux vues, l\'angoisse de l\'algorithme. Tu craques.', 'b', 'Influence'); }
  if (chance(.25)) queue(pick(['inf_hate', 'inf_tv', m.fol > 300000 && y >= 2010 ? 'inf_dubai' : 'inf_hate', 'inf_algo']));
}
ev({ id: 'inf_badbuzz', title: 'Bad buzz', if: s => !!s.p.inf,
  t: () => 'Ton dernier contenu choc passe très mal : on t\'accuse de tout, ton nom est en tendance pour les pires raisons.',
  c: [['Vidéo d\'excuses en pleurs', s => { const m = s.p.inf; m.img = clamp(m.img + 3); m.fol = Math.round(m.fol * .95); return ['Fond blanc, sweat gris, voix tremblante. Ça passe… à peu près.', 'n']; }], ['Assumer et en remettre une couche', s => { const m = s.p.inf; m.scandals++; if (chance(.45)) { m.fol = Math.round(m.fol * 1.2); return ['Ton public de fans te soutient : tu gagnes des abonnés, tu perds des sponsors.', 'n']; } m.fol = Math.round(m.fol * .7); m.img = clamp(m.img - 15); return ['Raz-de-marée de désabonnements. Les marques te lâchent une à une.', 'b']; }]] });
ev({ id: 'inf_arnaque', title: 'Le placement qui tourne mal', if: s => !!s.p.inf,
  t: () => 'Le produit que tu as vanté était une arnaque : des milliers de tes abonnés ont perdu de l\'argent. Une association porte plainte.',
  c: [['Rembourser une partie des victimes', s => { const m = s.p.inf; fx({ money: -Math.round(m.earned * .1) }); m.img = clamp(m.img + 5); return ['Tu rembourses ce que tu peux. Ça limite la casse.', 'n']; }], ['Faire profil bas', s => { const m = s.p.inf; m.img = clamp(m.img - 12); m.fol = Math.round(m.fol * .85); if (chance(.2)) fx({ money: -Math.round(infK() * 4) }); return ['Tu disparais deux mois. La justice, elle, n\'oublie pas : amende pour pratique commerciale trompeuse.', 'b']; }]] });
ev({ id: 'inf_hate', title: 'Le harcèlement', if: s => !!s.p.inf,
  t: () => 'Une vague de messages haineux s\'abat sur toi, certains vont jusqu\'aux menaces.',
  c: [['Porter plainte', s => { if (chance(.5)) { s.p.inf.img = clamp(s.p.inf.img + 4); return ['Plusieurs harceleurs sont identifiés et condamnés. Tu en parles publiquement, on salue ton courage.', 'g']; } return ['La plainte traîne. Tu apprends à vivre avec.', 'n']; }], ['Couper les commentaires et souffler', s => { fx({ happy: 4 }); s.p.inf.eng = clamp(s.p.inf.eng - 4); return ['Tu coupes. Le calme revient, l\'engagement baisse un peu.', 'n']; }]] });
ev({ id: 'inf_tv', title: 'Invitation', if: s => !!s.p.inf,
  t: () => yearNow() < 1930 ? 'Un grand nom t\'invite à son dîner : tout Paris y sera.' : 'Une grande émission t\'invite sur son plateau.',
  c: [['Y aller et briller', s => { const m = s.p.inf; if (chance(.55 + (hid('charm') - 50) / 150)) { m.fol = Math.round(m.fol * 1.25 + 1000); s.p.fame = clamp(s.p.fame + 3); return ['Tu crèves l\'écran. Le lendemain, tout le monde parle de toi.', 'big']; } m.img = clamp(m.img - 5); return ['Tu bafouilles, on se moque de toi. Le clip tourne en boucle.', 'b']; }], ['Décliner', () => ['Tu restes dans ton couloir. Prudent·e.', 'n']]] });
ev({ id: 'inf_dubai', title: 'Le mirage de Dubaï', if: s => !!s.p.inf,
  t: () => 'Une agence te propose de t\'installer à Dubaï : pas d\'impôts, des contrats en or, une villa avec piscine.',
  c: [['Partir', s => { const m = s.p.inf; fx({ money: Math.round(infK() * 6), happy: 6 }); m.img = clamp(m.img - 8); return ['Villa, piscine, contenus au soleil. Ton compte en banque explose, ta crédibilité un peu moins.', 'n']; }], ['Rester', s => { s.p.inf.img = clamp(s.p.inf.img + 3); return ['Tu restes. Ton public apprécie.', 'g']; }]] });
ev({ id: 'inf_algo', title: 'L\'algorithme change', if: s => !!s.p.inf && yearNow() >= 2006,
  t: () => 'La plateforme change son algorithme du jour au lendemain. Ta portée s\'effondre.',
  c: [['T\'adapter en urgence', s => { const m = s.p.inf; if (chance(.55)) { m.eng = clamp(m.eng + 8); return ['Nouveau format, nouveau rythme : tu retombes sur tes pattes.', 'g']; } m.fol = Math.round(m.fol * .9); return ['Tu galères à suivre. Tes chiffres baissent.', 'b']; }], ['Attendre que ça passe', s => { s.p.inf.fol = Math.round(s.p.inf.fol * .93); return ['Tu attends. Ça finit par se stabiliser, plus bas.', 'n']; }]] });
function infSection() {
  const p = S.p, m = p.inf, pl = infPlat();
  let h = kv('Plateforme', esc(cap1(pl.n))) + kv('Statut', esc(gt(pl.who))) + kv('Niche', esc(INF_NICHES.find(x => x.id === m.niche).n)) + kv(cap1(pl.u), infFmt(m.fol));
  h += barKV(`Engagement (${m.eng})`, m.eng, '--good') + barKV(`Image publique (${m.img})`, m.img, m.img < 35 ? '--bad' : '--warn');
  if (m.brand) h += kv('Ta marque', esc(m.brand));
  if (m.deals) h += kv('Partenariats', m.deals);
  if (m.earned) h += kv('Gagné grâce à l\'influence', `<span class="num">${fmt(m.earned)}</span>`);
  return { h: 'Influence', html: `<div class="card kv">${h}</div>`, items: mapActs(infActions(), 'Influence', 'spark', '#c77dff') };
}
function infStartItem() {
  const pl = infPlat();
  return { n: pl.id === 'salon' ? 'Devenir une figure des salons' : pl.id === 'gazette' ? 'Devenir chroniqueur·se mondain·e' : pl.id === 'radio' ? 'Devenir une vedette de la radio' : pl.id === 'tele' ? 'Devenir une personnalité de la télé' : `Te lancer sur ${pl.n}`, d: 'Choisis ta niche', ic: 'spark', c: '#c77dff',
    menu: () => INF_NICHES.filter(x => yearNow() >= x.from).map(x => ({ n: x.n, run: () => infStart(x.id) })) };
}
