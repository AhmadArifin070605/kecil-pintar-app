const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const questions = [];
let idCounter = 1;

function addQ(subject, grade, classLvl, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `${subject.toLowerCase()}_${grade.toLowerCase()}_${idCounter++}`,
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

// ==========================================
// MATEMATIKA
// ==========================================
// SD (10 questions, mix of classes 2-6)
addQ('MATEMATIKA', 'SD', 2, 'Penjumlahan', 'Berapakah 12 + 15?', ['25', '27', '30', '32'], 1, '12 + 15 = 27', 'Hitung satuan terlebih dahulu.');
addQ('MATEMATIKA', 'SD', 2, 'Pengurangan', 'Berapakah 25 - 8?', ['15', '16', '17', '18'], 2, '25 - 8 = 17', 'Pinjam 1 puluhan.');
addQ('MATEMATIKA', 'SD', 3, 'Perkalian', 'Berapakah 6 x 4?', ['20', '22', '24', '28'], 2, '6 x 4 = 24', 'Penjumlahan berulang 6 sebanyak 4 kali.');
addQ('MATEMATIKA', 'SD', 3, 'Pembagian', 'Berapakah 20 dibagi 5?', ['3', '4', '5', '6'], 1, '20 / 5 = 4', 'Kebalikan dari perkalian 5.');
addQ('MATEMATIKA', 'SD', 4, 'Pecahan', 'Manakah pecahan yang senilai dengan 1/2?', ['2/4', '1/3', '3/5', '2/3'], 0, '1/2 dikali 2/2 menjadi 2/4.', 'Kalikan pembilang dan penyebut dengan angka yang sama.');
addQ('MATEMATIKA', 'SD', 4, 'Luas Bangun Datar', 'Berapa luas persegi panjang dengan panjang 5 cm dan lebar 3 cm?', ['8 cm²', '10 cm²', '15 cm²', '16 cm²'], 2, 'Luas = p x l = 5 x 3 = 15.', 'Rumusnya panjang kali lebar.');
addQ('MATEMATIKA', 'SD', 5, 'Volume Bangun Ruang', 'Berapa volume kubus dengan sisi 4 cm?', ['16 cm³', '32 cm³', '48 cm³', '64 cm³'], 3, 'Volume = s x s x s = 4 x 4 x 4 = 64.', 'Rumus sisi pangkat tiga.');
addQ('MATEMATIKA', 'SD', 5, 'KPK dan FPB', 'Berapa KPK dari 4 dan 6?', ['10', '12', '18', '24'], 1, 'Kelipatan 4: 4, 8, 12. Kelipatan 6: 6, 12. KPK = 12.', 'Cari kelipatan terkecil yang sama.');
addQ('MATEMATIKA', 'SD', 6, 'Statistika Dasar', 'Rata-rata dari nilai 7, 8, dan 9 adalah...', ['7', '8', '8.5', '9'], 1, '(7 + 8 + 9) / 3 = 24 / 3 = 8.', 'Jumlah data dibagi banyak data.');
addQ('MATEMATIKA', 'SD', 6, 'Skala', 'Jika skala peta 1:100.000 dan jarak peta 5 cm, berapa jarak sebenarnya?', ['5 km', '50 km', '500 km', '5000 km'], 0, '5 cm x 100.000 = 500.000 cm = 5 km.', 'Ubah sentimeter ke kilometer.');

// SMP (10 questions, mix of classes 7-9)
addQ('MATEMATIKA', 'SMP', 7, 'Bilangan Bulat', 'Hasil dari -15 + 8 adalah...', ['-23', '-7', '7', '23'], 1, 'Punya utang 15, dibayar 8, sisa utang 7.', 'Tanda negatif artinya utang.');
addQ('MATEMATIKA', 'SMP', 7, 'Aljabar', 'Bentuk sederhana dari 3x + 2x - x adalah...', ['3x', '4x', '5x', '6x'], 1, '3x + 2x = 5x. 5x - x = 4x.', 'Jumlahkan koefisien x.');
addQ('MATEMATIKA', 'SMP', 8, 'Teorema Pythagoras', 'Segitiga siku-siku alasnya 3 dan tingginya 4, maka sisi miringnya...', ['5', '6', '7', '8'], 0, '3^2 + 4^2 = 9 + 16 = 25. Akar 25 adalah 5.', 'Ingat tripel Pythagoras.');
addQ('MATEMATIKA', 'SMP', 8, 'Persamaan Garis Lurus', 'Gradien dari garis y = 2x + 5 adalah...', ['2', '3', '5', '7'], 0, 'Dalam bentuk y = mx + c, m adalah gradien. m = 2.', 'Angka di depan x.');
addQ('MATEMATIKA', 'SMP', 9, 'Peluang', 'Peluang muncul angka genap pada pelemparan 1 dadu adalah...', ['1/6', '1/3', '1/2', '2/3'], 2, 'Angka genap: 2, 4, 6 (3 buah). Peluang = 3/6 = 1/2.', 'Ada berapa banyak angka genap di dadu?');
addQ('MATEMATIKA', 'SMP', 9, 'Fungsi Kuadrat', 'Titik potong sumbu y pada grafik y = x^2 + 2x + 3 adalah...', ['(0, 1)', '(0, 2)', '(0, 3)', '(1, 3)'], 2, 'Jika x = 0, y = 3.', 'Masukkan x = 0.');
addQ('MATEMATIKA', 'SMP', 7, 'Himpunan', 'Jika A={1,2} dan B={2,3}, maka A irisan B adalah...', ['{1}', '{2}', '{3}', '{1,2,3}'], 1, 'Angka yang ada di kedua himpunan adalah 2.', 'Irisan berarti angka yang sama.');
addQ('MATEMATIKA', 'SMP', 8, 'Sistem Persamaan Linier', 'Jika x+y=5 dan x-y=1, maka nilai x adalah...', ['1', '2', '3', '4'], 2, 'Jumlahkan persamaannya: 2x = 6, x = 3.', 'Eliminasi variabel y.');
addQ('MATEMATIKA', 'SMP', 9, 'Perpangkatan', 'Nilai dari 2 pangkat 3 adalah...', ['4', '6', '8', '10'], 2, '2 x 2 x 2 = 8.', 'Bukan dikali, tapi dipangkatkan.');
addQ('MATEMATIKA', 'SMP', 9, 'Bangun Ruang Sisi Lengkung', 'Rumus volume tabung adalah...', ['π r t', 'π r^2 t', '1/3 π r^2 t', '4/3 π r^3'], 1, 'Luas alas dikali tinggi = π r^2 t.', 'Alas tabung berbentuk lingkaran.');

// ==========================================
// IPA
// ==========================================
// SD
addQ('IPA', 'SD', 2, 'Hewan dan Tumbuhan', 'Hewan yang bisa terbang adalah...', ['Kucing', 'Burung', 'Ular', 'Ikan'], 1, 'Burung memiliki sayap untuk terbang.', 'Lihat siapa yang punya sayap.');
addQ('IPA', 'SD', 2, 'Bagian Tubuh', 'Kita bernapas menggunakan...', ['Mata', 'Telinga', 'Hidung', 'Mulut'], 2, 'Hidung adalah organ pernapasan pertama.', 'Lubang di wajah untuk menghirup udara.');
addQ('IPA', 'SD', 3, 'Wujud Benda', 'Air yang dibekukan akan menjadi...', ['Gas', 'Uap', 'Es', 'Cairan'], 2, 'Proses membeku mengubah cair menjadi padat (es).', 'Kalau dimasukkan ke kulkas jadi apa?');
addQ('IPA', 'SD', 3, 'Ciri Makhluk Hidup', 'Tumbuhan hijau membutuhkan apa untuk berfotosintesis?', ['Daging', 'Batu', 'Cahaya Matahari', 'Minyak'], 2, 'Cahaya matahari membantu memasak makanan pada tumbuhan.', 'Sesuatu yang panas di siang hari.');
addQ('IPA', 'SD', 4, 'Daur Hidup', 'Hewan yang mengalami metamorfosis sempurna adalah...', ['Kucing', 'Kupu-kupu', 'Ayam', 'Sapi'], 1, 'Kupu-kupu berubah dari ulat, kepompong, hingga kupu-kupu dewasa.', 'Ulat bulu berubah menjadi apa?');
addQ('IPA', 'SD', 4, 'Rantai Makanan', 'Dalam rantai makanan, padi berperan sebagai...', ['Produsen', 'Konsumen 1', 'Konsumen 2', 'Pengurai'], 0, 'Padi adalah tumbuhan yang menghasilkan makanan sendiri (produsen).', 'Tumbuhan selalu di posisi awal.');
addQ('IPA', 'SD', 5, 'Sistem Pencernaan', 'Proses pencernaan makanan secara mekanik terjadi di...', ['Lambung', 'Usus Halus', 'Mulut', 'Kerongkongan'], 2, 'Gigi di mulut mengunyah makanan secara mekanik.', 'Tempat kita mengunyah.');
addQ('IPA', 'SD', 5, 'Peredaran Darah', 'Organ yang berfungsi memompa darah adalah...', ['Paru-paru', 'Jantung', 'Ginjal', 'Hati'], 1, 'Jantung berdetak memompa darah ke seluruh tubuh.', 'Terasa berdetak di dada kiri.');
addQ('IPA', 'SD', 6, 'Tata Surya', 'Planet yang terdekat dengan matahari adalah...', ['Bumi', 'Venus', 'Mars', 'Merkurius'], 3, 'Urutan planet: Merkurius, Venus, Bumi, Mars...', 'Ukurannya kecil dan sangat panas.');
addQ('IPA', 'SD', 6, 'Listrik', 'Benda yang dapat menghantarkan listrik disebut...', ['Isolator', 'Konduktor', 'Radiator', 'Generator'], 1, 'Konduktor adalah penghantar listrik yang baik (contoh: logam).', 'Kata dasarnya konduk.');

// SMP
addQ('IPA', 'SMP', 7, 'Besaran dan Satuan', 'Satuan Internasional (SI) untuk panjang adalah...', ['Kilometer', 'Meter', 'Sentimeter', 'Mil'], 1, 'Meter adalah standar SI untuk besaran pokok panjang.', 'Sering disingkat m.');
addQ('IPA', 'SMP', 7, 'Klasifikasi Makhluk Hidup', 'Urutan taksonomi dari yang tertinggi adalah...', ['Kingdom, Filum, Kelas, Ordo', 'Kelas, Ordo, Famili, Genus', 'Genus, Spesies, Famili, Ordo', 'Filum, Kingdom, Kelas, Ordo'], 0, 'King Phil Class Order Family Genus Species.', 'Raja (Kingdom) selalu di atas.');
addQ('IPA', 'SMP', 8, 'Gerak', 'Gerak lurus beraturan (GLB) memiliki...', ['Kecepatan tetap', 'Percepatan tetap', 'Percepatan berubah', 'Kecepatan nol'], 0, 'Kecepatannya konstan sehingga tidak ada percepatan.', 'Beraturan artinya tidak ngebut-rem.');
addQ('IPA', 'SMP', 8, 'Sistem Ekskresi', 'Organ ekskresi yang mengeluarkan urine adalah...', ['Kulit', 'Paru-paru', 'Hati', 'Ginjal'], 3, 'Ginjal menyaring darah dan menghasilkan urine.', 'Berjumlah dua di pinggang.');
addQ('IPA', 'SMP', 9, 'Pewarisan Sifat', 'Bapak Genetika yang menemukan hukum pewarisan sifat adalah...', ['Charles Darwin', 'Gregor Mendel', 'Albert Einstein', 'Isaac Newton'], 1, 'Mendel bereksperimen dengan kacang ercis.', 'Inisial namanya GM.');
addQ('IPA', 'SMP', 9, 'Bioteknologi', 'Pembuatan tempe memanfaatkan mikroorganisme jenis...', ['Bakteri', 'Virus', 'Jamur', 'Alga'], 2, 'Rhizopus oligosporus adalah jenis jamur kapang.', 'Ragi tempe itu apa?');
addQ('IPA', 'SMP', 7, 'Suhu dan Kalor', 'Alat untuk mengukur suhu adalah...', ['Barometer', 'Higrometer', 'Termometer', 'Anemometer'], 2, 'Termometer berisi raksa atau alkohol.', 'Sering digunakan waktu demam.');
addQ('IPA', 'SMP', 8, 'Cahaya', 'Sifat bayangan pada cermin datar adalah...', ['Nyata, terbalik, sama besar', 'Maya, tegak, diperbesar', 'Maya, tegak, sama besar', 'Nyata, tegak, diperkecil'], 2, 'Bayangan di cermin rias bersifat maya, tegak, sama ukurannya.', 'Saat kamu berkaca, ukurannya sama kan?');
addQ('IPA', 'SMP', 9, 'Listrik Dinamis', 'Rumus Hukum Ohm adalah...', ['V = I x R', 'P = V x I', 'W = V x I x t', 'F = m x a'], 0, 'Tegangan = Arus dikali Hambatan.', 'V, I, dan R.');
addQ('IPA', 'SMP', 9, 'Kemagnetan', 'Kutub magnet yang senama jika didekatkan akan...', ['Tarik menarik', 'Tolak menolak', 'Diam saja', 'Mengeluarkan api'], 1, 'Kutub U-U atau S-S akan tolak menolak.', 'Seperti musuh, tidak mau bersatu.');

// ==========================================
// PPKN
// ==========================================
// SD
addQ('PPKN', 'SD', 2, 'Pancasila', 'Sila pertama Pancasila dilambangkan dengan...', ['Rantai', 'Pohon Beringin', 'Bintang', 'Padi dan Kapas'], 2, 'Bintang emas adalah lambang Ketuhanan.', 'Benda bersinar di malam hari.');
addQ('PPKN', 'SD', 2, 'Aturan di Rumah', 'Membantu orang tua adalah contoh...', ['Hak', 'Kewajiban', 'Hukuman', 'Tugas sekolah'], 1, 'Sebagai anak, wajib membantu orang tua.', 'Sesuatu yang harus dikerjakan.');
addQ('PPKN', 'SD', 3, 'Sumpah Pemuda', 'Sumpah Pemuda diperingati setiap tanggal...', ['17 Agustus', '28 Oktober', '10 November', '21 April'], 1, 'Diikrarkan pada 28 Oktober 1928.', 'Bulan kesepuluh.');
addQ('PPKN', 'SD', 3, 'Keberagaman', 'Bhinneka Tunggal Ika artinya...', ['Satu untuk semua', 'Berbeda-beda tetapi tetap satu', 'Bersatu kita teguh', 'Merdeka atau mati'], 1, 'Semboyan bangsa Indonesia di pita burung Garuda.', 'Kata tunggal berarti satu.');
addQ('PPKN', 'SD', 4, 'Pemerintahan', 'Kepala negara Republik Indonesia adalah...', ['Menteri', 'Gubernur', 'Presiden', 'Raja'], 2, 'Indonesia dipimpin oleh seorang Presiden.', 'Dipilih setiap 5 tahun.');
addQ('PPKN', 'SD', 4, 'Hak dan Kewajiban', 'Mendapatkan kasih sayang adalah... anak di rumah.', ['Hak', 'Kewajiban', 'Tugas', 'Tanggung jawab'], 0, 'Hak adalah sesuatu yang harus diterima.', 'Sesuatu yang didapatkan.');
addQ('PPKN', 'SD', 5, 'Peraturan Perundang-undangan', 'Hukum dasar tertinggi di Indonesia adalah...', ['Perpu', 'Perda', 'UUD 1945', 'UU'], 2, 'Undang-Undang Dasar 1945 adalah konstitusi negara.', 'Singkatannya UUD.');
addQ('PPKN', 'SD', 5, 'Organisasi', 'Tingkat pemerintahan terendah di desa adalah...', ['Kabupaten', 'Kecamatan', 'Kelurahan/Desa', 'RT/RW'], 3, 'Rukun Tetangga dan Rukun Warga adalah yang paling bawah.', 'Dipimpin oleh ketua RT.');
addQ('PPKN', 'SD', 6, 'ASEAN', 'Negara yang bukan pendiri ASEAN adalah...', ['Indonesia', 'Malaysia', 'Singapura', 'Vietnam'], 3, 'Pendiri ASEAN: Indonesia, Malaysia, Filipina, Singapura, Thailand.', 'Negara yang bergabung belakangan.');
addQ('PPKN', 'SD', 6, 'Pemilu', 'Pemilihan umum di Indonesia menganut asas...', ['LUBER JURDIL', 'Gotong Royong', 'Musyawarah', 'Terbuka'], 0, 'Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil.', 'Singkatan dari 6 kata sifat.');

// SMP
addQ('PPKN', 'SMP', 7, 'Sejarah Perumusan Pancasila', 'Badan yang merumuskan dasar negara adalah...', ['PPKI', 'BPUPKI', 'KNIP', 'Budi Utomo'], 1, 'Badan Penyelidik Usaha Persiapan Kemerdekaan Indonesia.', 'Singkatan 6 huruf.');
addQ('PPKN', 'SMP', 7, 'Norma', 'Norma yang bersumber dari hati nurani manusia adalah norma...', ['Agama', 'Kesopanan', 'Kesusilaan', 'Hukum'], 2, 'Kesusilaan berasal dari suara batin dan hati nurani.', 'Terkait dengan rasa malu / bersalah secara batin.');
addQ('PPKN', 'SMP', 8, 'Kebangkitan Nasional', 'Organisasi pergerakan nasional pertama adalah...', ['Sarekat Islam', 'Budi Utomo', 'Indische Partij', 'PNI'], 1, 'Didirikan pada 20 Mei 1908.', 'Diperingati sebagai hari kebangkitan nasional.');
addQ('PPKN', 'SMP', 8, 'UUD 1945', 'Pembukaan UUD 1945 terdiri dari berapa alinea?', ['3', '4', '5', '6'], 1, 'Alinea I, II, III, dan IV.', 'Jumlahnya genap.');
addQ('PPKN', 'SMP', 9, 'Kedaulatan Negara', 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD adalah bunyi Pasal...', ['Pasal 1 ayat 1', 'Pasal 1 ayat 2', 'Pasal 1 ayat 3', 'Pasal 2'], 1, 'Pasal 1 ayat (2) UUD 1945 amandemen.', 'Ayat nomor dua.');
addQ('PPKN', 'SMP', 9, 'Demokrasi', 'Sistem demokrasi yang berlaku di Indonesia saat ini adalah...', ['Demokrasi Liberal', 'Demokrasi Terpimpin', 'Demokrasi Pancasila', 'Demokrasi Parlementer'], 2, 'Sesuai dengan nilai-nilai Pancasila.', 'Berdasarkan ideologi negara.');
addQ('PPKN', 'SMP', 7, 'Otonomi Daerah', 'Pemberian wewenang ke daerah untuk mengatur sendiri disebut...', ['Desentralisasi', 'Sentralisasi', 'Dekonsentrasi', 'Tugas Pembantuan'], 0, 'Desentralisasi artinya penyebaran kekuasaan dari pusat ke daerah.', 'Bukan terpusat.');
addQ('PPKN', 'SMP', 8, 'Hak Asasi Manusia', 'Undang-Undang yang mengatur tentang HAM adalah...', ['UU No. 39 Tahun 1999', 'UU No. 20 Tahun 2003', 'UU No. 12 Tahun 2011', 'UU No. 23 Tahun 2014'], 0, 'Disahkan pada masa reformasi tahun 1999.', 'Tahunnya 1999.');
addQ('PPKN', 'SMP', 9, 'Bela Negara', 'Tugas utama mempertahankan keamanan negara adalah...', ['Polisi', 'TNI', 'Rakyat', 'Presiden'], 1, 'Tentara Nasional Indonesia.', 'Berseragam loreng.');
addQ('PPKN', 'SMP', 9, 'Pancasila sebagai Ideologi', 'Ideologi Pancasila bersifat...', ['Tertutup', 'Terbuka', 'Kaku', 'Statis'], 1, 'Dapat menyesuaikan dengan perkembangan zaman.', 'Menerima hal baru.');

// ==========================================
// BAHASA INGGRIS
// ==========================================
// SD
addQ('BAHASA_INGGRIS', 'SD', 2, 'Greetings', 'What do you say in the morning?', ['Good night', 'Good evening', 'Good morning', 'Goodbye'], 2, 'Morning berarti pagi.', 'Ada kata morning.');
addQ('BAHASA_INGGRIS', 'SD', 2, 'Colors', 'Apa bahasa Inggris dari warna merah?', ['Blue', 'Yellow', 'Green', 'Red'], 3, 'Red artinya merah.', 'Mirip dengan berani.');
addQ('BAHASA_INGGRIS', 'SD', 3, 'Numbers', 'Berapa bahasa Inggris dari angka 11?', ['Ten', 'Eleven', 'Twelve', 'Thirteen'], 1, 'Eleven = 11.', 'Sering ada toko swalayan 7-...');
addQ('BAHASA_INGGRIS', 'SD', 3, 'Animals', 'Gajah dalam bahasa Inggris adalah...', ['Lion', 'Tiger', 'Elephant', 'Monkey'], 2, 'Elephant artinya gajah.', 'Berawalan E.');
addQ('BAHASA_INGGRIS', 'SD', 4, 'Family', 'Saudara perempuan dalam bahasa Inggris adalah...', ['Brother', 'Sister', 'Uncle', 'Aunt'], 1, 'Sister adalah saudara perempuan.', 'Bukan brother.');
addQ('BAHASA_INGGRIS', 'SD', 4, 'Daily Activities', 'Saya makan pagi. In English is...', ['I have lunch', 'I have dinner', 'I have breakfast', 'I go to sleep'], 2, 'Breakfast = sarapan / makan pagi.', 'Gabungan break dan fast.');
addQ('BAHASA_INGGRIS', 'SD', 5, 'Days', 'Hari Minggu dalam bahasa Inggris adalah...', ['Monday', 'Tuesday', 'Sunday', 'Friday'], 2, 'Sunday = Minggu.', 'Hari Matahari.');
addQ('BAHASA_INGGRIS', 'SD', 5, 'Profession', 'Seseorang yang mengajar di sekolah adalah...', ['Doctor', 'Teacher', 'Farmer', 'Pilot'], 1, 'Teacher artinya guru.', 'Kata dasarnya teach.');
addQ('BAHASA_INGGRIS', 'SD', 6, 'Opposites', 'Lawan kata dari "Big" adalah...', ['Tall', 'Small', 'Long', 'Fat'], 1, 'Big = besar, Small = kecil.', 'Berawalan S.');
addQ('BAHASA_INGGRIS', 'SD', 6, 'Directions', 'Turn right artinya...', ['Belok kiri', 'Lurus', 'Berhenti', 'Belok kanan'], 3, 'Right = kanan, Left = kiri.', 'Tangan kanan.');

// SMP
addQ('BAHASA_INGGRIS', 'SMP', 7, 'To Be', 'He ... a smart student.', ['am', 'is', 'are', 'were'], 1, 'He, She, It menggunakan to be "is".', 'Pasangan He.');
addQ('BAHASA_INGGRIS', 'SMP', 7, 'Pronouns', 'This book belongs to me. It is ...', ['mine', 'my', 'me', 'I'], 0, 'Kata ganti kepemilikan tanpa kata benda (possessive pronoun).', 'Mirip bahasa Inggrisnya tambang.');
addQ('BAHASA_INGGRIS', 'SMP', 8, 'Simple Past Tense', 'I ... to Bali last year.', ['go', 'goes', 'went', 'gone'], 2, 'Bentuk lampau (V2) dari go adalah went.', 'Ada huruf w.');
addQ('BAHASA_INGGRIS', 'SMP', 8, 'Degree of Comparison', 'An elephant is ... than a mouse.', ['big', 'bigger', 'biggest', 'more big'], 1, 'Bentuk komparatif (lebih besar) = bigger.', 'Berakhiran -er.');
addQ('BAHASA_INGGRIS', 'SMP', 9, 'Present Perfect', 'She has ... the letter.', ['write', 'wrote', 'written', 'writing'], 2, 'Has diikuti oleh Verb 3 (written).', 'Ada dobel T.');
addQ('BAHASA_INGGRIS', 'SMP', 9, 'Passive Voice', 'The car ... by my father yesterday.', ['was washed', 'is washed', 'washed', 'has washed'], 0, 'Pasif lampau: to be lampau + V3.', 'Kejadian masa lalu (yesterday).');
addQ('BAHASA_INGGRIS', 'SMP', 7, 'Telling Time', 'It is half past ten. Jam berapakah itu?', ['10.30', '10.15', '09.30', '09.15'], 0, 'Half past = lewat 30 menit. Ten = 10.', 'Lewat 30 menit.');
addQ('BAHASA_INGGRIS', 'SMP', 8, 'Narrative Text', 'Cinderella is an example of a ... text.', ['Recount', 'Report', 'Narrative', 'Procedure'], 2, 'Dongeng adalah teks naratif.', 'Bercerita.');
addQ('BAHASA_INGGRIS', 'SMP', 9, 'Conjunction', 'I was tired, ... I went to bed early.', ['but', 'so', 'because', 'although'], 1, 'So = maka/sehingga (menyatakan akibat).', 'Menyatakan akibat.');
addQ('BAHASA_INGGRIS', 'SMP', 9, 'If Conditional', 'If it rains, I ... at home.', ['will stay', 'would stay', 'stay', 'stayed'], 0, 'Conditional Type 1: If + Present, Will + Verb 1.', 'Ada kata will.');

db.questionBank = questions;
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 questions!');
