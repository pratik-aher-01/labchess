const fs = require('node:fs');
const env = process.env;
const firebase = {};
for (const field of ['apiKey','authDomain','databaseURL','projectId','storageBucket','messagingSenderId','appId']) {
  const key = 'FIREBASE_' + field.replace(/([a-z])([A-Z])/g, '$1_$2').toUpperCase();
  firebase[field] = env[key] || env['VITE_' + key] || env['NEXT_PUBLIC_' + key];
}
if (firebase.apiKey && firebase.databaseURL && firebase.projectId) {
  fs.writeFileSync('config.js', 'export default ' + JSON.stringify({firebase}) + ';\n');
} else if (!fs.existsSync('config.js')) {
  console.warn('Multiplayer unavailable. Set FIREBASE_API_KEY, FIREBASE_DATABASE_URL and FIREBASE_PROJECT_ID.');
}
