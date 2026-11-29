const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 2 PPKN
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'PPKN' && q.classLevel === 2));
const questions = db.questionBank;

let idCounter = 7000;

function addQ(cLevel, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `ppkn_sd${cLevel}_rev_${idCounter++}`,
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

// Bab 1: Pancasila Dasar Negaraku
const b1 = "Bab 1: Pancasila Dasar Negaraku";
addQ(2, b1, 'Lambang negara Indonesia adalah...', ['Burung Garuda', 'Burung Rajawali', 'Burung Merpati', 'Burung Hantu'], 0, 'Lambang negara kita adalah Garuda Pancasila.', 'Burung yang ada di perisai Pancasila.');
addQ(2, b1, 'Simbol sila pertama Pancasila adalah...', ['Rantai', 'Bintang', 'Pohon Beringin', 'Kepala Banteng'], 1, 'Ketuhanan Yang Maha Esa disimbolkan dengan Bintang bersudut lima.', 'Simbolnya bersinar di tengah perisai.');
addQ(2, b1, 'Padi dan kapas adalah simbol Pancasila sila ke...', ['Dua', 'Tiga', 'Empat', 'Lima'], 3, 'Padi dan kapas melambangkan keadilan sosial bagi seluruh rakyat Indonesia.', 'Sila terakhir.');
addQ(2, b1, 'Berdoa sebelum makan adalah contoh pengamalan Pancasila sila ke...', ['Satu', 'Dua', 'Tiga', 'Empat'], 0, 'Berdoa berhubungan dengan Ketuhanan Yang Maha Esa.', 'Berhubungan dengan Tuhan.');
addQ(2, b1, 'Sikap kemanusiaan yang adil dan beradab disimbolkan dengan...', ['Bintang', 'Rantai', 'Kepala Banteng', 'Pohon Beringin'], 1, 'Rantai emas melambangkan ikatan kemanusiaan yang kuat.', 'Sila kedua.');
addQ(2, b1, 'Pancasila terdiri dari ... sila.', ['3', '4', '5', '6'], 2, 'Panca berarti lima, sila berarti dasar.', 'Panca artinya lima.');
addQ(2, b1, 'Saat bermain bersama teman, kita harus bersikap...', ['Kasar', 'Rukun dan adil', 'Curang', 'Menang sendiri'], 1, 'Rukun dan adil sesuai dengan nilai-nilai Pancasila.', 'Sikap yang baik.');
addQ(2, b1, 'Pohon beringin melambangkan sila yang berbunyi...', ['Ketuhanan Yang Maha Esa', 'Kemanusiaan yang adil dan beradab', 'Persatuan Indonesia', 'Keadilan sosial'], 2, 'Pohon beringin melambangkan tempat berteduh dan persatuan.', 'Sila ke-3.');
addQ(2, b1, 'Membantu ibu membersihkan rumah merupakan pengamalan Pancasila di lingkungan...', ['Sekolah', 'Masyarakat', 'Rumah', 'Jalan raya'], 2, 'Ibu berada di rumah.', 'Tempat tinggal kita.');
addQ(2, b1, 'Simbol kepala banteng memiliki arti...', ['Musyawarah dan kerakyatan', 'Ketuhanan', 'Keadilan pangan', 'Persatuan suku'], 0, 'Banteng adalah hewan sosial yang suka berkumpul (musyawarah).', 'Sila ke-4.');

// Bab 2: Aturan di Sekitarku
const b2 = "Bab 2: Aturan di Sekitarku";
addQ(2, b2, 'Apa itu aturan?', ['Sesuatu yang boleh dilanggar', 'Ketentuan yang harus dipatuhi', 'Mainan anak-anak', 'Buku pelajaran'], 1, 'Aturan dibuat agar kehidupan menjadi tertib.', 'Hal yang harus ditaati.');
addQ(2, b2, 'Contoh aturan di rumah adalah...', ['Memakai seragam sekolah', 'Merapikan tempat tidur', 'Membayar jajan', 'Bermain bola di kelas'], 1, 'Merapikan tempat tidur adalah tugas anak di rumah.', 'Berhubungan dengan kamar.');
addQ(2, b2, 'Jika melanggar tata tertib sekolah, kita akan mendapat...', ['Hadiah', 'Pujian', 'Sanksi atau teguran', 'Uang jajan'], 2, 'Pelanggaran aturan pasti ada akibatnya.', 'Peringatan dari guru.');
addQ(2, b2, 'Datang terlambat ke sekolah berarti melanggar aturan di...', ['Rumah', 'Sekolah', 'Jalan', 'Pasar'], 1, 'Sekolah memiliki aturan jam masuk.', 'Tempat belajar.');
addQ(2, b2, 'Sebelum berangkat ke sekolah, kita sebaiknya...', ['Menangis', 'Berpamitan kepada orang tua', 'Langsung pergi saja', 'Sembunyi'], 1, 'Berpamitan adalah wujud sikap sopan dan mematuhi aturan rumah.', 'Mencium tangan orang tua.');
addQ(2, b2, 'Aturan dibuat agar hidup kita menjadi...', ['Kacau', 'Berantakan', 'Tertib dan teratur', 'Menakutkan'], 2, 'Keteraturan membawa kedamaian.', 'Disiplin.');
addQ(2, b2, 'Membuang sampah pada tempatnya adalah aturan yang berlaku di...', ['Rumah saja', 'Sekolah saja', 'Di mana saja', 'Kamar saja'], 2, 'Menjaga kebersihan adalah aturan umum di semua tempat.', 'Semua tempat.');
addQ(2, b2, 'Jika meminjam barang teman, aturan yang benar adalah...', ['Tidak dikembalikan', 'Dikembalikan setelah rusak', 'Dikembalikan dan bilang terima kasih', 'Dibuang'], 2, 'Meminjam berarti harus mengembalikan dengan baik.', 'Sopan santun meminjam.');
addQ(2, b2, 'Saat guru sedang menjelaskan pelajaran di kelas, kita harus...', ['Ribut sendiri', 'Mendengarkan dengan tenang', 'Bermain', 'Tidur'], 1, 'Menghargai guru adalah aturan kelas yang penting.', 'Fokus belajar.');
addQ(2, b2, 'Bermain sepeda di jalan raya yang ramai sangat...', ['Dianjurkan', 'Berbahaya dan melanggar aturan keselamatan', 'Bagus', 'Aman'], 1, 'Anak-anak sebaiknya bermain di halaman atau taman.', 'Bisa kecelakaan.');

// Bab 3: Negaraku Indonesia
const b3 = "Bab 3: Negaraku Indonesia";
addQ(2, b3, 'Lagu kebangsaan negara Indonesia adalah...', ['Bagimu Negeri', 'Indonesia Raya', 'Halo-Halo Bandung', 'Garuda Pancasila'], 1, 'Indonesia Raya diciptakan oleh W.R. Supratman.', 'Dinyanyikan saat upacara bendera.');
addQ(2, b3, 'Warna merah pada bendera kita memiliki arti...', ['Suci', 'Berani', 'Makmur', 'Damai'], 1, 'Merah berarti berani, putih berarti suci.', 'Simbol keberanian pahlawan.');
addQ(2, b3, 'Warna putih pada bendera kita memiliki arti...', ['Berani', 'Kuat', 'Suci / Bersih', 'Kaya'], 2, 'Putih melambangkan niat yang suci dan tulus.', 'Warna kapas.');
addQ(2, b3, 'Siapa yang menjahit bendera pusaka Merah Putih pertama kali?', ['R.A. Kartini', 'Cut Nyak Dien', 'Ibu Fatmawati', 'Pangeran Diponegoro'], 2, 'Ibu Fatmawati adalah istri Soekarno yang menjahit bendera.', 'Istri proklamator kita.');
addQ(2, b3, 'Sikap cinta tanah air dapat ditunjukkan dengan cara...', ['Malas belajar', 'Mencintai produk luar negeri', 'Mengikuti upacara bendera dengan khidmat', 'Mencoret-coret dinding'], 2, 'Menghormati simbol negara adalah wujud cinta tanah air.', 'Upacara hari Senin.');
addQ(2, b3, 'Bangsa Indonesia memperingati hari kemerdekaan setiap tanggal...', ['17 Agustus', '21 April', '10 November', '1 Juni'], 0, '17 Agustus 1945 adalah hari kemerdekaan RI.', 'Ada lomba panjat pinang.');
addQ(2, b3, 'Bahasa pemersatu bangsa kita adalah bahasa...', ['Inggris', 'Jawa', 'Sunda', 'Indonesia'], 3, 'Bahasa Indonesia menyatukan berbagai suku yang ada.', 'Sumpah Pemuda.');
addQ(2, b3, 'Mencintai tanah air berarti kita ... menjadi anak Indonesia.', ['Malu', 'Sedih', 'Bangga', 'Kecewa'], 2, 'Kita harus bangga dengan kekayaan dan keragaman negara kita.', 'Perasaan senang dan terhormat.');
addQ(2, b3, 'Ibu kota negara Republik Indonesia saat ini adalah...', ['Bandung', 'Surabaya', 'Jakarta', 'Semarang'], 2, 'Jakarta adalah pusat pemerintahan negara.', 'Terdapat Monas.');
addQ(2, b3, 'Bhinneka Tunggal Ika tertera pada pita yang dicengkeram oleh...', ['Burung Elang', 'Burung Garuda', 'Burung Merpati', 'Burung Cenderawasih'], 1, 'Burung Garuda Pancasila mencengkeram semboyan negara.', 'Lambang negara kita.');

// Bab 4: Hidup Rukun dalam Keberagaman
const b4 = "Bab 4: Hidup Rukun dalam Keberagaman";
addQ(2, b4, 'Meskipun berbeda suku dan agama, kita harus tetap...', ['Rukun', 'Bermusuhan', 'Bertengkar', 'Berpisah'], 0, 'Kerukunan menciptakan kedamaian.', 'Hidup damai bersama.');
addQ(2, b4, 'Jika teman yang berbeda agama sedang beribadah, kita sebaiknya...', ['Mengganggunya', 'Menjauhinya', 'Tidak membuat kegaduhan', 'Menyorakinya'], 2, 'Menghargai waktu ibadah orang lain adalah toleransi.', 'Toleransi.');
addQ(2, b4, 'Keberagaman artinya...', ['Sama semua', 'Hanya ada satu', 'Bermacam-macam / berbeda-beda', 'Seragam'], 2, 'Bangsa Indonesia memiliki suku, budaya, dan agama yang beragam.', 'Banyak macamnya.');
addQ(2, b4, 'Andi suka bermain bola, Budi suka membaca. Mereka memiliki keberagaman...', ['Agama', 'Kegemaran / Hobi', 'Suku', 'Umur'], 1, 'Perbedaan kesukaan atau hobi sangat wajar.', 'Hal yang disukai.');
addQ(2, b4, 'Manfaat hidup rukun di sekolah adalah...', ['Punya banyak musuh', 'Suasana belajar tidak nyaman', 'Mempunyai banyak teman', 'Dijauhi guru'], 2, 'Hidup rukun membuat kita disayangi banyak orang.', 'Hubungan baik.');
addQ(2, b4, 'Jika melihat teman terjatuh saat bermain, sikap kita adalah...', ['Menertawakan', 'Meninggalkannya', 'Segera menolongnya', 'Pura-pura tidak lihat'], 2, 'Tolong menolong adalah cermin persatuan.', 'Bantulah dia.');
addQ(2, b4, 'Kerja bakti membersihkan kelas secara bersama-sama mencerminkan sikap...', ['Gotong royong', 'Egois', 'Malas', 'Mandiri'], 0, 'Bekerja bersama-sama disebut gotong royong.', 'Pekerjaan menjadi ringan.');
addQ(2, b4, 'Apabila terjadi perselisihan dengan teman, sebaiknya segera...', ['Memukul', 'Saling memaafkan', 'Melapor ke polisi', 'Memusuhinya selamanya'], 1, 'Memaafkan menyelesaikan masalah dengan damai.', 'Minta maaf.');
addQ(2, b4, 'Semboyan bangsa Indonesia dalam menghadapi perbedaan adalah...', ['Bersatu kita runtuh', 'Bhinneka Tunggal Ika', 'Maju tak gentar', 'Pancasila'], 1, 'Bhinneka Tunggal Ika berarti berbeda-beda tapi tetap satu.', 'Terdapat pada Garuda.');
addQ(2, b4, 'Berteman hanya dengan yang satu suku saja adalah perbuatan yang...', ['Sangat baik', 'Benar', 'Tidak baik', 'Dianjurkan'], 2, 'Kita harus berteman dengan siapa saja tanpa membedakan suku.', 'Bisa memecah belah.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 40 unique questions for PKN Kelas 2!');
