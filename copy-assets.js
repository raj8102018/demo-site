const fs = require('fs').promises;
const path = require('path');

const staticSrcPath = path.join(__dirname, '.next/static');
const staticDestPath = path.join(__dirname, '.next/standalone/.next/static');

const publicSrcPath = path.join(__dirname, 'public');
const publicDestPath = path.join(__dirname, '.next/standalone/public');

async function copyAssets(src, dest) {
  try {
    // Check if source directory exists
    const srcExists = await fs.access(src).then(() => true).catch(() => false);
    if (!srcExists) {
      console.log(`Source directory ${src} does not exist, skipping...`);
      return;
    }

    await fs.mkdir(dest, { recursive: true });
    const items = await fs.readdir(src, { withFileTypes: true });

    console.log(`Copying ${items.length} items from ${src} to ${dest}`);

    for (const item of items) {
      const srcPath = path.join(src, item.name);
      const destPath = path.join(dest, item.name);

      if (item.isDirectory()) {
        await copyAssets(srcPath, destPath);
      } else {
        await fs.copyFile(srcPath, destPath);
        console.log(`Copied: ${item.name}`);
      }
    }
  } catch (error) {
    console.log(`Error copying ${src}: ${error.message}`);
  }
}

(async () => {
  try {
    console.log('Copying static assets for standalone build...');
    console.log('Checking if .next/standalone exists...');
    
    const standaloneExists = await fs.access('.next/standalone').then(() => true).catch(() => false);
    if (!standaloneExists) {
      console.error('Standalone directory does not exist. Make sure Next.js build completed successfully.');
      process.exit(1);
    }

    await copyAssets(staticSrcPath, staticDestPath);
    await copyAssets(publicSrcPath, publicDestPath);
    console.log('Assets copied successfully');
  } catch (err) {
    console.error('Failed to copy assets:', err);
    process.exit(1);
  }
})();
