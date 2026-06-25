const fs = require('fs');
const https = require('https');
const path = require('path');

const audioDir = path.join(__dirname, 'audio');
if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir);
}

const songs = [
  { name: 'song1.mp3', url: 'https://ccrma.stanford.edu/~jos/mp3/pno-cs.mp3' },
  { name: 'song2.mp3', url: 'https://ccrma.stanford.edu/~jos/mp3/gtr-jazz-spec.mp3' },
  { name: 'song3.mp3', url: 'https://ccrma.stanford.edu/~jos/mp3/flute-acoustic.mp3' },
  { name: 'song4.mp3', url: 'https://ccrma.stanford.edu/~jos/mp3/oboe-acoustic.mp3' }
];

console.log("Starting downloads...");

let completed = 0;
songs.forEach(song => {
  const dest = path.join(audioDir, song.name);
  const file = fs.createWriteStream(dest);
  
  https.get(song.url, response => {
    if (response.statusCode === 302 || response.statusCode === 301) {
      // Handle redirect if any
      https.get(response.headers.location, redirectResponse => {
        redirectResponse.pipe(file);
      });
    } else {
      response.pipe(file);
    }
    
    file.on('finish', () => {
      file.close();
      console.log(`Successfully downloaded: ${song.name}`);
      completed++;
      if (completed === songs.length) {
        console.log("All downloads complete!");
      }
    });
  }).on('error', err => {
    fs.unlink(dest, () => {});
    console.error(`Error downloading ${song.name}:`, err.message);
  });
});
