const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const dbRaw = fs.readFileSync(dbPath, 'utf8');
const db = JSON.parse(dbRaw);

if (!db.badges) {
  db.badges = [
    {
      "id": "b1",
      "name": "Pendatang Baru",
      "description": "Selesaikan 1 kuis pertama",
      "emoji": "🌱",
      "unlocked": false,
      "conditionType": "QUIZ_COUNT",
      "conditionValue": 1
    },
    {
      "id": "b2",
      "name": "Si Rajin",
      "description": "Selesaikan 3 kuis",
      "emoji": "🔥",
      "unlocked": false,
      "conditionType": "QUIZ_COUNT",
      "conditionValue": 3
    },
    {
      "id": "b3",
      "name": "Master Matematika",
      "description": "Selesaikan 5 kuis",
      "emoji": "🔒",
      "unlocked": false,
      "conditionType": "QUIZ_COUNT",
      "conditionValue": 5
    },
    {
      "id": "b4",
      "name": "Ilmuwan Cilik",
      "description": "Selesaikan 10 kuis",
      "emoji": "🔒",
      "unlocked": false,
      "conditionType": "QUIZ_COUNT",
      "conditionValue": 10
    }
  ];
  
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
  console.log('Badges successfully injected into db.json');
} else {
  console.log('Badges already exist in db.json');
}
