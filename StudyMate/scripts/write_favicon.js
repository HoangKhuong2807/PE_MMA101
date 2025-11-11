const fs = require('fs');
const path = require('path');
const base64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==';
const buffer = Buffer.from(base64, 'base64');
const assets = ['favicon.png', 'icon.png', 'splash.png', 'adaptive-icon.png', 'notification-icon.png'];
assets.forEach(name => {
	const outPath = path.join(__dirname, '..', 'assets', name);
	fs.writeFileSync(outPath, buffer);
	console.log('Wrote', outPath);
});
