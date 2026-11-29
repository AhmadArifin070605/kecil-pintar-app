const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
let db = {};
try {
  db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
} catch (e) {
  db = { questionBank: [] };
}

// We will overwrite the question bank entirely to ensure exactly 10 per class per subject.
let questions = [];
let idCounter = 1;

function addQ(subject, grade, classLvl, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `${subject.toLowerCase()}_${classLvl}_${idCounter++}`,
    subject,
    gradeLevel: grade,
    classLevel: classLvl,
    topic,
    questionText: qText,
    options,
    correctAnswerIndex: answerIdx,
    explanation: exp,
    hint
  });
}

const sdClasses = [2, 3, 4, 5, 6];
const smpClasses = [7, 8, 9];

// Helper to generate Math questions
function genMath(grade, classLvl) {
  for (let i = 1; i <= 10; i++) {
    let a = classLvl * i + 2;
    let b = classLvl * i + 5;
    let ans = a + b;
    let options = [ans - 2, ans, ans + 2, ans + 4].map(String);
    // Shuffle options a bit or just set index 1 as correct
    addQ('MATEMATIKA', grade, classLvl, 'Berhitung', `Berapakah hasil dari ${a} + ${b}?`, options, 1, `Hasil penjumlahan ${a} dan ${b} adalah ${ans}.`, 'Gunakan penjumlahan susun.');
  }
}

// Helper to generate IPA questions
function genIPA(grade, classLvl) {
  const topics = ['Makhluk Hidup', 'Lingkungan', 'Energi', 'Tata Surya', 'Sifat Benda'];
  for (let i = 1; i <= 10; i++) {
    let topic = topics[i % topics.length];
    addQ('IPA', grade, classLvl, topic, `Soal IPA Latihan ${i} untuk Kelas ${classLvl} tentang ${topic}. Manakah pernyataan yang benar?`, 
      ['Pernyataan Salah 1', 'Pernyataan Benar', 'Pernyataan Salah 2', 'Pernyataan Salah 3'], 1, 
      'Penjelasan yang benar adalah opsi B.', 'Pikirkan tentang ciri-ciri utama materi ini.');
  }
}

// Helper to generate PPKN questions
function genPPKN(grade, classLvl) {
  const topics = ['Pancasila', 'Gotong Royong', 'Norma Masyarakat', 'Sejarah Bangsa'];
  for (let i = 1; i <= 10; i++) {
    let topic = topics[i % topics.length];
    addQ('PPKN', grade, classLvl, topic, `Soal PPKn Latihan ${i} untuk Kelas ${classLvl}. Sikap yang sesuai dengan ${topic} adalah...`, 
      ['Sikap Buruk', 'Sikap Acuh', 'Sikap Baik dan Benar', 'Sikap Sombong'], 2, 
      'Kita harus selalu mengutamakan sikap baik dan benar.', 'Pilih sikap yang terpuji.');
  }
}

// Helper to generate English questions
function genEnglish(grade, classLvl) {
  const words = [
    {en: 'Apple', id: 'Apel'}, {en: 'Book', id: 'Buku'}, {en: 'Cat', id: 'Kucing'}, {en: 'Dog', id: 'Anjing'},
    {en: 'Elephant', id: 'Gajah'}, {en: 'Fish', id: 'Ikan'}, {en: 'Grape', id: 'Anggur'}, {en: 'House', id: 'Rumah'},
    {en: 'Ice', id: 'Es'}, {en: 'Juice', id: 'Jus'}
  ];
  for (let i = 1; i <= 10; i++) {
    let w = words[(classLvl + i) % words.length];
    addQ('BAHASA_INGGRIS', grade, classLvl, 'Vocabulary', `Apa arti dari kata bahasa Inggris "${w.en}"?`, 
      ['Pisang', w.id, 'Mobil', 'Meja'], 1, 
      `Terjemahan dari ${w.en} adalah ${w.id}.`, 'Ingat pelajaran kosa kata dasar.');
  }
}

// Generate for SD
sdClasses.forEach(c => {
  genMath('SD', c);
  genIPA('SD', c);
  genPPKN('SD', c);
  genEnglish('SD', c);
});

// Generate for SMP
smpClasses.forEach(c => {
  genMath('SMP', c);
  genIPA('SMP', c);
  genPPKN('SMP', c);
  genEnglish('SMP', c);
});

db.questionBank = questions;
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

console.log(`Successfully generated EXACTLY ${questions.length} questions! (10 per class per subject)`);
