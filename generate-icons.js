const fs = require('fs');

// Simple PNG icon generator
// This creates basic PNG icons with a gradient background and "K" text

function createPNGIcon(size, filename) {
  // Create a simple PNG header and data
  // This is a minimal PNG with a gradient background and "K" text
  
  const width = size;
  const height = size;
  
  // Create a simple gradient background (blue to purple)
  const imageData = [];
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Create gradient from blue to purple
      const r = Math.floor(102 + (x / width) * 118); // 102 to 220
      const g = Math.floor(126 + (y / height) * 74);  // 126 to 200
      const b = Math.floor(234 + (x / width) * 18);   // 234 to 252
      
      imageData.push(r, g, b, 255); // RGBA
    }
  }
  
  // Add a simple "K" in the center
  const centerX = Math.floor(width / 2);
  const centerY = Math.floor(height / 2);
  const textSize = Math.floor(size / 4);
  
  // Draw a simple "K" shape
  for (let i = 0; i < textSize; i++) {
    // Vertical line
    const y = centerY - textSize/2 + i;
    if (y >= 0 && y < height) {
      const x = centerX - 2;
      if (x >= 0 && x < width) {
        const index = (y * width + x) * 4;
        imageData[index] = 255;     // R
        imageData[index + 1] = 255; // G
        imageData[index + 2] = 255; // B
        imageData[index + 3] = 255; // A
      }
    }
    
    // Diagonal lines
    const offset = Math.floor(i / 2);
    const y1 = centerY - textSize/2 + i;
    const y2 = centerY + textSize/2 - i;
    
    if (y1 >= 0 && y1 < height) {
      const x1 = centerX + offset;
      if (x1 >= 0 && x1 < width) {
        const index = (y1 * width + x1) * 4;
        imageData[index] = 255;     // R
        imageData[index + 1] = 255; // G
        imageData[index + 2] = 255; // B
        imageData[index + 3] = 255; // A
      }
    }
    
    if (y2 >= 0 && y2 < height) {
      const x2 = centerX + offset;
      if (x2 >= 0 && x2 < width) {
        const index = (y2 * width + x2) * 4;
        imageData[index] = 255;     // R
        imageData[index + 1] = 255; // G
        imageData[index + 2] = 255; // B
        imageData[index + 3] = 255; // A
      }
    }
  }
  
  // Create a simple PNG file
  // This is a very basic PNG implementation
  const pngData = Buffer.from(imageData);
  
  // For now, let's create a simple colored square as a placeholder
  // In a real implementation, you'd want to use a proper PNG library
  console.log(`Creating placeholder for ${filename} (${size}x${size})`);
  
  // Create a simple text file that can be converted to PNG later
  const svgContent = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${Math.floor(size/8)}" fill="url(#grad1)"/>
  <text x="${size/2}" y="${size*0.6}" font-family="Arial, sans-serif" font-size="${Math.floor(size/2)}" font-weight="bold" text-anchor="middle" fill="white">K</text>
</svg>`;
  
  fs.writeFileSync(filename.replace('.png', '.svg'), svgContent);
  console.log(`Created ${filename.replace('.png', '.svg')}`);
}

// Generate icons
console.log('Generating extension icons...');
createPNGIcon(16, 'icon16.png');
createPNGIcon(48, 'icon48.png');
createPNGIcon(128, 'icon128.png');
console.log('Icon generation complete!');
console.log('');
console.log('Note: SVG files were created. To convert to PNG:');
console.log('1. Open the SVG files in a browser');
console.log('2. Take a screenshot or use an online SVG to PNG converter');
console.log('3. Or install ImageMagick and run: convert icon16.svg icon16.png');
