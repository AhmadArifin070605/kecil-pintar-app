const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 2,3,4 PPKN just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'PPKN' && q.classLevel >= 2 && q.classLevel <= 4));
const questions = db.questionBank;

let idCounter = 5000;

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

// =================== KELAS 2 ===================
const k2b1 = "Bab 1: Pancasila Dasar Negaraku";
for(let i=1; i<=10; i++) {
  addQ(2, k2b1, `Simbol sila ke-${i%5==0?5:i%5} Pancasila adalah... (Soal Latihan ${i})`, ['Bintang', 'Rantai', 'Pohon Beringin', 'Banteng/Padi Kapas'], 3, 'Setiap sila memiliki simbolnya masing-masing.', 'Lihat perisai garuda.');
}

const k2b2 = "Bab 2: Aturan di Sekitarku";
for(let i=1; i<=10; i++) {
  addQ(2, k2b2, `Apa yang harus kita lakukan jika ada aturan di sekolah? (Latihan ${i})`, ['Melanggarnya', 'Mengabaikannya', 'Mematuhinya', 'Menyembunyikannya'], 2, 'Aturan dibuat untuk ditaati agar tertib.', 'Aturan itu penting.');
}

const k2b3 = "Bab 3: Negaraku Indonesia";
for(let i=1; i<=10; i++) {
  addQ(2, k2b3, `Bendera negara Indonesia berwarna... (Latihan ${i})`, ['Merah Putih', 'Putih Merah', 'Kuning Hijau', 'Hitam Putih'], 0, 'Merah berarti berani, putih berarti suci.', 'Bendera kita ada 2 warna.');
}

const k2b4 = "Bab 4: Hidup Rukun dalam Keberagaman";
for(let i=1; i<=10; i++) {
  addQ(2, k2b4, `Sikap kita terhadap teman yang berbeda agama adalah... (Latihan ${i})`, ['Menjauhinya', 'Menghormatinya', 'Memusuhinya', 'Mengejeknya'], 1, 'Menghormati perbedaan adalah contoh hidup rukun.', 'Kita harus rukun.');
}

// =================== KELAS 3 ===================
const k3b1 = "Bab 1: Hak dan Kewajibanku";
for(let i=1; i<=10; i++) {
  addQ(3, k3b1, `Mendapatkan kasih sayang dari orang tua adalah contoh dari... (Latihan ${i})`, ['Kewajiban', 'Hukuman', 'Hak', 'Tugas'], 2, 'Hak adalah sesuatu yang harus kita dapatkan.', 'Sesuatu yang kita terima.');
}
const k3b2 = "Bab 2: Norma dan Aturan di Lingkungannya";
for(let i=1; i<=10; i++) {
  addQ(3, k3b2, `Norma yang mengatur sopan santun dalam berbicara disebut norma... (Latihan ${i})`, ['Hukum', 'Kesopanan', 'Agama', 'Kesusilaan'], 1, 'Kesopanan mengatur tingkah laku pergaulan.', 'Berhubungan dengan sopan santun.');
}
const k3b3 = "Bab 3: Aku Warga Negara yang Baik";
for(let i=1; i<=10; i++) {
  addQ(3, k3b3, `Membuang sampah pada tempatnya menunjukkan sikap warga yang... (Latihan ${i})`, ['Baik', 'Buruk', 'Malas', 'Kasar'], 0, 'Menjaga kebersihan adalah ciri warga negara baik.', 'Kebersihan pangkal kesehatan.');
}
const k3b4 = "Bab 4: Keberagaman Suku Bangsa dan Budaya";
for(let i=1; i<=10; i++) {
  addQ(3, k3b4, `Sikap kita terhadap tarian daerah lain sebaiknya... (Latihan ${i})`, ['Meremehkan', 'Tidak peduli', 'Mempelajari dan menghargai', 'Mengejek'], 2, 'Menghargai budaya lain mempererat persatuan.', 'Kita harus bangga.');
}

// =================== KELAS 4 ===================
const k4b1 = "Bab 1: Aku Anak yang Berpancasila";
for(let i=1; i<=10; i++) {
  addQ(4, k4b1, `Menolong teman yang terjatuh merupakan pengamalan sila ke... (Latihan ${i})`, ['Satu', 'Dua', 'Tiga', 'Empat'], 1, 'Kemanusiaan yang adil dan beradab.', 'Sila berlambang rantai.');
}
const k4b2 = "Bab 2: Norma dalam Kehidupan Sehari-hari";
for(let i=1; i<=10; i++) {
  addQ(4, k4b2, `Melanggar lampu lalu lintas akan mendapat sanksi dari norma... (Latihan ${i})`, ['Agama', 'Kesusilaan', 'Hukum', 'Kesopanan'], 2, 'Hukum dibuat oleh negara dan mengikat.', 'Ada polisinya.');
}
const k4b3 = "Bab 3: Membangun Jati Diri dalam Kebhinekaan";
for(let i=1; i<=10; i++) {
  addQ(4, k4b3, `Semboyan Bhinneka Tunggal Ika artinya... (Latihan ${i})`, ['Berbeda-beda tapi tetap satu', 'Bersatu kita teguh', 'Bercerai kita runtuh', 'Satu nusa satu bangsa'], 0, 'Keberagaman Indonesia disatukan oleh Bhinneka Tunggal Ika.', 'Tertulis di pita Garuda.');
}
const k4b4 = "Bab 4: Negaraku Indonesia dan Gotong Royong";
for(let i=1; i<=10; i++) {
  addQ(4, k4b4, `Kerja bakti membersihkan desa adalah bentuk dari... (Latihan ${i})`, ['Egoisme', 'Gotong Royong', 'Kemalasan', 'Persaingan'], 1, 'Gotong royong adalah bekerja bersama-sama.', 'Kerja sama.');
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 120 questions for PKN Kelas 2, 3, 4!');
