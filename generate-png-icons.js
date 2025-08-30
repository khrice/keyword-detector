const fs = require('fs');
const { PNG } = require('pngjs');

function createPNGIcon(size, filename) {
  // Create a new PNG image
  const png = new PNG({
    width: size,
    height: size,
    filterType: -1
  });

  // Create gradient background and draw "K"
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (size * y + x) << 2;
      
      // Create gradient from blue to purple
      const r = Math.floor(102 + (x / size) * 118); // 102 to 220
      const g = Math.floor(126 + (y / size) * 74);  // 126 to 200
      const b = Math.floor(234 + (x / size) * 18);   // 234 to 252
      
      png.data[idx] = r;     // R
      png.data[idx + 1] = g; // G
      png.data[idx + 2] = b; // B
      png.data[idx + 3] = 255; // A
    }
  }

  // Draw a simple "K" in white
  const centerX = Math.floor(size / 2);
  const centerY = Math.floor(size / 2);
  const textSize = Math.floor(size / 3);
  const thickness = Math.max(1, Math.floor(size / 16));

  // Vertical line of K
  for (let y = centerY - textSize; y <= centerY + textSize; y++) {
    for (let t = 0; t < thickness; t++) {
      const x = centerX - thickness/2 + t;
      if (x >= 0 && x < size && y >= 0 && y < size) {
        const idx = (size * y + x) << 2;
        png.data[idx] = 255;     // R
        png.data[idx + 1] = 255; // G
        png.data[idx + 2] = 255; // B
        png.data[idx + 3] = 255; // A
      }
    }
  }

  // Diagonal lines of K
  for (let i = 0; i < textSize; i++) {
    // Upper diagonal
    const y1 = centerY - textSize + i;
    const x1 = centerX + i;
    
    for (let t = 0; t < thickness; t++) {
      const x = x1 + t;
      const y = y1 + t;
      if (x >= 0 && x < size && y >= 0 && y < size) {
        const idx = (size * y + x) << 2;
        png.data[idx] = 255;     // R
        png.data[idx + 1] = 255; // G
        png.data[idx + 2] = 255; // B
        png.data[idx + 3] = 255; // A
      }
    }

    // Lower diagonal
    const y2 = centerY + textSize - i;
    const x2 = centerX + i;
    
    for (let t = 0; t < thickness; t++) {
      const x = x2 + t;
      const y = y2 - t;
      if (x >= 0 && x < size && y >= 0 && y < size) {
        const idx = (size * y + x) << 2;
        png.data[idx] = 255;     // R
        png.data[idx + 1] = 255; // G
        png.data[idx + 2] = 255; // B
        png.data[idx + 3] = 255; // A
      }
    }
  }

  // Write the PNG file
  const stream = fs.createWriteStream(filename);
  png.pack().pipe(stream);
  
  return new Promise((resolve, reject) => {
    stream.on('finish', () => {
      console.log(`Created ${filename} (${size}x${size})`);
      resolve();
    });
    stream.on('error', reject);
  });
}

async function generateAllIcons() {
  console.log('Generating PNG icons for the extension...');
  
  try {
    await createPNGIcon(16, 'icon16.png');
    await createPNGIcon(48, 'icon48.png');
    await createPNGIcon(128, 'icon128.png');
    
    console.log('All PNG icons generated successfully!');
    console.log('');
    console.log('Generated files:');
    console.log('- icon16.png (16x16)');
    console.log('- icon48.png (48x48)');
    console.log('- icon128.png (128x128)');
    
  } catch (error) {
    console.error('Error generating icons:', error);
  }
}

generateAllIcons();
