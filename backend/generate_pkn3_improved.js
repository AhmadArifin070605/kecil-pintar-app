const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 3 PPKN
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'PPKN' && q.classLevel === 3));
const questions = db.questionBank;

let idCounter = 8000;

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

// Bab 1: Hak dan Kewajibanku
const b1 = "Bab 1: Hak dan Kewajibanku";
addQ(3, b1, 'Hak seorang anak di rumah adalah...', ['Membantu orang tua', 'Mendapatkan kasih sayang dan perlindungan', 'Mengerjakan PR', 'Membersihkan kamar'], 1, 'Kasih sayang adalah hak (sesuatu yang diterima).', 'Hal yang patut kamu dapatkan.');
addQ(3, b1, 'Kewajiban utama seorang siswa di sekolah adalah...', ['Bermain saat pelajaran', 'Membeli makanan di kantin', 'Belajar dengan sungguh-sungguh', 'Tidur di kelas'], 2, 'Tugas utama siswa di sekolah adalah belajar.', 'Tujuan kamu ke sekolah.');
addQ(3, b1, 'Antara hak dan kewajiban harus dilaksanakan secara...', ['Kewajiban saja', 'Hak saja', 'Seimbang', 'Sembarangan'], 2, 'Keseimbangan hak dan kewajiban sangat penting agar hidup teratur.', 'Sama rata / Adil.');
addQ(3, b1, 'Sesuatu yang harus kita lakukan dengan penuh tanggung jawab disebut...', ['Hak', 'Kewajiban', 'Hadiah', 'Sumbangan'], 1, 'Kewajiban adalah tugas yang harus ditunaikan.', 'Kebalikan dari hak.');
addQ(3, b1, 'Contoh hak anak di sekolah adalah...', ['Mendapat fasilitas belajar yang baik', 'Mengerjakan ulangan', 'Datang tepat waktu', 'Menghormati guru'], 0, 'Mendapat fasilitas adalah hak, sisanya adalah kewajiban.', 'Hal yang kamu terima dari sekolah.');
addQ(3, b1, 'Setelah melaksanakan kewajiban, kita boleh menuntut...', ['Uang', 'Hak', 'Pujian', 'Hadiah'], 1, 'Hak akan diberikan setelah kewajiban selesai dikerjakan.', 'Sesuatu yang kamu dapatkan.');
addQ(3, b1, 'Mendapat nilai dari guru setelah mengerjakan ulangan adalah contoh...', ['Kewajiban murid', 'Kewajiban sekolah', 'Hak murid', 'Tugas guru'], 2, 'Siswa berhak mendapat nilai setelah belajar/ujian.', 'Sesuatu yang diterima siswa.');
addQ(3, b1, 'Membantu ibu menyapu lantai rumah merupakan contoh...', ['Hak anak', 'Kewajiban anak di rumah', 'Hak orang tua', 'Tugas sekolah'], 1, 'Membantu orang tua adalah kewajiban di rumah.', 'Tugas anak di rumah.');
addQ(3, b1, 'Jika kewajiban tidak dilaksanakan, maka akan terjadi...', ['Kerukunan', 'Kekacauan atau masalah', 'Kedamaian', 'Ketenangan'], 1, 'Mengabaikan kewajiban bisa merugikan diri sendiri dan orang lain.', 'Hal yang tidak baik.');
addQ(3, b1, 'Mendapatkan waktu bermain setelah belajar merupakan...', ['Kewajiban', 'Hak anak', 'Beban', 'Tanggung jawab'], 1, 'Anak berhak mendapat waktu bermain dan istirahat.', 'Waktu bebas untuk anak.');

// Bab 2: Norma dan Aturan di Lingkungannya
const b2 = "Bab 2: Norma dan Aturan di Lingkungannya";
addQ(3, b2, 'Aturan tidak tertulis yang ada di masyarakat disebut...', ['Hukum', 'Undang-undang', 'Norma', 'Tata tertib'], 2, 'Norma adalah pedoman perilaku tidak tertulis dalam masyarakat.', 'Berhubungan dengan kebiasaan.');
addQ(3, b2, 'Mengucapkan permisi saat lewat di depan orang tua adalah contoh norma...', ['Hukum', 'Agama', 'Kesopanan', 'Kesusilaan'], 2, 'Tata krama atau sopan santun adalah bagian dari norma kesopanan.', 'Sopan santun.');
addQ(3, b2, 'Jika melanggar norma agama, seseorang akan mendapatkan...', ['Pujian', 'Dosa dari Tuhan', 'Penjara', 'Uang'], 1, 'Pelanggaran norma agama berakibat dosa menurut ajaran agama masing-masing.', 'Hukuman dari Tuhan.');
addQ(3, b2, 'Untuk mengambil keputusan bersama di kelas, kita sebaiknya melakukan...', ['Pemungutan paksa', 'Musyawarah', 'Pertengkaran', 'Undian'], 1, 'Musyawarah untuk mufakat adalah cara terbaik menyelesaikan masalah bersama.', 'Berdiskusi bersama.');
addQ(3, b2, 'Jika dalam musyawarah keputusan sudah disepakati, sikap kita sebaiknya...', ['Menolak jika tidak suka', 'Menerima dan melaksanakan dengan ikhlas', 'Meninggalkan ruangan', 'Marah-marah'], 1, 'Keputusan bersama harus dihormati oleh semua peserta.', 'Menerima dengan lapang dada.');
addQ(3, b2, 'Norma yang bersumber dari hati nurani manusia disebut norma...', ['Kesopanan', 'Kesusilaan', 'Hukum', 'Agama'], 1, 'Kesusilaan berhubungan dengan bisikan hati (contoh: jujur).', 'Hati nurani.');
addQ(3, b2, 'Mencuri barang teman merupakan pelanggaran terhadap norma...', ['Kesusilaan dan Hukum', 'Kesopanan', 'Kebiasaan', 'Sekolah'], 0, 'Mencuri melanggar hukum negara dan hati nurani.', 'Melanggar aturan polisi dan dosa.');
addQ(3, b2, 'Sanksi bagi pelanggar norma kesopanan biasanya berupa...', ['Dipenjara', 'Dikucilkan / dicemooh masyarakat', 'Denda ratusan juta', 'Dihukum mati'], 1, 'Masyarakat akan mengkritik atau menjauhi pelanggar kesopanan.', 'Teguran dari orang lain.');
addQ(3, b2, 'Tujuan adanya norma di masyarakat adalah...', ['Membuat orang takut', 'Menciptakan kerukunan dan ketertiban', 'Menghukum orang miskin', 'Membuat warga repot'], 1, 'Norma membuat kehidupan masyarakat menjadi damai.', 'Kedamaian.');
addQ(3, b2, 'Pemilihan ketua kelas merupakan contoh pelaksanaan musyawarah di lingkungan...', ['Rumah', 'Masyarakat', 'Sekolah', 'Negara'], 2, 'Kelas ada di sekolah.', 'Tempat belajar.');

// Bab 3: Aku Warga Negara yang Baik
const b3 = "Bab 3: Aku Warga Negara yang Baik";
addQ(3, b3, 'Menjaga kebersihan selokan di depan rumah adalah tanggung jawab...', ['Ketua RT', 'Tukang sapu', 'Seluruh warga', 'Anak-anak saja'], 2, 'Kebersihan lingkungan adalah tanggung jawab semua warga.', 'Semua orang.');
addQ(3, b3, 'Kerja bakti membersihkan desa dilakukan dengan cara...', ['Sendiri-sendiri', 'Gotong royong', 'Saling menyuruh', 'Membayar orang'], 1, 'Gotong royong membuat pekerjaan berat menjadi ringan.', 'Bekerja bersama-sama.');
addQ(3, b3, 'Sikap warga negara yang baik saat membuang sampah adalah...', ['Di sungai', 'Di jalanan', 'Di tempat sampah', 'Dibakar di pekarangan'], 2, 'Membuang sampah pada tempatnya mencegah banjir.', 'Tong khusus.');
addQ(3, b3, 'Manfaat dari kegiatan gotong royong di lingkungan adalah...', ['Membuat warga bertengkar', 'Menghabiskan waktu warga', 'Mempererat tali persaudaraan', 'Membuat warga kelelahan'], 2, 'Gotong royong menumbuhkan rasa persatuan antar warga.', 'Makin akrab dengan tetangga.');
addQ(3, b3, 'Sebagai anak, cara kita menjaga kelestarian lingkungan alam adalah dengan...', ['Menebang pohon', 'Memetik bunga sembarangan', 'Merawat tanaman di halaman', 'Membuang plastik ke sungai'], 2, 'Merawat tanaman menghasilkan udara segar.', 'Menyiram bunga.');
addQ(3, b3, 'Jika melihat tetangga sedang kesusahan membangun rumah, sikap warga sebaiknya...', ['Menonton saja', 'Membantu semampunya', 'Menutup pintu rumah', 'Mengejeknya'], 1, 'Kepedulian terhadap tetangga adalah ciri warga yang baik.', 'Gotong royong.');
addQ(3, b3, 'Ronda malam (siskamling) bertujuan untuk menjaga...', ['Kebersihan', 'Keamanan lingkungan', 'Kesehatan', 'Kekayaan'], 1, 'Ronda malam mencegah kejahatan di lingkungan tempat tinggal.', 'Tugas Hansip/Warga malam hari.');
addQ(3, b3, 'Sikap hemat energi listrik di rumah dapat dilakukan dengan cara...', ['Menyalakan TV saat tidur', 'Menyalakan semua lampu', 'Mematikan lampu saat siang hari', 'Membuka kulkas lama-lama'], 2, 'Mematikan listrik yang tidak dipakai menghemat energi bumi.', 'Siang hari sudah terang.');
addQ(3, b3, 'Warga negara yang baik selalu mematuhi ... yang berlaku.', ['Aturan', 'Pelanggaran', 'Kejahatan', 'Kebohongan'], 0, 'Kepatuhan pada aturan mencerminkan warga negara teladan.', 'Hukum.');
addQ(3, b3, 'Jika kita menebang pohon sembarangan di hutan, akibatnya bagi warga adalah...', ['Banjir dan longsor', 'Banyak uang', 'Hutan menjadi rapi', 'Udara semakin sejuk'], 0, 'Hutan gundul tidak bisa menahan air hujan.', 'Bencana alam.');

// Bab 4: Keberagaman Suku Bangsa dan Budaya
const b4 = "Bab 4: Keberagaman Suku Bangsa dan Budaya";
addQ(3, b4, 'Rendang adalah makanan tradisional khas dari daerah...', ['Jawa Barat', 'Sumatera Barat', 'Bali', 'Papua'], 1, 'Rendang adalah masakan khas Minangkabau (Sumatera Barat).', 'Daerah Padang.');
addQ(3, b4, 'Tari Kecak berasal dari daerah...', ['Jawa Tengah', 'Kalimantan', 'Bali', 'Sulawesi'], 2, 'Tari Kecak sangat terkenal dari Pulau Dewata (Bali).', 'Pulau Dewata.');
addQ(3, b4, 'Bhinneka Tunggal Ika mengajarkan kita untuk bersikap ... terhadap perbedaan.', ['Toleran / Menghargai', 'Mengejek', 'Menghindari', 'Acuh tak acuh'], 0, 'Toleransi adalah kunci persatuan bangsa.', 'Saling menghormati.');
addQ(3, b4, 'Rumah Gadang adalah rumah adat dari suku...', ['Jawa', 'Minangkabau', 'Batak', 'Bugis'], 1, 'Rumah Gadang berasal dari Sumatera Barat (Minangkabau).', 'Daerah Sumatera Barat.');
addQ(3, b4, 'Jika teman menggunakan bahasa daerahnya, sikap kita sebaiknya...', ['Mentertawakannya', 'Marah', 'Menghormatinya', 'Melarangnya'], 2, 'Setiap bahasa daerah adalah kekayaan bangsa Indonesia.', 'Tidak boleh mengejek.');
addQ(3, b4, 'Pakaian adat khas Jawa Tengah yang sering dipakai laki-laki dengan penutup kepala disebut...', ['Blangkon', 'Ulos', 'Koteka', 'Peci'], 0, 'Blangkon adalah tutup kepala tradisional dari Jawa Tengah/Yogyakarta.', 'Bentuknya bundar ada tonjolan di belakang.');
addQ(3, b4, 'Senjata tradisional dari Jawa Barat adalah...', ['Keris', 'Kujang', 'Mandau', 'Celurit'], 1, 'Kujang adalah lambang provinsi Jawa Barat.', 'Bentuknya seperti lekukan unik.');
addQ(3, b4, 'Keberagaman budaya di Indonesia merupakan ... bangsa.', ['Kelemahan', 'Ancaman', 'Kekayaan', 'Beban'], 2, 'Beragamnya budaya membuat Indonesia unik dan kaya di mata dunia.', 'Hal yang berharga.');
addQ(3, b4, 'Pempek adalah makanan khas daerah...', ['Palembang', 'Jakarta', 'Bandung', 'Makassar'], 0, 'Pempek berasal dari Sumatera Selatan (Palembang).', 'Ada cuko-nya.');
addQ(3, b4, 'Agar kebudayaan daerah tidak punah, kita sebagai pelajar harus...', ['Melupakannya', 'Mempelajari dan melestarikannya', 'Menjualnya ke luar negeri', 'Membencinya'], 1, 'Generasi muda adalah penerus warisan budaya bangsa.', 'Ikut sanggar tari/budaya.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 40 unique questions for PKN Kelas 3!');
