const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 2,3 IPA just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'IPA' && q.classLevel >= 2 && q.classLevel <= 3));
const questions = db.questionBank;

let idCounter = 10000;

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

// =================== KELAS 2 ===================
const k2b1 = "Bab 1: Mengenal Bagian Tubuh Hewan dan Tumbuhan";
addQ(2, k2b1, 'Bagian tubuh ikan yang berfungsi untuk berenang adalah...', ['Insang', 'Sirip', 'Sisik', 'Mata'], 1, 'Sirip membantu ikan bergerak di dalam air.', 'Bagian yang bergerak-gerak di air.');
addQ(2, k2b1, 'Bagian tumbuhan yang berada di dalam tanah adalah...', ['Daun', 'Bunga', 'Akar', 'Batang'], 2, 'Akar menyerap air dari dalam tanah.', 'Di bawah tanah.');
addQ(2, k2b1, 'Burung terbang menggunakan...', ['Kaki', 'Sayap', 'Ekor', 'Paruh'], 1, 'Sayap mengepak untuk mengangkat tubuh burung di udara.', 'Bagian yang dikepakkan.');
addQ(2, k2b1, 'Kucing menggunakan ... untuk mencengkeram mangsa.', ['Ekor', 'Bulu', 'Kumis', 'Cakar'], 3, 'Kuku tajam pada kaki kucing disebut cakar.', 'Kuku tajam.');
addQ(2, k2b1, 'Fungsi daun pada tumbuhan adalah untuk...', ['Membuat makanan (fotosintesis)', 'Menyerap air', 'Menjadi buah', 'Berjalan'], 0, 'Daun seperti dapur tempat tumbuhan memasak makanan.', 'Warnanya hijau.');
addQ(2, k2b1, 'Hewan yang memiliki belalai panjang adalah...', ['Kucing', 'Sapi', 'Gajah', 'Jerapah'], 2, 'Gajah menggunakan belalainya untuk mengambil makanan dan air.', 'Hewan berbadan besar.');
addQ(2, k2b1, 'Bagian tumbuhan yang berwarna-warni dan indah disebut...', ['Batang', 'Akar', 'Bunga', 'Buah'], 2, 'Bunga menarik serangga untuk membantu penyerbukan.', 'Wanginya harum.');
addQ(2, k2b1, 'Paruh pada burung berfungsi untuk...', ['Berenang', 'Mengambil makanan', 'Melihat', 'Mendengar'], 1, 'Paruh adalah mulut burung.', 'Bagian mulut.');
addQ(2, k2b1, 'Pohon mangga memiliki batang yang bersifat...', ['Keras dan berkayu', 'Lunak dan berair', 'Berduri', 'Sangat pendek'], 0, 'Pohon besar memiliki batang berkayu yang kuat.', 'Sangat keras.');
addQ(2, k2b1, 'Buah pada tumbuhan berguna untuk melindungi...', ['Daun', 'Akar', 'Biji', 'Bunga'], 2, 'Di dalam buah biasanya terdapat biji untuk tumbuh lagi.', 'Ada di bagian dalam buah.');

const k2b2 = "Bab 2: Merawat Hewan dan Tumbuhan di Sekitarku";
addQ(2, k2b2, 'Hewan peliharaan harus diberi makan agar...', ['Tidak mati kelaparan', 'Cepat berlari', 'Bisa terbang', 'Menjadi pintar'], 0, 'Makhluk hidup butuh makan untuk bertahan hidup.', 'Butuh energi.');
addQ(2, k2b2, 'Kandang ayam yang kotor harus segera...', ['Dibiarkan', 'Dibersihkan', 'Dicat', 'Dibakar'], 1, 'Kandang bersih mencegah penyakit.', 'Disapu dan dicuci.');
addQ(2, k2b2, 'Tanaman yang layu biasanya karena kekurangan...', ['Pupuk', 'Sinar matahari', 'Air', 'Angin'], 2, 'Air sangat penting agar tanaman tidak kering/layu.', 'Disiram.');
addQ(2, k2b2, 'Agar tanaman tumbuh subur, selain disiram kita perlu memberinya...', ['Garam', 'Gula', 'Pupuk', 'Susu'], 2, 'Pupuk adalah vitamin/makanan tambahan bagi tanaman.', 'Sering dicampur tanah.');
addQ(2, k2b2, 'Ikan di akuarium membutuhkan air yang...', ['Keruh', 'Kotor', 'Bersih', 'Berbau'], 2, 'Air bersih membuat ikan sehat dan mudah bernapas.', 'Diganti berkala.');
addQ(2, k2b2, 'Tumbuhan membutuhkan sinar matahari untuk...', ['Membuat makanan', 'Tidur', 'Bermain', 'Bersembunyi'], 0, 'Sinar matahari membantu proses memasak makanan di daun.', 'Terang.');
addQ(2, k2b2, 'Jika memelihara kucing, kita harus rajin memandikannya agar...', ['Wangi dan bebas kutu', 'Bisa melompat tinggi', 'Suaranya keras', 'Cepat besar'], 0, 'Kucing bersih tidak mudah sakit gatal.', 'Sabun kucing.');
addQ(2, k2b2, 'Mencabut rumput liar di sekitar tanaman bertujuan agar...', ['Tanaman mati', 'Tanaman tidak terganggu pertumbuhannya', 'Rumput menjadi subur', 'Tanah menjadi keras'], 1, 'Rumput liar merebut makanan tanaman utama.', 'Rumput pengganggu.');
addQ(2, k2b2, 'Waktu yang paling baik untuk menyiram tanaman adalah...', ['Pagi atau sore hari', 'Siang hari saat panas terik', 'Tengah malam', 'Saat hujan deras'], 0, 'Menyiram saat terik membuat air cepat menguap dan daun bisa terbakar.', 'Saat matahari tidak terlalu terik.');
addQ(2, k2b2, 'Kewajiban kita terhadap hewan peliharaan adalah...', ['Menyiksanya', 'Membiarkannya lapar', 'Menyayangi dan merawatnya', 'Menjualnya semua'], 2, 'Menyayangi binatang adalah perbuatan terpuji.', 'Kasih sayang.');

const k2b3 = "Bab 3: Mengenal Wujud Benda";
addQ(2, k2b3, 'Batu, meja, dan pensil termasuk benda...', ['Cair', 'Gas', 'Padat', 'Lunak'], 2, 'Benda padat memiliki bentuk yang tetap.', 'Keras.');
addQ(2, k2b3, 'Benda yang bentuknya selalu berubah mengikuti wadahnya adalah...', ['Padat', 'Cair', 'Gas', 'Keras'], 1, 'Air di gelas berbentuk gelas, di botol berbentuk botol.', 'Seperti air.');
addQ(2, k2b3, 'Asap knalpot dan udara di dalam balon termasuk benda...', ['Gas', 'Padat', 'Cair', 'Keras'], 0, 'Gas mengisi ruangan dan bentuknya berubah-ubah.', 'Tidak bisa dipegang tapi dirasakan.');
addQ(2, k2b3, 'Sifat benda padat adalah...', ['Bentuknya tetap', 'Bentuknya berubah-ubah', 'Mengalir dari tempat tinggi', 'Tidak bisa dilihat'], 0, 'Pensil dipindah ke mangkuk bentuknya tetap pensil.', 'Tidak berubah.');
addQ(2, k2b3, 'Contoh benda cair yang sering kita minum adalah...', ['Kaca', 'Kayu', 'Air putih', 'Asap'], 2, 'Air bisa diminum dan mengalir.', 'Segar.');
addQ(2, k2b3, 'Saat ditiup, balon menjadi besar karena terisi...', ['Air', 'Pasir', 'Udara (Gas)', 'Kelereng'], 2, 'Udara dari mulut kita adalah benda gas.', 'Yang kita hembuskan.');
addQ(2, k2b3, 'Benda cair selalu mengalir ke tempat yang lebih...', ['Tinggi', 'Rendah', 'Terang', 'Gelap'], 1, 'Air sungai mengalir dari gunung ke laut (bawah).', 'Sifat gravitasi air.');
addQ(2, k2b3, 'Kecap dan sirup termasuk contoh wujud benda...', ['Gas', 'Padat', 'Cair', 'Keras'], 2, 'Kecap dan sirup bisa dituang.', 'Bisa mengalir.');
addQ(2, k2b3, 'Benda padat yang lunak dan bisa dibentuk dengan tangan adalah...', ['Batu', 'Besi', 'Plastisin / Malam', 'Kaca'], 2, 'Plastisin adalah benda padat yang empuk.', 'Mainan lilin.');
addQ(2, k2b3, 'Gas elpiji di dapur digunakan Ibu untuk...', ['Mencuci baju', 'Menyalakan kompor', 'Mandi', 'Menyiram tanaman'], 1, 'Gas elpiji adalah bahan bakar api.', 'Untuk memasak.');

const k2b4 = "Bab 4: Sumber Energi di Sekitarku";
addQ(2, k2b4, 'Sumber energi panas dan cahaya terbesar bagi bumi adalah...', ['Lampu', 'Bulan', 'Matahari', 'Bintang'], 2, 'Matahari menyinari bumi setiap hari.', 'Muncul pagi hari.');
addQ(2, k2b4, 'Manusia mendapatkan energi untuk beraktivitas dari...', ['Tidur saja', 'Makan dan minum', 'Bermain', 'Menonton TV'], 1, 'Makanan memberi tenaga (energi).', 'Nasi dan lauk pauk.');
addQ(2, k2b4, 'Energi dari matahari dapat dimanfaatkan ibu untuk...', ['Membekukan es', 'Menjemur pakaian agar kering', 'Menyalakan TV', 'Menyirami tanaman'], 1, 'Panas matahari menguapkan air di baju.', 'Baju basah jadi kering.');
addQ(2, k2b4, 'Kincir angin dapat berputar karena adanya energi...', ['Matahari', 'Air', 'Angin', 'Listrik'], 2, 'Udara yang bergerak disebut angin.', 'Tiupan udara.');
addQ(2, k2b4, 'Lampu di rumah kita menyala menggunakan energi...', ['Kinetik', 'Listrik', 'Kimia', 'Otot'], 1, 'Aliran listrik membuat barang elektronik menyala.', 'Dari stopkontak.');
addQ(2, k2b4, 'Saat kita merasa kedinginan, berjemur di bawah sinar matahari membuat tubuh terasa...', ['Lebih dingin', 'Basah', 'Hangat', 'Sakit'], 2, 'Matahari memancarkan energi panas.', 'Suhu naik.');
addQ(2, k2b4, 'Tumbuhan membutuhkan cahaya matahari untuk melakukan...', ['Tidur', 'Fotosintesis', 'Berenang', 'Melompat'], 1, 'Proses memasak makanan pada tumbuhan disebut fotosintesis.', 'Masak makanan.');
addQ(2, k2b4, 'Energi air yang mengalir deras bisa dimanfaatkan untuk...', ['Memutar kincir air', 'Memasak nasi', 'Menerbangkan layang-layang', 'Membakar sampah'], 0, 'Aliran air memiliki energi gerak (mendorong).', 'Sering ada di sungai.');
addQ(2, k2b4, 'Baterai pada mainan mobil-mobilan berfungsi sebagai sumber...', ['Air', 'Api', 'Energi', 'Suara'], 2, 'Baterai menyimpan energi kimia yang diubah jadi listrik.', 'Sumber tenaga.');
addQ(2, k2b4, 'Energi dari otot digunakan saat kita...', ['Menonton televisi', 'Tidur lelap', 'Membaca buku', 'Mengayuh sepeda'], 3, 'Kaki kita bergerak kuat berkat energi otot.', 'Bergerak aktif.');

const k2b5 = "Bab 5: Lingkungan Sehat dan Tidak Sehat";
addQ(2, k2b5, 'Ciri lingkungan rumah yang sehat adalah...', ['Banyak lalat', 'Udaranya segar dan bersih', 'Sampah berserakan', 'Selokan mampet'], 1, 'Lingkungan bersih membuat udara segar bebas polusi.', 'Nyaman dihirup.');
addQ(2, k2b5, 'Lingkungan kotor dapat menyebabkan kita mudah...', ['Kuat', 'Sehat', 'Sakit', 'Pintar'], 2, 'Kuman dan bakteri suka tempat kotor.', 'Harus ke dokter.');
addQ(2, k2b5, 'Jika selokan mampet oleh sampah, saat hujan lebat akan terjadi...', ['Gempa', 'Banjir', 'Angin ribut', 'Tsunami'], 1, 'Air tidak bisa mengalir sehingga meluap.', 'Air menggenang.');
addQ(2, k2b5, 'Cara menjaga kebersihan kelas adalah dengan melaksanakan...', ['Tidur siang', 'Piket kelas rutin', 'Jajan sembarangan', 'Membolos'], 1, 'Tugas menyapu dan mengepel bergantian.', 'Jadwal kebersihan.');
addQ(2, k2b5, 'Air selokan yang hitam dan bau merupakan ciri lingkungan yang...', ['Sehat', 'Asri', 'Tidak Sehat', 'Bersih'], 2, 'Bau busuk menandakan banyak bakteri penyakit.', 'Buruk bagi kesehatan.');
addQ(2, k2b5, 'Sampah sebaiknya dibuang ke...', ['Sungai', 'Tempat sampah', 'Halaman tetangga', 'Jalan raya'], 1, 'Tempat penampungan khusus kotoran.', 'Tong.');
addQ(2, k2b5, 'Banyaknya pepohonan di sekitar rumah membuat udara terasa...', ['Panas', 'Pengap', 'Sejuk', 'Kering'], 2, 'Pohon menghasilkan oksigen yang segar.', 'Dingin dan nyaman.');
addQ(2, k2b5, 'Lalat sering hinggap di tempat yang kotor dan menularkan penyakit...', ['Flu', 'Sakit mata', 'Sakit perut (diare)', 'Sakit gigi'], 2, 'Lalat membawa kuman ke makanan kita.', 'Gangguan pencernaan.');
addQ(2, k2b5, 'Membakar sampah plastik di halaman rumah akan menyebabkan polusi...', ['Air', 'Udara', 'Tanah', 'Suara'], 1, 'Asap beracun akan terbang ke atas.', 'Membuat batuk.');
addQ(2, k2b5, 'Air minum yang sehat harus dimasak sampai...', ['Hangat', 'Mendidih', 'Berasap', 'Dingin'], 1, 'Suhu 100 derajat Celcius membunuh kuman.', 'Bergelembung-gelembung panas.');

const k2b6 = "Bab 6: Perubahan Wujud Benda";
addQ(2, k2b6, 'Es batu yang diletakkan di ruangan terbuka lama-kelamaan akan...', ['Membeku', 'Mencair', 'Menguap', 'Menyublim'], 1, 'Benda padat berubah menjadi air (cair).', 'Berubah jadi air.');
addQ(2, k2b6, 'Peristiwa perubahan wujud dari padat menjadi cair disebut...', ['Membeku', 'Mengembun', 'Mencair', 'Menguap'], 2, 'Es krim yang kepanasan akan mencair.', 'Lumer.');
addQ(2, k2b6, 'Air yang dimasukkan ke dalam freezer (kulkas) akan mengalami peristiwa...', ['Mencair', 'Menguap', 'Membeku', 'Mengembun'], 2, 'Benda cair yang didinginkan akan menjadi padat.', 'Menjadi es.');
addQ(2, k2b6, 'Ibu menjemur baju basah di bawah terik matahari. Air pada baju tersebut akan...', ['Membeku', 'Mencair', 'Menguap', 'Menyublim'], 2, 'Air berubah menjadi uap gas karena panas.', 'Naik ke udara.');
addQ(2, k2b6, 'Peristiwa air mendidih menghasilkan uap panas disebut...', ['Menguap', 'Membeku', 'Mencair', 'Mengembun'], 0, 'Perubahan cair menjadi gas.', 'Asap dari panci.');
addQ(2, k2b6, 'Lilin yang dinyalakan perlahan-lahan akan pendek karena...', ['Mencair karena panas api', 'Membeku karena angin', 'Dimakan tikus', 'Menguap ke udara'], 0, 'Lilin padat akan meleleh jika terkena panas.', 'Meleleh.');
addQ(2, k2b6, 'Agar cokelat cair cepat menjadi padat, kita bisa menaruhnya di...', ['Oven', 'Atas kompor', 'Kulkas (Freezer)', 'Bawah sinar matahari'], 2, 'Suhu dingin membekukan benda cair.', 'Tempat yang dingin.');
addQ(2, k2b6, 'Mencair terjadi karena benda menerima...', ['Suhu dingin', 'Suhu Panas', 'Angin', 'Air'], 1, 'Panas membuat es meleleh.', 'Api atau matahari.');
addQ(2, k2b6, 'Benda padat yang bisa mencair jika dipanaskan adalah...', ['Batu', 'Kayu', 'Mentega', 'Kain'], 2, 'Mentega akan leleh di penggorengan panas.', 'Sering untuk memasak roti.');
addQ(2, k2b6, 'Air hujan yang turun dari awan asalnya dari peristiwa ... air laut.', ['Pembekuan', 'Penguapan', 'Pencairan', 'Penyubliman'], 1, 'Air laut menguap jadi awan karena panas matahari.', 'Uap naik ke langit.');


// =================== KELAS 3 ===================
const k3b1 = "Bab 1: Pertumbuhan dan Perkembangan Makhluk Hidup";
addQ(3, k3b1, 'Salah satu ciri makhluk hidup adalah bernapas. Alat pernapasan pada ikan adalah...', ['Paru-paru', 'Insang', 'Kulit', 'Trakea'], 1, 'Insang berfungsi menyaring oksigen di dalam air.', 'Ada di bagian samping kepala ikan.');
addQ(3, k3b1, 'Katak dewasa berkembang biak dengan cara...', ['Bertelur', 'Melahirkan', 'Membelah diri', 'Beranak'], 0, 'Telur katak biasanya berada di air.', 'Telur (ovipar).');
addQ(3, k3b1, 'Pertumbuhan manusia ditandai dengan bertambahnya...', ['Uang dan harta', 'Tinggi dan berat badan', 'Jumlah rumah', 'Banyak mainan'], 1, 'Tubuh semakin besar sejak bayi hingga dewasa.', 'Badan makin besar.');
addQ(3, k3b1, 'Daur hidup kupu-kupu setelah fase ulat (larva) adalah...', ['Telur', 'Kupu-kupu dewasa', 'Kepompong (Pupa)', 'Nimfa'], 2, 'Ulat akan berpuasa dan membungkus diri menjadi kepompong.', 'Bergantung di daun.');
addQ(3, k3b1, 'Tumbuhan berkembang biak secara alami dari biji. Bagian yang pertama kali tumbuh dari biji adalah...', ['Akar', 'Bunga', 'Daun', 'Buah'], 0, 'Akar tumbuh ke bawah mencari air.', 'Masuk ke tanah.');
addQ(3, k3b1, 'Manusia membutuhkan oksigen untuk bernapas yang dihasilkan oleh...', ['Hewan', 'Pabrik', 'Tumbuhan hijau', 'Tanah'], 2, 'Proses fotosintesis menghasilkan oksigen.', 'Pohon.');
addQ(3, k3b1, 'Tumbuhan putri malu jika disentuh akan mengatup. Ini membuktikan bahwa makhluk hidup...', ['Peka terhadap rangsangan', 'Berkembang biak', 'Bernapas', 'Makan'], 0, 'Sentuhan adalah bentuk rangsangan dari luar.', 'Merespons sentuhan.');
addQ(3, k3b1, 'Pertumbuhan kucing diawali dari bayi kucing (anak kucing) yang terlahir dengan cara...', ['Bertelur', 'Melahirkan (Vivipar)', 'Membelah diri', 'Tunas'], 1, 'Kucing menyusui anaknya.', 'Beranak.');
addQ(3, k3b1, 'Nyamuk dapat menyebabkan penyakit demam berdarah. Nyamuk berkembang biak di...', ['Tanah kering', 'Air yang menggenang', 'Pasir', 'Daun kering'], 1, 'Genangan air adalah tempat ideal telur nyamuk menetas jadi jentik.', 'Air bak mandi.');
addQ(3, k3b1, 'Zat hijau daun yang membantu tumbuhan memasak makanan disebut...', ['Klorofil', 'Hemoglobin', 'Karbon dioksida', 'Oksigen'], 0, 'Klorofil menangkap sinar matahari.', 'Zat hijau.');

const k3b2 = "Bab 2: Menyayangi Hewan dan Tumbuhan";
addQ(3, k3b2, 'Hewan langka di Indonesia yang bentuknya seperti kadal raksasa adalah...', ['Orang utan', 'Komodo', 'Harimau', 'Gajah'], 1, 'Komodo hanya ada di Pulau Komodo, NTT.', 'Kadal purba besar.');
addQ(3, k3b2, 'Tujuan mendirikan Taman Nasional atau Suaka Margasatwa adalah...', ['Tempat berburu hewan', 'Melindungi hewan langka agar tidak punah', 'Tempat memotong kayu', 'Memelihara sapi'], 1, 'Pemerintah melindungi habitat asli satwa liar.', 'Supaya tidak punah.');
addQ(3, k3b2, 'Jika menemukan anak burung jatuh dari sarangnya, sebaiknya kita...', ['Membiarkannya', 'Membunuhnya', 'Mengembalikannya ke sarang jika memungkinkan', 'Menjualnya'], 2, 'Menolong satwa yang kesulitan adalah wujud kasih sayang.', 'Kembalikan ke induknya.');
addQ(3, k3b2, 'Tumbuhan langka khas Indonesia yang bunganya sangat besar dan berbau busuk adalah...', ['Anggrek', 'Bunga Mawar', 'Bunga Rafflesia Arnoldii', 'Bunga Teratai'], 2, 'Rafflesia Arnoldii disebut juga padma raksasa.', 'Bunga bangkai besar.');
addQ(3, k3b2, 'Menebang pohon secara liar di hutan dapat menyebabkan bencana...', ['Banjir dan Longsor', 'Tsunami', 'Gunung meletus', 'Gempa bumi'], 0, 'Akar pohon tidak ada lagi untuk menyerap air hujan.', 'Hutan gundul.');
addQ(3, k3b2, 'Salah satu kewajiban kita terhadap lingkungan sekitar adalah...', ['Membuang sampah ke sungai', 'Melakukan reboisasi (penanaman kembali)', 'Membakar hutan', 'Menembak burung liar'], 1, 'Menanam pohon menjaga kelestarian alam.', 'Penghijauan.');
addQ(3, k3b2, 'Menyayangi binatang bisa dilakukan dengan cara...', ['Memukulnya', 'Menyediakan makanan dan minuman yang cukup', 'Mengurungnya tanpa makan', 'Mengganggunya saat tidur'], 1, 'Kebutuhan dasar hewan harus dipenuhi jika dipelihara.', 'Beri makan.');
addQ(3, k3b2, 'Bagian dari gajah yang sering diburu oleh manusia secara ilegal adalah...', ['Dagingnya', 'Ekornya', 'Gadingnya', 'Kulitnya'], 2, 'Gading gajah mahal namun memburunya melanggar hukum.', 'Gigi seri yang panjang.');
addQ(3, k3b2, 'Apa akibatnya jika banyak sampah plastik berserakan di laut?', ['Pemandangan jadi indah', 'Banyak ikan akan mati memakan plastik', 'Ikan menjadi gemuk', 'Laut menjadi dangkal'], 1, 'Penyu sering mengira plastik adalah ubur-ubur.', 'Berbahaya bagi satwa.');
addQ(3, k3b2, 'Peringatan Hari Menanam Pohon Indonesia bertujuan agar masyarakat...', ['Rajin menebang pohon', 'Sadar akan pentingnya kelestarian hutan', 'Bisa berjualan kayu', 'Membakar sampah'], 1, 'Pohon penting bagi kehidupan bumi.', 'Cinta lingkungan.');

const k3b3 = "Bab 3: Benda dan Sifatnya";
addQ(3, k3b3, 'Sifat benda cair adalah volumenya ... tetapi bentuknya berubah-ubah.', ['Berubah', 'Tetap', 'Bertambah', 'Berkurang'], 1, '1 liter air di botol jika dituang ke panci tetap 1 liter.', 'Ukurannya tetap sama.');
addQ(3, k3b3, 'Benda yang memiliki massa paling besar (paling berat) jika ukurannya sama adalah...', ['Kapas', 'Busa', 'Besi', 'Plastik'], 2, 'Besi memiliki kerapatan massa yang sangat tinggi.', 'Sangat padat.');
addQ(3, k3b3, 'Peristiwa perubahan wujud gas menjadi cair disebut...', ['Menguap', 'Mengembun', 'Membeku', 'Menyublim'], 1, 'Titik-titik air di luar gelas es adalah contoh pengembunan.', 'Titik air pagi hari.');
addQ(3, k3b3, 'Kapur barus (kamper) di lemari pakaian lama-lama habis. Peristiwa ini disebut...', ['Menyublim (Padat ke Gas)', 'Mencair', 'Membeku', 'Menguap'], 0, 'Kapur barus berubah jadi gas yang wangi tanpa menjadi cair dulu.', 'Padat jadi gas.');
addQ(3, k3b3, 'Volume sebuah benda adalah ukuran...', ['Panjangnya saja', 'Beratnya', 'Ruang yang ditempatinya', 'Warnanya'], 2, 'Volume adalah isi atau kapasitas tiga dimensi benda.', 'Isi benda.');
addQ(3, k3b3, 'Ban sepeda dipompa agar keras. Benda yang dimasukkan ke dalam ban adalah...', ['Air', 'Gas (Udara)', 'Besi', 'Minyak'], 1, 'Udara mengisi ruang di dalam ban.', 'Ditiupkan pompa.');
addQ(3, k3b3, 'Embun di daun pada pagi hari berasal dari...', ['Uap air di udara yang mendingin (Mengembun)', 'Hujan semalam', 'Air yang keluar dari daun', 'Disiram orang'], 0, 'Udara dingin malam hari mengubah uap air menjadi titik cair.', 'Pengembunan uap.');
addQ(3, k3b3, 'Kertas dan kayu memiliki sifat mudah...', ['Mencair', 'Menyublim', 'Terbakar', 'Mengembun'], 2, 'Kayu adalah bahan bakar padat yang mudah menyala.', 'Bisa jadi abu.');
addQ(3, k3b3, 'Benda padat yang sifatnya lentur dan dapat ditarik kembali ke bentuk semula adalah...', ['Batu', 'Kaca', 'Karet', 'Kayu'], 2, 'Karet bersifat elastis.', 'Gelang karet.');
addQ(3, k3b3, 'Untuk mengetahui massa benda kita dapat mengukurnya menggunakan...', ['Penggaris', 'Termometer', 'Timbangan / Neraca', 'Gelas ukur'], 2, 'Timbangan membandingkan massa/berat.', 'Menimbang berat.');

const k3b4 = "Bab 4: Kewajiban dan Hak dalam Merawat Energi";
addQ(3, k3b4, 'Matahari adalah contoh sumber energi...', ['Tak Terbarukan', 'Fosil', 'Alternatif (Terbarukan)', 'Minyak bumi'], 2, 'Sinar matahari tidak akan pernah habis digunakan.', 'Selalu ada setiap hari.');
addQ(3, k3b4, 'Minyak bumi dan batu bara disebut energi tak terbarukan karena...', ['Jumlahnya sangat melimpah', 'Bisa dibuat pabrik', 'Akan habis jika terus dipakai dan lama terbentuknya', 'Tidak berguna'], 2, 'Butuh jutaan tahun untuk membentuk minyak bumi.', 'Bisa habis.');
addQ(3, k3b4, 'Menghemat energi listrik di siang hari dapat dilakukan dengan...', ['Menyalakan AC 24 jam', 'Mematikan lampu dan membuka jendela', 'Menonton TV seharian', 'Bermain game seharian'], 1, 'Cahaya matahari cukup menerangi ruangan siang hari.', 'Gunakan cahaya alami.');
addQ(3, k3b4, 'Menggunakan sepeda untuk pergi ke tempat dekat adalah wujud penghematan energi...', ['Listrik', 'Cahaya', 'Bahan Bakar Minyak (Bensin)', 'Angin'], 2, 'Sepeda tidak butuh bensin.', 'Mengurangi pemakaian bensin.');
addQ(3, k3b4, 'Kita berhak menggunakan air bersih, namun kewajiban kita adalah...', ['Menghambur-hamburkannya', 'Membiarkan kran terbuka', 'Menutup kran jika tidak dipakai', 'Mencemari sungai'], 2, 'Hemat air adalah kewajiban bersama.', 'Jangan boros.');
addQ(3, k3b4, 'Panel surya (solar cell) digunakan untuk mengubah energi cahaya matahari menjadi energi...', ['Gerak', 'Listrik', 'Otot', 'Bunyi'], 1, 'Listrik gratis dari matahari.', 'Sering ada di atap rumah.');
addQ(3, k3b4, 'Kipas angin berfungsi mengubah energi listrik menjadi energi...', ['Cahaya', 'Gerak', 'Kimia', 'Panas'], 1, 'Baling-baling kipas bergerak menghasilkan angin.', 'Baling-baling berputar.');
addQ(3, k3b4, 'Setrika baju memanfaatkan perubahan energi listrik menjadi energi...', ['Panas', 'Bunyi', 'Gerak', 'Cahaya'], 0, 'Panas melicinkan pakaian yang kusut.', 'Menyetrika baju.');
addQ(3, k3b4, 'Sumber energi alternatif dari kotoran hewan ternak disebut...', ['Biogas', 'Biodiesel', 'Panas bumi', 'Minyak tanah'], 0, 'Gas metana dari kotoran sapi bisa untuk kompor.', 'Gas alami dari hewan.');
addQ(3, k3b4, 'Pentingnya menghemat energi agar...', ['Biaya mahal', 'Energi cepat habis', 'Generasi masa depan (anak cucu) masih bisa menikmati energi', 'Listrik mati'], 2, 'Cadangan minyak bumi semakin menipis.', 'Untuk masa depan.');

const k3b5 = "Bab 5: Cuaca, Musim, dan Pengaruhnya bagi Manusia";
addQ(3, k3b5, 'Keadaan udara di suatu tempat dalam waktu singkat disebut...', ['Iklim', 'Musim', 'Cuaca', 'Gempa'], 2, 'Cuaca bisa berubah-ubah dari pagi ke siang.', 'Hari ini hujan/cerah.');
addQ(3, k3b5, 'Tanda-tanda cuaca akan hujan biasanya langit tampak...', ['Biru cerah', 'Mendung (awan hitam/abu-abu)', 'Penuh bintang', 'Merah terang'], 1, 'Awan mendung menyimpan banyak titik air.', 'Gelap.');
addQ(3, k3b5, 'Indonesia memiliki dua musim yaitu musim...', ['Gugur dan Semi', 'Salju dan Panas', 'Kemarau dan Hujan', 'Gugur dan Hujan'], 2, 'Indonesia beriklim tropis.', 'Hanya dua musim.');
addQ(3, k3b5, 'Pakaian yang cocok dipakai saat musim hujan (udara dingin) berbahan...', ['Tipis dan menyerap keringat', 'Tebal dan hangat (wol/jaket)', 'Plastik transparan', 'Sutra'], 1, 'Pakaian tebal menjaga suhu tubuh.', 'Baju dingin.');
addQ(3, k3b5, 'Nelayan tradisional biasanya tidak pergi melaut jika cuaca sedang...', ['Cerah', 'Berangin kencang / badai', 'Bulan purnama', 'Gerimis kecil'], 1, 'Badai dan ombak tinggi sangat berbahaya bagi kapal nelayan.', 'Angin ribut.');
addQ(3, k3b5, 'Saat cuaca cerah dan terik, petani biasanya memanfaatkan panas matahari untuk...', ['Memancing', 'Menjemur padi/gabah', 'Tidur', 'Menanam pohon'], 1, 'Padi harus kering sebelum ditumbuk menjadi beras.', 'Proses pengeringan.');
addQ(3, k3b5, 'Ilmu yang mempelajari tentang cuaca dinamakan...', ['Meteorologi', 'Biologi', 'Sejarah', 'Astronomi'], 0, 'BMKG adalah badan pemantau cuaca.', 'Berhubungan dengan atmosfer.');
addQ(3, k3b5, 'Pada musim kemarau panjang sering terjadi bencana...', ['Banjir', 'Kekeringan dan krisis air bersih', 'Tsunami', 'Tanah longsor'], 1, 'Hujan jarang turun membuat sumur kering.', 'Air susah didapat.');
addQ(3, k3b5, 'Jika langit ditutupi banyak awan putih tebal sehingga matahari terhalang, disebut cuaca...', ['Cerah', 'Berawan', 'Berangin', 'Hujan badai'], 1, 'Cuaca berawan sering terasa teduh.', 'Ada awan menutupi.');
addQ(3, k3b5, 'Simbol cuaca di televisi berupa gambar matahari yang tertutup awan hitam bergaris air menunjukkan...', ['Akan cerah', 'Hujan ringan/lebat', 'Salju', 'Angin topan'], 1, 'Garis air menandakan rintik hujan turun.', 'Mendung turun air.');

const k3b6 = "Bab 6: Kenampakan Permukaan Bumi dan Benda Langit";
addQ(3, k3b6, 'Bagian permukaan bumi yang menjulang tinggi menyerupai kerucut disebut...', ['Lembah', 'Dataran rendah', 'Gunung', 'Danau'], 2, 'Gunung bisa meletus jika aktif.', 'Sangat tinggi.');
addQ(3, k3b6, 'Cekungan besar di daratan yang berisi air tawar disebut...', ['Sungai', 'Danau', 'Laut', 'Selat'], 1, 'Danau Toba adalah danau vulkanik besar di Sumatera.', 'Genangan air sangat luas di darat.');
addQ(3, k3b6, 'Kumpulan air asin yang sangat luas memisahkan benua atau pulau adalah...', ['Sungai', 'Danau', 'Laut / Samudra', 'Rawa'], 2, 'Air laut rasanya asin.', 'Tempat ikan hiu dan paus.');
addQ(3, k3b6, 'Matahari terbit dari arah...', ['Barat', 'Timur', 'Utara', 'Selatan'], 1, 'Pagi hari matahari muncul di timur.', 'Arah timur.');
addQ(3, k3b6, 'Benda langit yang memancarkan cahayanya sendiri dan terlihat berkedip di malam hari adalah...', ['Bulan', 'Bintang', 'Planet', 'Satelit'], 1, 'Matahari kita juga termasuk sebuah bintang.', 'Sangat banyak di langit malam.');
addQ(3, k3b6, 'Bulan tampak bercahaya di malam hari karena...', ['Punya api sendiri', 'Memantulkan cahaya matahari', 'Baterainya penuh', 'Diisi lampu'], 1, 'Bulan tidak punya cahaya sendiri.', 'Cahaya pantulan.');
addQ(3, k3b6, 'Permukaan bumi terdiri dari dua bagian besar yaitu...', ['Utara dan Selatan', 'Daratan dan Perairan', 'Gunung dan Bukit', 'Kota dan Desa'], 1, 'Darat tempat kita tinggal, perairan untuk lautan.', 'Ada air dan tanah.');
addQ(3, k3b6, 'Daerah daratan yang datar dan dekat dengan pantai disebut...', ['Gunung', 'Dataran tinggi', 'Dataran rendah', 'Bukit'], 2, 'Dataran rendah cocok untuk perumahan dan sawah.', 'Ketinggian hampir sama dengan laut.');
addQ(3, k3b6, 'Bentuk bumi kita adalah...', ['Datar seperti meja', 'Persegi', 'Bulat pepat (sferoid)', 'Segitiga'], 2, 'Bumi bulat agak lonjong.', 'Seperti bola.');
addQ(3, k3b6, 'Bintang yang posisinya paling dekat dengan bumi sehingga terlihat paling besar adalah...', ['Bulan', 'Matahari', 'Bintang Sirius', 'Planet Mars'], 1, 'Matahari adalah pusat tata surya dan merupakan sebuah bintang.', 'Bintang siang hari.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 120 questions for IPA Kelas 2, 3!');
