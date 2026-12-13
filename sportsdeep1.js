/* ===== GALÈRE v5.86 — carrière sportive plus profonde (1/2) : sponsors et image, dopage. Pour tous les sports modernes.
   Contrats pub nommés et datés, réseaux sociaux, bad buzz, ta propre marque ; offres de dopage, contrôles inopinés,
   descentes de police, aveux et lanceurs d'alerte. ===== */
const r17Pro = s => !!s.p.sport && s.p.sport.stage === 'pro' && SP[s.p.sport.id] && !ANCIENT[SP[s.p.sport.id].kind] && yearNow() >= 1950;
const r17Deals = sp => sp.r17deals || (sp.r17deals = []);
const R17_BRANDS = y => [['une marque de rasoirs', 'rasoirs'], ['une marque de voitures', 'voitures'], ['une chaîne de fast-food', 'fast-food'], ['une banque', 'banque'], ['une marque de montres de luxe', 'montres'], ['une marque de céréales', 'céréales'], ...(y >= 1990 ? [['un opérateur téléphonique', 'téléphonie']] : []), ...(y >= 2010 ? [['un site de paris sportifs', 'paris']] : []), ...(y >= 1975 ? [['une marque de boissons énergisantes', 'boissons']] : [['une marque de pastis', 'pastis']])];

/* Les contrats pub : un bonus de sponsoring tant qu'ils courent */
fameUpdate = (orig => function (sp) {
  orig(sp); if (!sp || sp.stage !== 'pro') return;
  const L = r17Deals(sp); let bonus = 0;
  for (const d of L) if (d.y > 0) { bonus += d.v; d.y--; }
  sp.spons = (sp.spons || 0) + bonus;
  sp.r17deals = L.filter(d => d.y > 0);
  if (sp.r17brand && S.p.fame) sp.spons += Math.round(S.p.fame * 120 * sportPay());
})(fameUpdate);
sportYear = (orig => function () {
  orig(); const p = S.p, sp = p.sport; if (!sp || S.dead || !r17Pro(S)) return;
  if (p.fame >= 35 && chance(.25) && !S.queue.some(q => q.id === 'r17_pub')) queue('r17_pub');
  if (p.fame >= 40 && chance(.1)) queue('r17_badbuzz');
  if (yearNow() >= 1966 && chance(.12)) queue('r17_dope_offre');
  if (yearNow() >= 2004 && chance(.15)) queue('r17_localisation');
  if (yearNow() >= 1998 && sp.dope && chance(.25)) queue('r17_descente');
  if (sp.ban >= 1 && !sp.r17ban) { sp.r17ban = 1; queue('r17_aveux'); }
})(sportYear);

/* ---------- Sponsors et image ---------- */
ev({ id: 'r17_pub', title: 'Un contrat publicitaire', keep: true, if: r17Pro,
  init: s => { const b = pick(R17_BRANDS(yearNow())); return { b: b[0], k: b[1], v: Math.round(rnd(20000, 120000) * (1 + s.p.fame / 25) * sportPay() / 1000) * 1000, y: rnd(2, 4) }; },
  t: (s, c) => c.k === 'paris' ? `${cap1(c.b)} veut faire de toi son visage pendant ${c.y} ans : spots télé, affiches dans le métro, et ${fmt(c.v)} par an. Les associations de lutte contre l'addiction sont déjà furieuses.` : c.k === 'fast-food' ? `${cap1(c.b)} veut faire de toi son visage pendant ${c.y} ans : spots télé, affiches dans le métro, et ${fmt(c.v)} par an. Ton nutritionniste fait une syncope.` : `${cap1(c.b)} veut faire de toi son visage pendant ${c.y} ans : spots télé, affiches dans le métro, et ${fmt(c.v)} par an. Le tournage dure deux jours.`,
  c: [['Signer', (s, c) => { r17Deals(s.p.sport).push({ n: c.b, v: c.v, y: c.y }); s.p.fame = clamp(s.p.fame + 4); fx({ happy: 5 }); return [pick([`Tournage du spot : on te fait dire ta réplique 47 fois. Elle tient en quatre mots. Tu es maintenant le visage de ${c.b}.`, `Ton visage géant est sur les abribus. Ta mère prend des photos de chaque affiche. Contrat de ${fmt(c.v)} par an.`]), 'g']; }],
    ['Négocier plus cher', (s, c) => { if (chance(.45 + s.p.fame / 300)) { const v = Math.round(c.v * 1.5); r17Deals(s.p.sport).push({ n: c.b, v, y: c.y }); return [`Ton agent obtient ${fmt(v)} par an. La marque grince des dents, mais elle signe.`, 'g']; } return ['La marque trouve que tu exagères. Elle signe avec ton rival, qui sourit désormais sur toutes les affiches.', 'n']; }],
    ['Refuser', (s, c) => { if (c.k === 'paris' || c.k === 'fast-food') { s.p.fame = clamp(s.p.fame + 2); return ['Tu refuses par principe. Quelques journalistes saluent ton choix.', 'n']; } return ['Tu refuses. Ton agent soupire très fort au téléphone.', 'n']; }]] });
ev({ id: 'r17_badbuzz', title: 'Le bad buzz', keep: true, if: r17Pro,
  init: () => ({ k: pick(yearNow() >= 2008 ? ['tweet', 'video', 'soiree'] : ['soiree', 'interview']) }),
  t: (s, c) => ({ tweet: 'Un journaliste ressort un vieux message que tu avais posté à seize ans. Il est très bête, et un peu pire que bête. Les réseaux s\'enflamment.', video: 'Une vidéo te montre en train d\'insulter un supporter à la sortie du stade. Elle fait trois millions de vues en une nuit.', soiree: 'Un magazine publie des photos de toi en boîte de nuit, à 4 heures du matin, la veille d\'un grand rendez-vous. Tu as perdu.', interview: 'Ta petite phrase en interview d\'après-match fait la une : tu as traité ton entraîneur d\'incapable.' })[c.k],
  c: [['Présenter des excuses publiques', s => { s.p.fame = clamp(s.p.fame - 3); return ['Tu publies un communiqué d\'excuses écrit par ton agent. L\'affaire retombe en une semaine. Un sponsor te retire quand même sa confiance.', 'n']; }],
    ['Nier et attaquer les journalistes', s => { const sp = s.p.sport; if (chance(.4)) { s.p.fame = clamp(s.p.fame + 3); return ['Tes fans prennent ta défense. L\'histoire se retourne contre le journal. Tu en sors grandi·e, va savoir comment.', 'g']; } sp.r17deals = []; s.p.fame = clamp(s.p.fame - 10); return ['Ça empire. Tous tes contrats publicitaires sont résiliés le même jour. Ton agent ne répond plus.', 'b']; }],
    ['En rire et faire le buzz', s => { s.p.fame = clamp(s.p.fame + 5); if (chance(.5)) { r17Deals(s.p.sport).splice(0, 1); return ['Tu transformes l\'affaire en blague. Les gens adorent. Un sponsor, lui, n\'a pas ri.', 'n']; } return ['Ton autodérision fait mouche. Une marque te propose même de faire une pub là-dessus.', 'g']; }]] });

/* ---------- Dopage ---------- */
ev({ id: 'r17_dope_offre', title: 'Une proposition', keep: true, if: s => r17Pro(s) && yearNow() >= 1966 && !s.p.sport.dope,
  init: () => { const y = yearNow(); return { sub: y >= 2010 ? 'des micro-doses indétectables' : y >= 1990 ? 'un programme d\'EPO' : y >= 1975 ? 'une cure de stéroïdes anabolisants' : 'des amphétamines' }; },
  t: (s, c) => `${pick(['Un médecin qui suit plusieurs athlètes', 'Un coéquipier qui marche fort depuis un an', 'Ton nouveau préparateur physique'])} te prend à part. Il te propose ${c.sub}. « Tout le monde le fait. Sans ça, tu ne gagneras jamais. »`,
  c: [['Accepter', (s, c) => { const sp = s.p.sport; sp.dope = 2; sp.form = clamp(sp.form + 10); return [`Tu commences ${c.sub}. Tu récupères deux fois plus vite. Tu dors mal et tu as un goût de métal dans la bouche.`, 'n']; }],
    ['Refuser', s => { fx({ happy: 2 }); return ['Tu refuses. Il hausse les épaules : « Tu reviendras me voir quand tu en auras marre de perdre. »', 'n']; }],
    ['Le dénoncer', s => { const sp = s.p.sport; s.p.fame = clamp(s.p.fame + 6); if (chance(.5)) { sp.form = clamp(sp.form - 8); fx({ happy: -8 }); return ['Tu préviens l\'agence antidopage. L\'enquête est ouverte, mais dans le vestiaire, on ne te parle plus. Tu es « la balance ».', 'n']; } spPal(G('Lanceur d\'alerte antidopage', 'Lanceuse d\'alerte antidopage')); fx({ happy: 6 }); return ['Ta dénonciation fait tomber tout un réseau. Les journaux te saluent. Certains coéquipiers, en privé, te remercient.', 'g']; }]] });
ev({ id: 'r17_localisation', title: 'Le contrôle inopiné', keep: true, if: s => r17Pro(s) && yearNow() >= 2004,
  t: s => { const m = s.p.sport.r17miss || 0; return m === 2 ? '6 heures du matin : un contrôleur antidopage sonne chez toi. Tu as déjà manqué deux contrôles cette année. Au troisième, c\'est la suspension.' : m === 1 ? '6 heures du matin : un contrôleur antidopage sonne chez toi. Tu as déjà manqué un contrôle cette année. Au troisième, c\'est la suspension.' : '6 heures du matin : un contrôleur antidopage sonne chez toi. Tu dois déclarer où tu dors chaque nuit, et tu as oublié de mettre à jour ta localisation.'; },
  c: [['Ouvrir la porte en pyjama', s => { const sp = s.p.sport; if (sp.dope && chance(.6)) { queue('sp_positive'); return ['Tu fais pipi dans le gobelet devant le contrôleur. Tu as un très mauvais pressentiment.', 'b']; } return ['Contrôle négatif. Le contrôleur repart, toi tu te recouches.', 'n']; }],
    ['Faire semblant de ne pas être là', s => { const sp = s.p.sport; sp.r17miss = (sp.r17miss || 0) + 1; if (sp.r17miss >= 3) { sp.r17miss = 0; sp.ban = Math.max(sp.ban, 1); s.p.fame = clamp(s.p.fame - 10); return ['Troisième contrôle manqué. Un an de suspension, même sans contrôle positif.', 'b']; } return ['Il repart. C\'est un contrôle manqué de plus sur ta fiche.', 'n']; }]] });
ev({ id: 'r17_descente', title: 'La descente de police', keep: true, if: s => r17Pro(s) && !!s.p.sport.dope && yearNow() >= 1998,
  t: () => 'Six heures du matin, la police débarque à l\'hôtel de ton équipe. Ils fouillent les chambres et les voitures du staff. Dans ta trousse de toilette, il y a des seringues.',
  c: [['Tout jeter dans les toilettes', s => { if (chance(.55)) { fx({ happy: -4 }); return ['Tu tires la chasse juste à temps. Les policiers fouillent ta chambre et ne trouvent rien. Ton cœur bat à 180.', 'n']; } s.p.sport.ban = Math.max(s.p.sport.ban, 2); s.p.fame = clamp(s.p.fame - 15); fx({ money: -Math.round(15000 * sportPay()) }); return ['Les toilettes se bouchent. La police repêche tout. Garde à vue, mise en examen, et deux ans de suspension.', 'b']; }],
    ['Coopérer avec les enquêteurs', s => { s.p.sport.ban = Math.max(s.p.sport.ban, 1); s.p.sport.dope = 0; s.p.fame = clamp(s.p.fame - 8); return ['Tu donnes les noms. Ta peine est réduite à un an. Ton équipe est exclue de la course.', 'b']; }]] });
ev({ id: 'r17_aveux', title: 'Après la suspension', keep: true, if: s => !!s.p.sport,
  t: () => 'Ta suspension est tombée. Les journalistes campent devant chez toi. Une grande émission de télé te propose un entretien exclusif.',
  c: [['Tout avouer à la télé', s => { s.p.fame = clamp(s.p.fame + 5); fx({ happy: 6 }); return ['Tu racontes tout, les larmes aux yeux, devant cinq millions de téléspectateurs. Certains te pardonnent. D\'autres jamais.', 'n']; }],
    ['Nier jusqu\'au bout', s => { s.p.fame = clamp(s.p.fame - 6); return ['Tu nies tout, même l\'évidence. Dans dix ans, on en parlera encore.', 'b']; }],
    ['Écrire un livre', s => { const g = Math.round(rnd(30000, 150000) * sportPay()); fx({ money: g }); s.p.fame = clamp(s.p.fame + 3); return [`Ton livre-confession devient un best-seller. Droits d'auteur : ${fmt(g)}. Ton ancien médecin porte plainte en diffamation.`, 'n']; }]] });

/* ---------- Actions : réseaux sociaux, ta marque, tes sponsors ---------- */
sportActions = (orig => function () {
  const L = orig(), p = S.p, sp = p.sport; if (!sp || !r17Pro(S)) return L;
  const y = yearNow(), D = r17Deals(sp);
  if (D.length || sp.spons) L.push({ n: 'Tes sponsors', d: `${fmt(sp.spons || 0)} par an`, run: () => [D.length ? `Tes contrats publicitaires : ${D.map(d => `${d.n} (${fmt(d.v)} par an, encore ${ans(d.y)})`).join(' ; ')}.` : 'Pas de contrat publicitaire en cours, seulement ton équipementier.', 'n'] });
  if (y >= 2008) L.push({ n: 'Poster sur les réseaux', d: 'Notoriété +, un risque de bad buzz', run: () => { if (lim('r17post', 3)) return ['Ton téléphone n\'a plus de batterie, et toi non plus.', 'x']; p.fame = clamp(p.fame + rnd(1, 4)); if (chance(.1)) { queue('r17_badbuzz'); return ['Ton post fait réagir. Beaucoup trop.', 'b']; } return [pick(['Une photo de ton petit-déjeuner protéiné : 200 000 j\'aime.', 'Une vidéo de toi à l\'entraînement : tes fans adorent.', 'Un selfie avec ta grand-mère : c\'est ton post le plus aimé.']), 'g']; } });
  if (!sp.r17brand && p.fame >= 55 && y >= 1980) L.push({ n: 'Lancer ta propre marque', d: `Vêtements, parfum, boissons (${fmt(Math.round(80000 * sportPay()))})`, run: () => { const c = Math.round(80000 * sportPay()); if (p.money < c) return [`Il te faut ${fmt(c)}.`, 'x']; fx({ money: -c }); sp.r17brand = 1; addAsset({ k: 'biz', n: `Marque « ${p.last} » (${pick(['vêtements', 'parfum', 'boissons'])})`, value: c, cost: c, margin: .1 + Math.min(.2, p.fame / 400) }); return ['Tu lances ta marque avec ton nom dessus. Les premiers modèles partent en un week-end.', 'big']; } });
  return L;
})(sportActions);
