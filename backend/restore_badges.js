const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
let db = {};
try {
  db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
} catch (e) {
  console.error("Could not read db.json");
}

db.badges = [
  {
    id: "badge_1",
    name: "Pendatang Baru",
    description: "Selesaikan 1 Kuis Pertama",
    emoji: "🌱",
    unlocked: true,
    conditionType: "QUIZ_COUNT",
    conditionValue: 1
  },
  {
    id: "badge_2",
    name: "Si Rajin",
    description: "Selesaikan 10 Kuis",
    emoji: "🔥",
    unlocked: true,
    conditionType: "QUIZ_COUNT",
    conditionValue: 10
  },
  {
    id: "badge_3",
    name: "Master Matematika",
    description: "Dapatkan Nilai 100 di Matematika",
    emoji: "🧮",
    unlocked: false,
    conditionType: "SCORE",
    conditionValue: 100
  },
  {
    id: "badge_4",
    name: "Ilmuwan Cilik",
    description: "Selesaikan 5 Kuis IPA",
    emoji: "🔬",
    unlocked: false,
    conditionType: "SUBJECT_COUNT",
    conditionValue: 5
  },
  {
    id: "badge_5",
    name: "Si Paling Global",
    description: "Dapatkan Nilai 100 di Bahasa Inggris",
    emoji: "🌍",
    unlocked: false,
    conditionType: "SCORE",
    conditionValue: 100
  }
];

db.scanPresets = [
  {
    id: "scan_1",
    title: "Lembar Soal Matematika SD",
    subject: "MATEMATIKA",
    gradeLevel: "SD",
    extractedQuestionCount: 3,
    imageUrl: "https://via.placeholder.com/300"
  },
  {
    id: "scan_2",
    title: "Buku LKS IPA Kelas 5",
    subject: "IPA",
    gradeLevel: "SD",
    extractedQuestionCount: 5,
    imageUrl: "https://via.placeholder.com/300"
  }
];

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log("Restored badges and scanPresets!");
