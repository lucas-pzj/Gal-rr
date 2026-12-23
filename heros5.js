/* ===== GALÈRE v6.17 — Super-héros : un curseur de potentiel à la création (comme l'Éther), et 100 pouvoirs possibles tirés au hasard. ===== */
Object.assign(R29_POW, {
  ombre: 'Contrôle des ombres', lumiere: 'Contrôle de la lumière', eau: 'Contrôle de l\'eau', terre: 'Contrôle de la terre', vent: 'Contrôle du vent', metal: 'Contrôle du métal', magnet: 'Magnétisme', gravite: 'Contrôle de la gravité', meteo: 'Contrôle de la météo',
  poison: 'Toxines', acide: 'Crachat acide', fumee: 'Corps de fumée', cristal: 'Création de cristaux', bulles: 'Bulles indestructibles', champ: 'Champ de force', clone: 'Duplication', retrecir: 'Rétrécissement', geant: 'Gigantisme',
  intangible: 'Intangibilité', murs: 'Marche sur les murs', respir: 'Respiration sous l\'eau', nuit: 'Vision nocturne', ouie: 'Ouïe surhumaine', odorat: 'Odorat surhumain', reflexes: 'Réflexes surhumains', endurance: 'Endurance infinie', blinde: 'Peau blindée', saut: 'Super-saut',
  griffes: 'Griffes rétractables', ailes: 'Ailes', camelion: 'Camouflage', chance: 'Chance surnaturelle', malchance: 'Porte-malheur', precog: 'Précognition', retro: 'Rétrocognition', empathie: 'Empathie', hypnose: 'Hypnose',
  illusion: 'Illusions', sommeil: 'Endormissement', peur: 'Contrôle de la peur', amour: 'Charme irrésistible', memoire: 'Effacement de mémoire', mensonge: 'Détecteur de mensonges', langues: 'Toutes les langues', machines: 'Parler aux machines', techno: 'Contrôle de la technologie', hack: 'Piratage mental',
  soin: 'Soin des autres', absorb: 'Absorption de pouvoirs', copie: 'Copie de pouvoirs', annul: 'Annulation de pouvoirs', amplif: 'Amplification des pouvoirs', vieillir: 'Contrôle de l\'âge', immortel: 'Immortalité', resur: 'Résurrection', portails: 'Portails', dimension: 'Poche dimensionnelle',
  boucle: 'Boucle temporelle', ralenti: 'Ralentir le temps', arret: 'Arrêter le temps', voyage: 'Voyage dans le temps', astral: 'Projection astrale', fantome: 'Parler aux morts', zombie: 'Réveil des morts', sang: 'Contrôle du sang',
  chant: 'Chant envoûtant', danse: 'Danse hypnotique', cuisine: 'Cuisine magique', dessin: 'Dessins vivants', musique: 'Musique destructrice', odeur: 'Odeur paralysante', rire: 'Rire contagieux', pleurs: 'Larmes guérisseuses', sueur: 'Sueur explosive', ronflement: 'Ronflement sismique',
  insectes: 'Contrôle des insectes', oiseaux: 'Parler aux oiseaux', loup: 'Transformation en loup', dragon: 'Transformation en dragon', pierre: 'Transformation en pierre', caoutchouc: 'Corps en caoutchouc'
});
EV.r29_eveil.t = (o => (s, c) => R29_DISC[c.k] ? o(s, c) : `Un jour, sans prévenir, ça arrive. Ton pouvoir se réveille : ${R29_POW[c.k]}. Ta vie ne sera plus jamais la même.`)(EV.r29_eveil.t);
const r44Txt = v => v >= 55 ? 'Un pouvoir se réveillera à l\'adolescence, tiré au hasard parmi cent' : 'Pas de pouvoir : une vie ordinaire dans un monde de héros';
creatorNobleHtml = (orig => d => {
  let h = orig(d);
  if (d.uni === 'hero') {
    if (d.pot == null) d.pot = rnd(5, 95);
    h += `<div class="idcard"><div class="head"><span>Potentiel de pouvoir</span><span id="potV">${d.pot}/100</span></div><div class="gs"><input type="range" id="fPot" min="0" max="100" step="1" value="${d.pot}"></div><p class="fine" id="potT" style="margin-top:8px">${esc(r44Txt(d.pot))}</p></div>`;
  }
  return h;
})(creatorNobleHtml);
wireCreatorRoyal = (orig => (d, paint, keep) => { orig(d, paint, keep); const e = $('fPot'); if (e) e.oninput = () => { d.pot = +e.value; $('potV').textContent = `${d.pot}/100`; $('potT').textContent = r44Txt(d.pot); }; })(wireCreatorRoyal);
randomDraft = (orig => old => { const d = orig(old); if (d.uni === 'hero') d.pot = rnd(5, 95); return d; })(randomDraft);
newLife = (orig => (o = {}) => { const r = orig(o); if (S.uni === 'hero' && !o.parents && typeof draft !== 'undefined' && draft && draft.uni === 'hero' && draft.pot != null) S.p.flags.r37pow = draft.pot >= 55 ? 1 : 0; return r; })(newLife);
