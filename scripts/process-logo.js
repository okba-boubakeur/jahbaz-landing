
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '../public');
const svgPath = path.join(publicDir, 'jahbaz-logo.svg');
const pngPath = path.join(publicDir, 'jahbaz-logo.png');

try {
    const svgContent = fs.readFileSync(svgPath, 'utf-8');

    // Look for base64 image data
    // Standard format: xlink:href="data:image/png;base64,..."
    // or href="data:image/png;base64,..."
    const match = svgContent.match(/href="data:image\/png;base64,([^"]+)"/);

    if (match && match[1]) {
        const base64Data = match[1];
        const buffer = Buffer.from(base64Data, 'base64');
        fs.writeFileSync(pngPath, buffer);
        console.log('Successfully extracted PNG from SVG to ' + pngPath);
    } else {
        console.error('No embedded PNG found in SVG');
    }
} catch (error) {
    console.error('Error processing logo:', error);
}
