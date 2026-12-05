/* Génère les icônes de l'appli à partir des dessins de splash.js : node app/make_logo.js */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const src = fs.readFileSync(path.join(__dirname, '..', 'splash.js'), 'utf8');
const logoSVG = new Function('pick', src + '\nreturn logoSVG;')(a => a[0]);
const svg = logoSVG();
fs.writeFileSync(path.join(__dirname, 'logo.svg'), svg);
(async () => {
  const b = await chromium.launch();
  for (const s of [512, 192, 180]) {
    const pg = await b.newPage({ viewport: { width: s, height: s } });
    await pg.setContent(`<body style="margin:0">${svg.replace('width="512" height="512"', `width="${s}" height="${s}"`)}</body>`);
    await pg.screenshot({ path: path.join(__dirname, `icon-${s}.png`), clip: { x: 0, y: 0, width: s, height: s } });
  }
  await b.close();
})();
