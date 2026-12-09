const https = require('https');
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'images', 'textures');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// 15 curated real texture images from reliable architectural & interior sources
const textureList = [
  {
    id: 'sand-texture',
    url: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'sponge-texture',
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'combing-texture',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'canvas-texture',
    url: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'ragging-texture',
    url: 'https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'dune-drizzle-texture',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'colorwash-texture',
    url: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'stucco-texture',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'brick-effect-texture',
    url: 'https://images.unsplash.com/photo-1520697830682-bbb6e85e2b0b?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'infinitex-texture',
    url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'antico-texture',
    url: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'metallic-texture',
    url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'marble-effect-texture',
    url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'geometric-3d-texture',
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'venetian-plaster',
    url: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=900&auto=format&fit=crop&q=80',
  },
];

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadFile(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      const stream = fs.createWriteStream(destPath);
      res.pipe(stream);
      stream.on('finish', () => {
        stream.close();
        resolve(true);
      });
      stream.on('error', reject);
    }).on('error', reject);
  });
}

async function run() {
  console.log('Downloading 15 texture images...');
  for (const item of textureList) {
    const dest = path.join(targetDir, `${item.id}.jpg`);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 10000) {
      console.log(`Already exists: ${item.id}.jpg`);
      continue;
    }
    try {
      await downloadFile(item.url, dest);
      const size = fs.statSync(dest).size;
      console.log(`Saved: ${item.id}.jpg (${size} bytes)`);
    } catch (err) {
      console.error(`Failed ${item.id}:`, err.message);
    }
  }
  console.log('Done.');
}

run();
