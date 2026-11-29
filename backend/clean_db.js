const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

db.questionBank = db.questionBank.filter(q => q.classLevel < 2 || q.classLevel > 4);

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Cleaned up class 2, 3, 4 questions.');
