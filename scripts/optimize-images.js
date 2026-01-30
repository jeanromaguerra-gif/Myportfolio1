/*
  Image optimizer script - produces resized JPGs and a WebP variant for each
  image found matching project-<n>.(jpg|jpeg|png) in src/assets.

  Usage: npm run images:build
*/

const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const srcDir = path.join(__dirname, '..', 'src', 'assets')
const sizes = [400, 800]

async function processFile(file) {
  const name = path.basename(file, path.extname(file))
  const ext = path.extname(file).toLowerCase()

  if (!/project-\d+/.test(name)) return

  const input = path.join(srcDir, file)
  for (const w of sizes) {
    const outJpg = path.join(srcDir, `${name}-${w}.jpg`)
    await sharp(input).resize({ width: w }).jpeg({ quality: 82 }).toFile(outJpg)
    console.log('Wrote', outJpg)
  }

  // WebP for the mid-size (800)
  const outWebp = path.join(srcDir, `${name}-800.webp`)
  await sharp(input).resize({ width: 800 }).webp({ quality: 80 }).toFile(outWebp)
  console.log('Wrote', outWebp)
}

async function run() {
  const files = fs.readdirSync(srcDir)
  const images = files.filter((f) => /project-\d+\.(jpg|jpeg|png)$/i.test(f))
  if (images.length === 0) {
    console.warn('No project images found in src/assets. Add project-1.jpg, project-2.jpg, project-3.jpg and run this script.')
    return
  }
  for (const f of images) {
    try {
      await processFile(f)
    } catch (err) {
      console.error('Error processing', f, err.message)
    }
  }
}

run()
