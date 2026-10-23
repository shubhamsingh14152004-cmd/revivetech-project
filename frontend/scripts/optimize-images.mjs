import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function optimize() {
  console.log('--- Optimizing Images ---');
  
  // 1. revora-icon-transparent.png (currently 89KB at 1024x593, displayed at 32-36px)
  const iconPath = 'public/images/revora-icon-transparent.png';
  if (fs.existsSync(iconPath)) {
    const origSize = fs.statSync(iconPath).size;
    // Backup original if not already backed up
    if (!fs.existsSync(iconPath + '.orig')) {
      fs.copyFileSync(iconPath, iconPath + '.orig');
    }
    // Resize to 192px width (sufficient for 3x retina at 32px-55px)
    const iconBuf = await sharp(iconPath + '.orig')
      .resize(192)
      .png({ quality: 90, compressionLevel: 9 })
      .toBuffer();
    fs.writeFileSync(iconPath, iconBuf);
    console.log(`Optimized ${iconPath}: ${origSize} -> ${iconBuf.length} bytes`);

    // Also generate webp
    const iconWebp = await sharp(iconPath + '.orig')
      .resize(192)
      .webp({ quality: 85 })
      .toBuffer();
    fs.writeFileSync('public/images/revora-icon-transparent.webp', iconWebp);
    console.log(`Generated revora-icon-transparent.webp: ${iconWebp.length} bytes`);
  }

  // 2. revora-logo-horizontal.png (currently 19.8KB at 404x100)
  const logoPath = 'public/images/revora-logo-horizontal.png';
  if (fs.existsSync(logoPath)) {
    const origSize = fs.statSync(logoPath).size;
    if (!fs.existsSync(logoPath + '.orig')) {
      fs.copyFileSync(logoPath, logoPath + '.orig');
    }
    const logoBuf = await sharp(logoPath + '.orig')
      .png({ compressionLevel: 9 })
      .toBuffer();
    fs.writeFileSync(logoPath, logoBuf);
    console.log(`Optimized ${logoPath}: ${origSize} -> ${logoBuf.length} bytes`);

    const logoWebp = await sharp(logoPath + '.orig')
      .webp({ quality: 85 })
      .toBuffer();
    fs.writeFileSync('public/images/revora-logo-horizontal.webp', logoWebp);
    console.log(`Generated revora-logo-horizontal.webp: ${logoWebp.length} bytes`);
  }

  // 3. hero-phone.jpg (in src/assets, 42KB at 1024x1280)
  const heroPath = 'src/assets/hero-phone.jpg';
  if (fs.existsSync(heroPath)) {
    const origSize = fs.statSync(heroPath).size;
    if (!fs.existsSync(heroPath + '.orig')) {
      fs.copyFileSync(heroPath, heroPath + '.orig');
    }
    const heroBuf = await sharp(heroPath + '.orig')
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
    fs.writeFileSync(heroPath, heroBuf);
    console.log(`Optimized ${heroPath}: ${origSize} -> ${heroBuf.length} bytes`);

    const heroWebp = await sharp(heroPath + '.orig')
      .webp({ quality: 80 })
      .toBuffer();
    fs.writeFileSync('src/assets/hero-phone.webp', heroWebp);
    console.log(`Generated hero-phone.webp: ${heroWebp.length} bytes`);
  }

  console.log('--- Image Optimization Complete ---');
}

optimize().catch(err => {
  console.error('Optimization error:', err);
  process.exit(1);
});
