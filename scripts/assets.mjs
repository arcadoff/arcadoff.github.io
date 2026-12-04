import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
const ROOT = 'C:/Code/My Games';
const games = {
  offpool: 'Off Pool', offbowling: 'Off Bowling', offcarrom: 'Off Carrom', robotsvsaliens: 'Robots vs Aliens',
  battlebash: 'brawl', ashbreak: 'ashbreak', motostuntclimber: 'Moto Stunt Climber', chessoff: 'Chessoff',
  blockoffparty: 'Block-off party', bubbloblaster: 'bubbloblaster',
};
const manifest = {};
for (const [slug, dir] of Object.entries(games)) {
  const out = `public/games/${slug}`;
  fs.mkdirSync(out, { recursive: true });
  const src = slug === 'chessoff' ? 'art-src/chessoff' : `${ROOT}/${dir}/promo/play-store`;
  const m = { shots: [] };
  const icon = fs.existsSync(`${src}/icon-512.png`) ? `${src}/icon-512.png` : `${ROOT}/${dir}/art-src/icon-1024.png`;
  await sharp(icon).resize(256, 256).webp({ quality: 88 }).toFile(`${out}/icon.webp`);
  if (slug === 'chessoff') {
    await sharp(`${src}/screenshot-2-title.png`).resize(1024, 576).extract({ left: 0, top: 0, width: 1024, height: 500 }).webp({ quality: 82 }).toFile(`${out}/feature.webp`);
    m.feature = true;
  } else if (fs.existsSync(`${src}/feature-graphic-1024x500.png`)) {
    await sharp(`${src}/feature-graphic-1024x500.png`).webp({ quality: 82 }).toFile(`${out}/feature.webp`);
    m.feature = true;
  }
  if (fs.existsSync(src)) {
    const files = fs.readdirSync(src).filter(f => /^screenshot-.*\.(png|jpg)$/.test(f)).sort();
    let i = 0;
    for (const f of files) {
      const img = sharp(`${src}/${f}`);
      const meta = await img.metadata();
      const big = Math.max(meta.width, meta.height);
      const k = Math.min(1, 1280 / big);
      const w = Math.round(meta.width * k), h = Math.round(meta.height * k);
      i++;
      await img.resize(w, h).webp({ quality: 78 }).toFile(`${out}/shot-${i}.webp`);
      m.shots.push({ file: `shot-${i}.webp`, w, h });
    }
  }
  manifest[slug] = m;
}
fs.writeFileSync('src/data/assets.json', JSON.stringify(manifest, null, 1));
// brand
await sharp(`${ROOT}/marketing/channel/avatar-800.png`).resize(512, 512).webp({ quality: 90 }).toFile('public/logo.webp');
await sharp(`${ROOT}/marketing/channel/avatar-800.png`).resize(512, 512).png().toFile('public/icon.png');
await sharp(`${ROOT}/marketing/channel/avatar-800.png`).resize(180, 180).png().toFile('public/apple-icon.png');
console.log(JSON.stringify(manifest));
