const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 5,6 PPKN just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'PPKN' && q.classLevel >= 5 && q.classLevel <= 6));
const questions = db.questionBank;

let idCounter = 6000;

function addQ(cLevel, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `ppkn_sd${cLevel}_${idCounter++}`,
    subject: 'PPKN',
    gradeLevel: 'SD',
    classLevel: cLevel,
    topic,
    questionText: qText,
    options,
    correctAnswerIndex: answerIdx,
    explanation: exp,
    hint
  });
}

// =================== KELAS 5 ===================
const k5b1 = "Bab 1: Pancasila dalam Kehidupanku";
for(let i=1; i<=10; i++) {
  addQ(5, k5b1, `Pancasila berfungsi sebagai ... bangsa Indonesia. (Latihan ${i})`, ['Buku cerita', 'Pandangan hidup', 'Senjata', 'Hiasan'], 1, 'Pancasila adalah dasar dan pedoman hidup.', 'Ideologi negara.');
}
const k5b2 = "Bab 2: Norma, Hak, dan Kewajiban Warga Negara";
for(let i=1; i<=10; i++) {
  addQ(5, k5b2, `Menjaga fasilitas umum adalah bentuk ... warga negara. (Latihan ${i})`, ['Hak', 'Kewajiban', 'Larangan', 'Tugas sekolah'], 1, 'Kewajiban harus dilaksanakan.', 'Harus kita lakukan.');
}
const k5b3 = "Bab 3: Menjaga Persatuan dan Kesatuan Bangsa";
for(let i=1; i<=10; i++) {
  addQ(5, k5b3, `Ancaman perpecahan bisa dihindari dengan sikap... (Latihan ${i})`, ['Toleransi', 'Egoisme', 'Iri hati', 'Menyendiri'], 0, 'Toleransi menghargai perbedaan.', 'Saling menghormati.');
}
const k5b4 = "Bab 4: Negaraku Tercinta Indonesia";
for(let i=1; i<=10; i++) {
  addQ(5, k5b4, `Mempelajari sejarah pahlawan dapat menumbuhkan rasa... (Latihan ${i})`, ['Nasionalisme', 'Malas', 'Sombong', 'Biasa saja'], 0, 'Nasionalisme adalah cinta tanah air.', 'Cinta negara.');
}

// =================== KELAS 6 ===================
const k6b1 = "Bab 1: Nilai-Nilai Pancasila dalam Kehidupan Global";
for(let i=1; i<=10; i++) {
  addQ(6, k6b1, `Menyaring budaya asing yang masuk ke Indonesia menggunakan pedoman... (Latihan ${i})`, ['Buku teks', 'Pancasila', 'Internet', 'Televisi'], 1, 'Pancasila adalah filter budaya asing.', 'Dasar negara kita.');
}
const k6b2 = "Bab 2: Hak, Kewajiban, dan Tanggung Jawab Warga";
for(let i=1; i<=10; i++) {
  addQ(6, k6b2, `Membuang limbah sembarangan melanggar hak orang lain untuk... (Latihan ${i})`, ['Mendapat uang', 'Hidup di lingkungan bersih', 'Bermain', 'Belajar'], 1, 'Lingkungan bersih adalah hak semua orang.', 'Pencemaran lingkungan.');
}
const k6b3 = "Bab 3: Keberagaman Budaya dan Peran di Dunia Global";
for(let i=1; i<=10; i++) {
  addQ(6, k6b3, `Batik diakui oleh dunia internasional sebagai warisan budaya dari... (Latihan ${i})`, ['Jepang', 'Malaysia', 'Indonesia', 'Thailand'], 2, 'Batik adalah kebanggaan Indonesia.', 'Negara kita sendiri.');
}
const k6b4 = "Bab 4: Kepemimpinan dan Gotong Royong";
for(let i=1; i<=10; i++) {
  addQ(6, k6b4, `Pemimpin yang baik selalu mengutamakan... (Latihan ${i})`, ['Kepentingan pribadi', 'Kepentingan golongan', 'Kepentingan bersama', 'Kepentingan keluarga'], 2, 'Pemimpin harus adil untuk semua.', 'Tidak egois.');
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 questions for PKN Kelas 5, 6!');
