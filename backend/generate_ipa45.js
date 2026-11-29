const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 4,5 IPA just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'IPA' && q.classLevel >= 4 && q.classLevel <= 5));
const questions = db.questionBank;

let idCounter = 11000;

function addQ(cLevel, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `ipa_sd${cLevel}_${idCounter++}`,
    subject: 'IPA',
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

// =================== KELAS 4 ===================
const k4b1 = "Bab 1: Tumbuhan, Sumber Kehidupan di Bumi";
addQ(4, k4b1, 'Proses tumbuhan membuat makanannya sendiri menggunakan bantuan cahaya matahari disebut...', ['Fotosintesis', 'Pernapasan', 'Pencernaan', 'Penyerbukan'], 0, 'Terjadi di daun dan butuh cahaya matahari.', 'Foto = Cahaya, Sintesis = Pembuatan.');
addQ(4, k4b1, 'Gas yang diserap (dihirup) tumbuhan saat fotosintesis adalah...', ['Oksigen', 'Hidrogen', 'Karbon dioksida', 'Helium'], 2, 'Tumbuhan menyerap udara kotor/karbon dioksida dan mengubahnya jadi oksigen.', 'Gas buangan manusia.');
addQ(4, k4b1, 'Bagian bunga yang berfungsi sebagai alat kelamin jantan adalah...', ['Putik', 'Mahkota', 'Benang sari', 'Kelopak'], 2, 'Benang sari menghasilkan serbuk sari.', 'Ujungnya ada serbuk.');
addQ(4, k4b1, 'Zat warna hijau pada daun yang menangkap cahaya matahari disebut...', ['Kloroplas', 'Klorofil', 'Kambium', 'Xilem'], 1, 'Klorofil sangat penting untuk fotosintesis.', 'Zat hijau daun.');
addQ(4, k4b1, 'Akar yang bentuknya seperti serabut kelapa disebut...', ['Akar tunggang', 'Akar serabut', 'Akar napas', 'Akar gantung'], 1, 'Padi dan jagung berakar serabut.', 'Seperti rambut/serabut.');
addQ(4, k4b1, 'Hasil utama dari proses fotosintesis adalah oksigen dan...', ['Karbohidrat (Gula)', 'Garam', 'Minyak', 'Batu bara'], 0, 'Gula ini akan diedarkan ke seluruh tubuh tumbuhan.', 'Makanan manis.');
addQ(4, k4b1, 'Jatuhnya serbuk sari ke kepala putik pada bunga disebut peristiwa...', ['Penyerbukan', 'Pembuahan', 'Fotosintesis', 'Gugur'], 0, 'Penyerbukan sering dibantu oleh lebah atau kupu-kupu.', 'Proses kawin tumbuhan.');
addQ(4, k4b1, 'Bagian bunga yang berwarna indah dan mencolok untuk menarik serangga disebut...', ['Kelopak bunga', 'Putik', 'Mahkota bunga', 'Tangkai'], 2, 'Mahkota seperti perhiasan bunga.', 'Warnanya warni.');
addQ(4, k4b1, 'Batang berfungsi untuk...', ['Menyerap air', 'Menyalurkan air dari akar ke daun', 'Melakukan fotosintesis', 'Berkembang biak'], 1, 'Batang adalah jalan raya pembuluh tumbuhan.', 'Penghubung akar dan daun.');
addQ(4, k4b1, 'Padi, jagung, dan kelapa memiliki bentuk pertulangan daun sejajar. Mereka berkembang biak dengan biji berkeping...', ['Satu (Monokotil)', 'Dua (Dikotil)', 'Tiga', 'Tidak berbiji'], 0, 'Monokotil artinya keping satu.', 'Keping satu.');

const k4b2 = "Bab 2: Wujud Zat dan Perubahannya";
addQ(4, k4b2, 'Susunan partikel zat padat sangat...', ['Renggang dan bebas', 'Rapat dan teratur', 'Berjauhan', 'Berubah-ubah'], 1, 'Partikel padat rapat sehingga bentuknya keras dan tetap.', 'Rapat sekali.');
addQ(4, k4b2, 'Besaran yang menyatakan banyaknya materi (zat) dalam sebuah benda disebut...', ['Massa', 'Volume', 'Panjang', 'Suhu'], 0, 'Massa diukur dengan timbangan.', 'Kerapatan/berat benda.');
addQ(4, k4b2, 'Ruang (kapasitas) yang ditempati oleh suatu benda padat, cair, atau gas disebut...', ['Massa', 'Suhu', 'Volume', 'Berat'], 2, 'Gelas 1 liter memiliki volume 1 liter.', 'Isi ruang.');
addQ(4, k4b2, 'Jika kita menuangkan air dari botol ke mangkuk, maka ... air akan berubah mengikuti mangkuk.', ['Massa', 'Warna', 'Bentuk', 'Volume'], 2, 'Sifat zat cair adalah bentuknya menyesuaikan wadah.', 'Menyesuaikan tempatnya.');
addQ(4, k4b2, 'Partikel benda gas memiliki sifat...', ['Sangat rapat', 'Agak renggang', 'Sangat renggang dan bergerak bebas', 'Tidak bisa bergerak'], 2, 'Gas mudah menyebar ke seluruh ruangan.', 'Bebas terbang.');
addQ(4, k4b2, 'Benda yang memiliki bentuk tetap dan volume tetap adalah zat...', ['Cair', 'Gas', 'Padat', 'Plasma'], 2, 'Batu ditaruh di mana saja bentuknya tetap batu.', 'Keras.');
addQ(4, k4b2, 'Peristiwa melebur (mencair) membutuhkan energi...', ['Gerak', 'Dingin', 'Panas (Kalor)', 'Bunyi'], 2, 'Es batu butuh panas agar bisa mencair.', 'Panas.');
addQ(4, k4b2, 'Kapur barus yang dibiarkan di udara terbuka akan habis karena peristiwa...', ['Menguap', 'Mencair', 'Menyublim', 'Mengkristal'], 2, 'Menyublim adalah perubahan padat langsung ke gas.', 'Padat ke Gas.');
addQ(4, k4b2, 'Embun pagi di dedaunan terjadi karena uap air (gas) melepaskan panas dan berubah menjadi...', ['Titik-titik air (cair)', 'Batu es', 'Uap lagi', 'Kapas'], 0, 'Ini adalah peristiwa mengembun.', 'Air embun.');
addQ(4, k4b2, 'Proses membuat garam dari air laut memanfaatkan peristiwa...', ['Membeku', 'Penguapan (Evaporasi)', 'Menyublim', 'Mengembun'], 1, 'Air laut dijemur, airnya menguap, garamnya tertinggal.', 'Air laut dijemur.');

const k4b3 = "Bab 3: Gaya di Sekitar Kita";
addQ(4, k4b3, 'Tarikan atau dorongan yang dapat menyebabkan benda bergerak atau berubah bentuk disebut...', ['Energi', 'Gaya', 'Usaha', 'Kalor'], 1, 'Mendorong meja atau menarik tali adalah contoh gaya.', 'Gaya tarikan/dorongan.');
addQ(4, k4b3, 'Gaya yang terjadi karena persentuhan dua permukaan benda dan arahnya berlawanan dengan arah gerak disebut gaya...', ['Gravitasi', 'Magnet', 'Gesek', 'Pegas'], 2, 'Gaya gesek membuat benda melambat.', 'Gesekan roda dan aspal.');
addQ(4, k4b3, 'Buah mangga yang matang akan jatuh ke bawah (tanah) karena adanya gaya...', ['Otot', 'Magnet', 'Gravitasi Bumi', 'Pegas'], 2, 'Gravitasi bumi menarik semua benda ke pusat bumi.', 'Tarik bumi.');
addQ(4, k4b3, 'Karet ketapel yang ditarik akan menghasilkan gaya...', ['Otot', 'Gesek', 'Pegas', 'Gravitasi'], 2, 'Benda elastis memiliki gaya pegas saat diregangkan.', 'Benda lentur/elastis.');
addQ(4, k4b3, 'Benda-benda dari besi dan baja dapat ditarik kuat oleh...', ['Kayu', 'Magnet', 'Plastik', 'Air'], 1, 'Magnet menarik benda logam (feromagnetik).', 'Besi berani.');
addQ(4, k4b3, 'Saat kamu membentuk plastisin menjadi mobil-mobilan, gaya berfungsi untuk...', ['Mengubah arah benda', 'Mengubah kecepatan benda', 'Mengubah bentuk benda', 'Mengerem benda'], 2, 'Gaya tekan tangan merubah plastisin kotak jadi mobil.', 'Tanah liat / malam.');
addQ(4, k4b3, 'Kiper sepak bola menangkap bola yang melesat kencang. Dalam hal ini gaya mengubah...', ['Benda diam menjadi bergerak', 'Benda bergerak menjadi diam', 'Bentuk benda', 'Benda padat jadi cair'], 1, 'Bola ditangkap sehingga berhenti (diam).', 'Dari lari jadi berhenti.');
addQ(4, k4b3, 'Sepatu bola diberi pul (tonjolan) di bawahnya agar gaya gesek dengan rumput menjadi...', ['Kecil / Licin', 'Besar / Tidak mudah terpeleset', 'Hilang', 'Ringan'], 1, 'Gaya gesek besar mencegah pemain terpeleset.', 'Biar tidak licin.');
addQ(4, k4b3, 'Kuda menarik delman membuktikan bahwa gaya dapat membuat benda...', ['Berubah bentuk', 'Diam', 'Bergerak', 'Terbang'], 2, 'Gaya otot kuda menarik delman.', 'Delman jalan.');
addQ(4, k4b3, 'Magnet memiliki dua kutub, yaitu kutub...', ['Timur dan Barat', 'Utara dan Selatan', 'Atas dan Bawah', 'Positif dan Negatif'], 1, 'Kutub U (Utara) dan S (Selatan).', 'U dan S.');

const k4b4 = "Bab 4: Mengubah Bentuk Energi";
addQ(4, k4b4, 'Hukum kekekalan energi menyatakan bahwa energi tidak dapat diciptakan atau dimusnahkan, tetapi hanya dapat...', ['Dihabiskan', 'Diubah bentuknya', 'Dibuang', 'Disimpan di kulkas'], 1, 'Energi listrik jadi panas (setrika) adalah contoh perubahan.', 'Berubah wujud.');
addQ(4, k4b4, 'Televisi menyala mengubah energi listrik menjadi energi...', ['Panas dan Bunyi', 'Gerak dan Cahaya', 'Cahaya dan Bunyi', 'Kimia dan Listrik'], 2, 'Layar memancarkan cahaya, speaker memancarkan bunyi.', 'Bisa dilihat dan didengar.');
addQ(4, k4b4, 'Senter yang menggunakan baterai mengalami perubahan energi...', ['Listrik -> Kimia -> Cahaya', 'Kimia -> Listrik -> Cahaya', 'Gerak -> Listrik -> Cahaya', 'Panas -> Cahaya'], 1, 'Baterai itu energi kimia.', 'Baterai ke bola lampu.');
addQ(4, k4b4, 'Saat kita menggosok-gosokkan kedua telapak tangan saat kedinginan, terjadi perubahan energi...', ['Gerak menjadi Panas', 'Panas menjadi Gerak', 'Gerak menjadi Bunyi', 'Kimia menjadi Listrik'], 0, 'Gesekan tangan menghasilkan kehangatan.', 'Makin cepat digosok makin hangat.');
addQ(4, k4b4, 'Panel surya merupakan alat yang mengubah energi ... menjadi energi listrik.', ['Angin', 'Cahaya matahari', 'Air', 'Otot'], 1, 'Sel surya menangkap foton matahari.', 'Sinar matahari.');
addQ(4, k4b4, 'Minyak bumi, batu bara, dan gas alam adalah contoh sumber energi...', ['Terbarukan', 'Tak terbarukan', 'Bisa dibuat pabrik', 'Alternatif'], 1, 'Bahan bakar fosil akan habis dan tidak bisa diperbarui dalam waktu singkat.', 'Bisa habis.');
addQ(4, k4b4, 'Angin, air, dan panas bumi adalah contoh sumber energi...', ['Alternatif (Terbarukan)', 'Tak terbarukan', 'Langka', 'Berbahaya'], 0, 'Energi ini akan selalu ada di bumi (ramah lingkungan).', 'Tidak akan habis.');
addQ(4, k4b4, 'Dinamo pada sepeda mengubah energi ... menjadi energi listrik untuk menyalakan lampu.', ['Kimia', 'Panas', 'Gerak', 'Bunyi'], 2, 'Roda yang berputar menggerakkan dinamo.', 'Berputar.');
addQ(4, k4b4, 'Bahan bakar yang digunakan untuk kendaraan bermotor (bensin) menyimpan energi...', ['Listrik', 'Kimia', 'Cahaya', 'Pegas'], 1, 'Bahan bakar, makanan, dan baterai menyimpan energi kimia.', 'Senyawa kimia.');
addQ(4, k4b4, 'Menggunakan lampu LED lebih dianjurkan karena...', ['Sangat terang dan silau', 'Hemat energi listrik', 'Cepat rusak', 'Harganya sangat mahal'], 1, 'Lampu LED membutuhkan listrik sangat kecil dibanding bohlam kuning.', 'Menghemat tagihan listrik.');

const k4b5 = "Bab 5: Indonesia Kekayaan Budayanya (Keanekaragaman Hayati & Ekosistem)";
addQ(4, k4b5, 'Urutan proses makan dan dimakan dalam ekosistem disebut...', ['Jaring-jaring makanan', 'Rantai makanan', 'Piramida makanan', 'Simbiosis'], 1, 'Contoh: Rumput -> Belalang -> Katak -> Ular.', 'Makan dan dimakan berurutan.');
addQ(4, k4b5, 'Dalam rantai makanan "Rumput -> Belalang -> Katak", yang bertindak sebagai produsen adalah...', ['Belalang', 'Katak', 'Rumput', 'Ular'], 2, 'Tumbuhan membuat makanannya sendiri (Produsen).', 'Tumbuhan.');
addQ(4, k4b5, 'Hewan pemakan daging disebut...', ['Karnivora', 'Herbivora', 'Omnivora', 'Insektivora'], 0, 'Contoh karnivora: singa, harimau, buaya.', 'Gigi taring tajam.');
addQ(4, k4b5, 'Hewan pemakan tumbuhan (rumput, daun) disebut...', ['Karnivora', 'Herbivora', 'Omnivora', 'Kanibal'], 1, 'Contoh herbivora: sapi, kambing, rusa.', 'Gigi geraham lebar.');
addQ(4, k4b5, 'Hewan yang bisa memakan tumbuhan dan daging (pemakan segala) disebut...', ['Karnivora', 'Herbivora', 'Omnivora', 'Produsen'], 2, 'Contoh omnivora: tikus, ayam, beruang.', 'Pemakan segala.');
addQ(4, k4b5, 'Kemampuan bunglon mengubah warna kulit sesuai tempatnya hinggap (kamuflase) disebut...', ['Autotomi', 'Mimikri', 'Ekolokasi', 'Fotosintesis'], 1, 'Mimikri bertujuan mengelabui musuh.', 'Berubah warna.');
addQ(4, k4b5, 'Cicak melindungi diri dari musuh dengan cara memutuskan ekornya. Ini disebut adaptasi...', ['Mimikri', 'Ekolokasi', 'Autotomi', 'Hibernasi'], 2, 'Ekor yang putus akan bergerak-gerak mengecoh musuh.', 'Ekor putus.');
addQ(4, k4b5, 'Pohon jati menggugurkan daunnya pada musim kemarau bertujuan untuk...', ['Menarik perhatian serangga', 'Mengurangi penguapan air', 'Mempercepat buah masak', 'Mendapat pupuk'], 1, 'Daun gugur berarti air tidak banyak hilang dari daun.', 'Biar tidak cepat layu/kering.');
addQ(4, k4b5, 'Bebek memiliki kaki berselaput yang berguna untuk...', ['Mencengkeram mangsa', 'Berenang di air dan berjalan di lumpur', 'Bertengger di dahan', 'Mengais tanah'], 1, 'Selaput membantu bebek mendayung di air.', 'Bentuk seperti dayung.');
addQ(4, k4b5, 'Kelelawar dapat mencari mangsa di malam gelap karena memiliki kemampuan pantulan suara yang disebut...', ['Mimikri', 'Adaptasi', 'Ekolokasi', 'Autotomi'], 2, 'Kelelawar memancarkan gelombang ultrasonik.', 'Sonar/Radar alami.');

const k4b6 = "Bab 6: Bentuk Permukaan Bumi dan Perubahannya";
addQ(4, k4b6, 'Tenaga yang berasal dari dalam bumi dan bersifat membangun (membentuk gunung) disebut tenaga...', ['Eksogen', 'Endogen', 'Gravitasi', 'Vulkanik'], 1, 'Endo berarti di dalam. Contohnya tektonik dan vulkanik.', 'Dari dalam.');
addQ(4, k4b6, 'Tenaga yang berasal dari luar bumi yang bersifat merusak permukaan bumi disebut tenaga...', ['Eksogen', 'Endogen', 'Magnet', 'Gempa'], 0, 'Ekso berarti luar. Contohnya air, angin, dan es (pelapukan).', 'Dari luar.');
addQ(4, k4b6, 'Pengikisan tanah yang disebabkan oleh aliran air deras (misal air hujan) disebut...', ['Pelapukan', 'Gempa', 'Erosi', 'Abrasi'], 2, 'Erosi menyebabkan tanah subur hanyut.', 'Tanah terseret air.');
addQ(4, k4b6, 'Pengikisan batuan/tanah di daerah pantai oleh hantaman ombak laut disebut...', ['Erosi', 'Abrasi', 'Vulkanisme', 'Pelapukan'], 1, 'Abrasi merusak bibir pantai, bisa dicegah dengan hutan bakau/mangrove.', 'Erosi pantai.');
addQ(4, k4b6, 'Cara mencegah abrasi pantai adalah dengan menanam...', ['Pohon Jati', 'Pohon Kelapa', 'Pohon Bakau (Mangrove)', 'Pohon Pisang'], 2, 'Akar bakau yang kuat dapat memecah energi ombak.', 'Pohon di lumpur pantai.');
addQ(4, k4b6, 'Terasering (sengkedan) pada lahan pertanian di lereng gunung bertujuan untuk mencegah...', ['Tsunami', 'Gunung meletus', 'Tanah longsor / Erosi', 'Gempa bumi'], 2, 'Bentuk bertingkat-tingkat memperlambat laju air hujan.', 'Sawah berundak-undak.');
addQ(4, k4b6, 'Keluarnya magma (cairan panas) dari perut bumi ke permukaan disebut...', ['Gempa tektonik', 'Pelapukan batuan', 'Gunung meletus (Erupsi)', 'Abrasi'], 2, 'Magma yang keluar disebut lava.', 'Bencana vulkanik.');
addQ(4, k4b6, 'Hancurnya batu besar menjadi kerikil dan pasir karena panas dan hujan disebut...', ['Pelapukan fisika', 'Abrasi', 'Erosi', 'Gempa'], 0, 'Pelapukan memecah batuan jadi partikel kecil/tanah.', 'Batu hancur.');
addQ(4, k4b6, 'Gempa bumi yang terjadi karena pergeseran lempeng kerak bumi di bawah tanah disebut gempa...', ['Vulkanik', 'Tektonik', 'Susulan', 'Runtuhan'], 1, 'Pergerakan tektonik menyebabkan gempa kuat.', 'Lempeng bumi bertabrakan.');
addQ(4, k4b6, 'Tsunami dapat terjadi jika terjadi gempa bumi tektonik yang pusatnya berada di...', ['Gunung tinggi', 'Dasar laut', 'Tengah benua', 'Gurun pasir'], 1, 'Gempa dasar laut yang kuat memicu gelombang air raksasa.', 'Gelombang laut raksasa.');


// =================== KELAS 5 ===================
const k5b1 = "Bab 1: Melihat karena Cahaya, Mendengar karena Bunyi";
addQ(5, k5b1, 'Cahaya matahari dapat masuk ke kamar melalui celah genteng. Ini membuktikan cahaya bersifat...', ['Dapat dipantulkan', 'Dapat dibiaskan', 'Merambat lurus', 'Dapat diuraikan'], 2, 'Berkas cahaya selalu bergerak lurus.', 'Seperti sinar senter lurus.');
addQ(5, k5b1, 'Pensil yang dimasukkan sebagian ke dalam gelas berisi air akan tampak patah. Sifat cahaya ini disebut...', ['Merambat lurus', 'Dapat dibiaskan (pembiasan)', 'Dapat dipantulkan', 'Menembus benda bening'], 1, 'Pembiasan (refraksi) terjadi karena cahaya berpindah dari udara ke air.', 'Terlihat bengkok.');
addQ(5, k5b1, 'Kita bisa bercermin di kaca karena cahaya memiliki sifat...', ['Menembus kaca', 'Merambat lurus', 'Dapat dibiaskan', 'Dapat dipantulkan'], 3, 'Kaca datar memantulkan cahaya dengan sempurna ke mata kita.', 'Memantul.');
addQ(5, k5b1, 'Pelangi membuktikan bahwa cahaya putih (matahari) dapat...', ['Dibiaskan menjadi gelap', 'Diuraikan menjadi berbagai warna (dispersi)', 'Memantul', 'Berkembang'], 1, 'Titik hujan bertindak seperti prisma yang menguraikan cahaya.', 'Warna mejikuhibiniu.');
addQ(5, k5b1, 'Bagian mata yang berfungsi mengatur jumlah (banyak sedikit) cahaya yang masuk adalah...', ['Kornea', 'Retina', 'Pupil', 'Lensa mata'], 2, 'Pupil membesar di tempat gelap dan mengecil di tempat terang.', 'Lubang hitam di tengah mata.');
addQ(5, k5b1, 'Bunyi dihasilkan oleh benda yang...', ['Diam', 'Bergerak', 'Berdiam diri', 'Bergetar'], 3, 'Semua sumber bunyi adalah benda yang bergetar.', 'Getaran.');
addQ(5, k5b1, 'Bunyi tidak dapat merambat di...', ['Air (Cairan)', 'Besi (Padatan)', 'Ruang hampa udara (Vakum)', 'Udara (Gas)'], 2, 'Di luar angkasa (hampa udara) tidak ada suara yang bisa didengar.', 'Tidak ada udaranya.');
addQ(5, k5b1, 'Bunyi merambat paling cepat melalui media (perantara) benda...', ['Padat', 'Cair', 'Gas', 'Vakum'], 0, 'Partikel benda padat sangat rapat sehingga getaran sangat cepat merambat (contoh: rel kereta api).', 'Rapat.');
addQ(5, k5b1, 'Bagian telinga manusia yang berfungsi menangkap dan mengumpulkan gelombang bunyi adalah...', ['Gendang telinga', 'Daun telinga', 'Tulang pendengaran', 'Rumah siput'], 1, 'Bentuk daun telinga yang melengkung menangkap suara.', 'Bagian telinga luar.');
addQ(5, k5b1, 'Kelelawar mengeluarkan bunyi frekuensi tinggi yang disebut bunyi...', ['Infrasonik', 'Audiosonik', 'Ultrasonik', 'Megasonik'], 2, 'Ultrasonik (> 20.000 Hz) hanya bisa didengar hewan tertentu.', 'Frekuensi tinggi.');

const k5b2 = "Bab 2: Harmoni dalam Ekosistem";
addQ(5, k5b2, 'Kumpulan beberapa rantai makanan yang saling berhubungan dalam suatu ekosistem disebut...', ['Jaring-jaring makanan', 'Piramida makanan', 'Simbiosis', 'Rantai ganda'], 0, 'Jaring-jaring makanan lebih kompleks dari satu rantai saja.', 'Menyerupai jaring.');
addQ(5, k5b2, 'Hubungan erat antara dua makhluk hidup berbeda jenis disebut...', ['Ekosistem', 'Predasi', 'Simbiosis', 'Komunitas'], 2, 'Simbiosis ada tiga macam (Mutualisme, Komensalisme, Parasitisme).', 'Hidup bersama.');
addQ(5, k5b2, 'Simbiosis antara lebah dan bunga disebut simbiosis...', ['Parasitisme', 'Komensalisme', 'Mutualisme', 'Amensalisme'], 2, 'Lebah mendapat nektar, bunga terbantu penyerbukannya (sama-sama untung).', 'Saling menguntungkan.');
addQ(5, k5b2, 'Simbiosis di mana satu pihak untung dan pihak lain dirugikan disebut simbiosis...', ['Parasitisme', 'Mutualisme', 'Komensalisme', 'Predasi'], 0, 'Contohnya nyamuk dan manusia, atau benalu dan pohon inang.', 'Bikin rugi salah satu.');
addQ(5, k5b2, 'Hubungan antara anggrek dan pohon mangga merupakan simbiosis komensalisme karena...', ['Anggrek untung, pohon mangga rugi', 'Keduanya untung', 'Anggrek menumpang (untung), pohon mangga tidak rugi dan tidak untung', 'Keduanya mati'], 2, 'Anggrek hanya butuh tempat tinggi, tidak menyerap sari makanan mangga.', 'Untung - Netral.');
addQ(5, k5b2, 'Dalam rantai makanan: Padi -> Tikus -> Ular -> Elang. Tikus berkedudukan sebagai...', ['Produsen', 'Konsumen Tingkat 1', 'Konsumen Tingkat 2', 'Konsumen Puncak'], 1, 'Tikus memakan padi (produsen) secara langsung.', 'Pemakan pertama.');
addQ(5, k5b2, 'Pengurai (Dekomposer) bertugas menguraikan jasad makhluk hidup yang sudah mati menjadi zat hara. Contoh pengurai adalah...', ['Bakteri dan Jamur', 'Singa dan Harimau', 'Tikus dan Ular', 'Elang'], 0, 'Bakteri membusukkan bangkai hewan/daun mati di tanah.', 'Jamur mikroskopis.');
addQ(5, k5b2, 'Jika populasi ular (pemakan katak) menurun drastis, maka yang akan terjadi adalah...', ['Populasi belalang meningkat tajam', 'Populasi katak meledak (bertambah banyak)', 'Padi tumbuh subur', 'Katak ikut punah'], 1, 'Karena musuhnya (ular) hilang, katak bisa berkembang biak tanpa hambatan.', 'Musuhnya mati.');
addQ(5, k5b2, 'Burung jalak hinggap di punggung kerbau untuk memakan kutu. Ini adalah simbiosis...', ['Parasitisme', 'Komensalisme', 'Mutualisme', 'Predasi'], 2, 'Jalak kenyang, kerbau bebas kutu (sama-sama untung).', 'Menguntungkan keduanya.');
addQ(5, k5b2, 'Aliran energi dalam ekosistem bermula dari...', ['Matahari', 'Konsumen', 'Pengurai', 'Tanah'], 0, 'Matahari memberi energi ke produsen (tumbuhan) untuk fotosintesis.', 'Sumber utama bumi.');

const k5b3 = "Bab 3: Magnet, Listrik, dan Teknologi untuk Kehidupan";
addQ(5, k5b3, 'Gaya tarik magnet paling kuat berada di bagian...', ['Tengah magnet', 'Kutub-kutub magnet (Ujung)', 'Bawah magnet', 'Sisi samping'], 1, 'Kutub utara dan selatan memiliki medan terkuat.', 'Ujung-ujungnya.');
addQ(5, k5b3, 'Jika dua kutub magnet yang senama (Utara dengan Utara) didekatkan, maka akan...', ['Tarik-menarik', 'Tolak-menolak', 'Diam saja', 'Mengeluarkan api'], 1, 'Kutub sejenis selalu tolak-menolak.', 'Sama-sama U.');
addQ(5, k5b3, 'Cara membuat magnet dengan menggosokkan magnet tetap pada paku besi harus dilakukan dengan arah...', ['Bolak-balik', 'Acak', 'Searah (Satu arah saja)', 'Dipukul-pukul'], 2, 'Gosokan searah mengatur magnet elementer pada besi.', 'Jangan bolak-balik.');
addQ(5, k5b3, 'Rangkaian listrik di mana komponen (lampu) disusun sejajar dan bercabang disebut rangkaian...', ['Seri', 'Paralel', 'Campuran', 'Lurus'], 1, 'Pada paralel, jika satu lampu mati, yang lain tetap menyala.', 'Bercabang.');
addQ(5, k5b3, 'Kekurangan dari rangkaian listrik seri adalah...', ['Nyala lampu sangat terang', 'Kabelnya banyak', 'Jika satu lampu putus, semua lampu mati', 'Sangat boros biaya'], 2, 'Karena tidak bercabang, arus listrik akan terputus seluruhnya jika satu kabel putus.', 'Tergantung satu jalur.');
addQ(5, k5b3, 'Bahan yang tidak dapat menghantarkan arus listrik dengan baik (seperti plastik, kayu, karet) disebut...', ['Konduktor', 'Isolator', 'Generator', 'Radiator'], 1, 'Isolator melindungi kita dari sengatan listrik.', 'Isolasi.');
addQ(5, k5b3, 'Tembaga sering digunakan untuk kabel listrik karena tembaga merupakan bahan...', ['Isolator listrik yang baik', 'Konduktor listrik yang baik', 'Harganya paling murah', 'Lentur dan wangi'], 1, 'Tembaga menyalurkan listrik dengan sangat cepat tanpa banyak hambatan.', 'Konduktor.');
addQ(5, k5b3, 'Alat yang berfungsi memutus dan menyambung arus listrik di rumah adalah...', ['Sekring', 'Baterai', 'Sakelar (Switch)', 'Stopkontak'], 2, 'Sakelar kita pencet saat menyalakan/mematikan lampu dinding.', 'Tombol lampu.');
addQ(5, k5b3, 'Gaya magnet dapat menembus benda tipis non-magnetis, contohnya...', ['Baja tebal', 'Kertas atau kaca tipis', 'Pintu besi', 'Tembok beton'], 1, 'Magnet di bawah kertas bisa menggerakkan peniti di atas kertas.', 'Benda penghalang tipis.');
addQ(5, k5b3, 'Alat untuk mengetahui arah utara dan selatan yang menggunakan jarum magnet adalah...', ['Termometer', 'Barometer', 'Kompas', 'Stopwatch'], 2, 'Jarum kompas selalu menunjuk utara-selatan bumi.', 'Sering dibawa Pramuka.');

const k5b4 = "Bab 4: Bagian Tubuh dan Sistem Manusia";
addQ(5, k5b4, 'Pencernaan makanan secara mekanik (dengan bantuan gigi) dan kimiawi (dengan enzim) terjadi pertama kali di...', ['Lambung', 'Usus Halus', 'Mulut', 'Kerongkongan'], 2, 'Gigi mengunyah dan air liur mengandung enzim amilase.', 'Tempat masuknya makanan.');
addQ(5, k5b4, 'Gerak meremas-remas dinding kerongkongan untuk mendorong makanan masuk ke lambung disebut gerak...', ['Mekanik', 'Peristaltik', 'Refleks', 'Otonom'], 1, 'Gerak ini membuat makanan turun perlahan ke lambung.', 'Meremas-remas.');
addQ(5, k5b4, 'Penyerapan sari-sari makanan ke dalam aliran darah terjadi di...', ['Lambung', 'Usus Besar', 'Usus Halus', 'Hati'], 2, 'Usus halus memiliki jonjot untuk menyerap nutrisi.', 'Organ pencernaan terpanjang.');
addQ(5, k5b4, 'Fungsi utama usus besar adalah...', ['Menyerap sari makanan', 'Membunuh kuman', 'Menyerap kembali air sisa pencernaan (pembusukan)', 'Mengunyah makanan'], 2, 'Di usus besar feses dibentuk dan airnya diserap.', 'Tempat bakteri pembusuk E.Coli.');
addQ(5, k5b4, 'Udara pernapasan yang masuk ke hidung akan disaring kotorannya oleh...', ['Lendir dan bulu (rambut) hidung', 'Gigi', 'Pita suara', 'Paru-paru'], 0, 'Rambut hidung menyaring debu agar udara bersih.', 'Bulu hidung.');
addQ(5, k5b4, 'Pertukaran gas oksigen (O2) dan gas karbon dioksida (CO2) terjadi di dalam paru-paru, tepatnya pada...', ['Tenggorokan', 'Bronkus', 'Alveolus', 'Bronkiolus'], 2, 'Alveolus berbentuk gelembung udara kecil yang dikelilingi pembuluh darah.', 'Gelembung paru.');
addQ(5, k5b4, 'Enzim renin dan pepsin serta asam klorida (HCl) dihasilkan di organ...', ['Mulut', 'Hati', 'Lambung', 'Pankreas'], 2, 'Asam klorida membunuh kuman penyakit yang masuk bersama makanan.', 'Perut.');
addQ(5, k5b4, 'Bila kita jarang makan serat (sayur dan buah), kita bisa terkena gangguan pencernaan, yaitu...', ['Maag', 'Diare', 'Sembelit (Konstipasi) susah BAB', 'Tipes'], 2, 'Serat membantu melancarkan pembuangan sisa pencernaan di usus besar.', 'Susah buang air besar.');
addQ(5, k5b4, 'Penyakit peradangan pada saluran pernapasan cabang tenggorokan disebut...', ['Bronkitis', 'Asma', 'TBC', 'Maag'], 0, 'Cabang tenggorokan disebut bronkus.', 'Ada kata bronkus.');
addQ(5, k5b4, 'Asap rokok dan polusi kendaraan sangat berbahaya bagi kesehatan organ...', ['Lambung', 'Ginjal', 'Hati', 'Paru-paru (Sistem Pernapasan)'], 3, 'Asap merusak alveolus dan saluran napas.', 'Alat untuk bernapas.');

const k5b5 = "Bab 5: Usaha, Energi, dan Pesawat Sederhana";
addQ(5, k5b5, 'Segala alat bantu yang berguna untuk memudahkan pekerjaan manusia disebut...', ['Pesawat Rumit', 'Pesawat Terbang', 'Pesawat Sederhana', 'Mesin cuci'], 2, 'Gunting, palu, katrol adalah pesawat sederhana.', 'Alat bantu mekanik dasar.');
addQ(5, k5b5, 'Gunting, tang, dan linggis merupakan contoh dari pesawat sederhana jenis...', ['Tuas (Pengungkit)', 'Bidang miring', 'Katrol', 'Roda berporos'], 0, 'Tuas memiliki Titik Tumpu, Beban, dan Kuasa.', 'Alat cukit/jepit.');
addQ(5, k5b5, 'Alat untuk menaikkan drum minyak ke atas truk dengan papan yang dimiringkan menggunakan prinsip...', ['Tuas', 'Katrol', 'Bidang miring', 'Roda'], 2, 'Bidang miring mengurangi gaya angkat, tapi memperpanjang jarak lintasan.', 'Permukaan yang miring.');
addQ(5, k5b5, 'Roda yang tepinya beralur dan dilengkapi dengan tali disebut...', ['Tuas', 'Roda gigi', 'Katrol', 'Setir'], 2, 'Katrol sumur mengubah arah gaya tarik dari bawah ke bawah (menarik air).', 'Untuk timba sumur.');
addQ(5, k5b5, 'Pisau, kapak, dan sekrup merupakan modifikasi dari pesawat sederhana jenis...', ['Katrol', 'Tuas', 'Bidang Miring', 'Roda berporos'], 2, 'Ujung pisau yang tipis/tajam adalah dua bidang miring yang disatukan (baji).', 'Miring (tajam) untuk membelah.');
addQ(5, k5b5, 'Dalam tuas (pengungkit) golongan pertama, letak titik Tumpu (T) berada di...', ['Di antara Beban dan Kuasa', 'Di ujung dekat Beban', 'Di ujung dekat Kuasa', 'Tidak ada Tumpu'], 0, 'Gunting: Tumpunya di tengah (mur pengikat).', 'Tengah-tengah.');
addQ(5, k5b5, 'Gerobak pasir roda satu (lori) adalah contoh tuas golongan kedua. Titik Beban (pasir) berada di...', ['Ujung pegangan', 'Tengah antara Roda (Tumpu) dan Kuasa (tangan)', 'Depan roda', 'Bawah roda'], 1, 'Beban diletakkan di bak tengah.', 'Pasir di tengah.');
addQ(5, k5b5, 'Untuk mencabut paku yang menancap keras di kayu, alat yang paling tepat digunakan adalah...', ['Pisau', 'Gunting', 'Palu pencabut paku (Martil)', 'Katrol'], 2, 'Ujung palu berfungsi sebagai tuas golongan pertama.', 'Palu besi.');
addQ(5, k5b5, 'Tangga rumah dibuat berkelok (tidak tegak lurus) merupakan penerapan prinsip...', ['Katrol', 'Tuas', 'Bidang miring', 'Roda'], 2, 'Agar kita tidak terlalu berat mengangkat badan ke lantai atas.', 'Miring biar ringan naik.');
addQ(5, k5b5, 'Pesawat sederhana TIDAK menciptakan energi atau menghilangkan usaha, melainkan hanya...', ['Mempermudah dan mengubah arah gaya (memperingan kuasa)', 'Menghentikan waktu', 'Menciptakan listrik', 'Menghilangkan massa benda'], 0, 'Benda yang berat tetap berat, hanya gaya tarik kita yang terbantu.', 'Meringankan beban manusia.');

const k5b6 = "Bab 6: Bumi dan Perubahannya (Lapisan Bumi & Bencana Alam)";
addQ(5, k5b6, 'Struktur bumi yang paling luar, padat, tipis, dan menjadi tempat kita berpijak dinamakan...', ['Inti bumi dalam', 'Inti bumi luar', 'Mantel bumi (Selimut bumi)', 'Kerak bumi'], 3, 'Kerak bumi ibarat kulit tipis pada buah apel.', 'Paling luar.');
addQ(5, k5b6, 'Lapisan paling tebal yang berada di bawah kerak bumi dan berisi batuan panas kental/magma disebut...', ['Kerak benua', 'Inti luar', 'Mantel bumi', 'Kerak samudra'], 2, 'Mantel bumi sering disebut astenosfer.', 'Selimut tebal.');
addQ(5, k5b6, 'Bagian terdalam bumi yang suhunya sangat panas (mencapai ribuan derajat Celcius) dan berwujud padat-cair disebut...', ['Inti bumi (Core)', 'Kerak', 'Mantel', 'Lapisan ozon'], 0, 'Inti bumi terdiri dari nikel dan besi super panas.', 'Pusat (Core).');
addQ(5, k5b6, 'Gempa bumi yang diakibatkan oleh pergerakan/tumbukan lempeng-lempeng bumi di bawah lapisan kerak disebut...', ['Gempa vulkanik', 'Gempa runtuhan', 'Gempa tektonik', 'Gempa lautan'], 2, 'Indonesia rawan gempa tektonik karena berada di pertemuan 3 lempeng besar.', 'Pergeseran lempeng bumi.');
addQ(5, k5b6, 'Jika sedang berada di dalam gedung saat terjadi gempa yang cukup kuat, langkah terbaik untuk mitigasi awal adalah...', ['Melompat dari jendela', 'Berlindung di bawah meja yang kuat sambil melindungi kepala', 'Masuk ke lift', 'Diam mematung berdiri'], 1, 'Meja kuat akan melindungi kepala dari runtuhan atap.', 'Cari perlindungan terdekat.');
addQ(5, k5b6, 'Gempa yang berpusat di dasar lautan dangkal bisa memicu perpindahan volume air laut secara tiba-tiba membentuk gelombang raksasa ke pantai, yaitu...', ['Badai siklon', 'Erosi', 'Abrasi', 'Tsunami'], 3, 'Seperti musibah Aceh tahun 2004.', 'Gelombang laut raksasa.');
addQ(5, k5b6, 'Ciri utama sebelum terjadinya erupsi/meletusnya gunung berapi adalah...', ['Suhu di sekitar gunung tiba-tiba menjadi dingin beku', 'Sering terasa gempa vulkanik kecil, suhu mata air panas meningkat, hewan turun gunung', 'Matahari terbit dari barat', 'Hujan lebat terus menerus'], 1, 'Aktivitas magma di dalam menaikkan suhu gunung.', 'Hewan lari ke bawah gunung.');
addQ(5, k5b6, 'Penebangan hutan secara liar dan membuang sampah di sungai akan mengganggu siklus hidrologi (air) dan berpotensi memicu bencana...', ['Tsunami', 'Banjir dan Tanah Longsor', 'Gempa tektonik', 'Angin topan'], 1, 'Tanah tak ada penahan akar dan sungai tersumbat kotoran.', 'Air meluap dan tanah ambles.');
addQ(5, k5b6, 'Gunung berapi yang pernah meletus sangat dahsyat dan memengaruhi suhu global di dunia (Indonesia) adalah...', ['Gunung Bromo dan Merapi', 'Gunung Krakatau (1883) dan Tambora (1815)', 'Gunung Salak', 'Gunung Tangkuban Perahu'], 1, 'Ledakan Krakatau dan Tambora tercatat sejarah dunia karena abunya menutupi bumi.', 'Krakatau / Tambora.');
addQ(5, k5b6, 'Kewaspadaan dini masyarakat terhadap bencana alam dilakukan melalui edukasi dan latihan, hal ini dinamakan...', ['Vaksinasi', 'Navigasi', 'Mitigasi Bencana', 'Reboisasi'], 2, 'Mitigasi adalah upaya meminimalkan risiko jatuhnya korban.', 'Pencegahan/Latihan evakuasi.');

const k5b7 = "Bab 7: Planet dan Sistem Tata Surya";
addQ(5, k5b7, 'Pusat Tata Surya kita (Solar System) yang dikelilingi oleh delapan planet adalah...', ['Bulan', 'Bumi', 'Matahari', 'Bintang Sirius'], 2, 'Matahari adalah bintang induk yang gaya gravitasinya menahan planet-planet pada orbitnya.', 'Sang surya.');
addQ(5, k5b7, 'Planet terdekat dari Matahari, ukurannya paling kecil, dan sangat panas di siang hari adalah...', ['Mars', 'Merkurius', 'Venus', 'Bumi'], 1, 'Merkurius bergerak sangat cepat mengelilingi matahari karena orbitnya kecil.', 'M...');
addQ(5, k5b7, 'Planet yang dijuluki Bintang Fajar/Bintang Kejora karena sangat terang dan merupakan planet terpanas adalah...', ['Yupiter', 'Merkurius', 'Venus', 'Saturnus'], 2, 'Venus sangat panas karena efek rumah kaca dari gas karbondioksida di atmosfernya tebal.', 'Urutan kedua.');
addQ(5, k5b7, 'Planet terbesar dalam tata surya kita, berbentuk gas raksasa adalah...', ['Bumi', 'Uranus', 'Yupiter (Jupiter)', 'Saturnus'], 2, 'Ukurannya ribuan kali lipat bumi.', 'Raksasa gas.');
addQ(5, k5b7, 'Planet yang sangat indah karena memiliki cincin tebal yang terbuat dari es dan debu kosmik adalah...', ['Mars', 'Saturnus', 'Bumi', 'Neptunus'], 1, 'Saturnus planet paling ringan (bermassa jenis kecil).', 'Bercincin raksasa.');
addQ(5, k5b7, 'Perputaran Bumi pada porosnya yang memakan waktu 24 jam dinamakan...', ['Revolusi', 'Rotasi', 'Orbit', 'Satelit'], 1, 'Gerak gasing (berputar di tempat).', 'Menyebabkan pergantian hari.');
addQ(5, k5b7, 'Dampak/akibat dari Rotasi Bumi adalah...', ['Terjadinya siang dan malam secara bergantian', 'Pergantian 4 musim di negara Eropa', 'Tahun kabisat', 'Gerhana bulan'], 0, 'Sisi yang menghadap matahari menjadi siang, yang membelakangi malam.', 'Siang - Malam.');
addQ(5, k5b7, 'Gerakan Bumi mengelilingi Matahari pada orbit elips yang membutuhkan waktu sekitar 365,25 hari (1 tahun) dinamakan...', ['Rotasi', 'Tsunami', 'Revolusi', 'Gravitasi'], 2, 'Gerak mengitari objek induk.', 'Menentukan 1 tahun.');
addQ(5, k5b7, 'Satelit alami (pengiring) bagi planet Bumi adalah...', ['Matahari', 'Komet Halley', 'Bulan (Luna)', 'Satelit Palapa'], 2, 'Bulan berevolusi mengelilingi bumi tiap 29,5 hari.', 'Menyebabkan pasang surut laut.');
addQ(5, k5b7, 'Benda langit yang sering disebut bintang berekor (memiliki kepala terang dan ekor gas debu menjauhi matahari) adalah...', ['Meteoroid', 'Komet', 'Asteroid', 'Bulan'], 1, 'Komet Halley muncul tiap 76 tahun sekali.', 'Ekornya terang terbakar angin matahari.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 130 questions for IPA Kelas 4, 5!');
