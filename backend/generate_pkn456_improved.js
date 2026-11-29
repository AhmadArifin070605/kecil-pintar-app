const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 4, 5, 6 PPKN
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'PPKN' && q.classLevel >= 4 && q.classLevel <= 6));
const questions = db.questionBank;

let idCounter = 9000;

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

// ===================== KELAS 4 =====================
const k4b1 = "Bab 1: Aku Anak yang Berpancasila";
addQ(4, k4b1, 'Sikap saling menyayangi sesama teman mencerminkan pengamalan Pancasila sila ke...', ['Satu', 'Dua', 'Tiga', 'Lima'], 1, 'Kemanusiaan yang adil dan beradab mengajarkan kasih sayang antar manusia.', 'Sila kedua.');
addQ(4, k4b1, 'Menghormati teman yang sedang berpuasa sesuai dengan nilai Pancasila sila ke...', ['Pertama', 'Kedua', 'Ketiga', 'Keempat'], 0, 'Ketuhanan Yang Maha Esa mengajarkan toleransi beragama.', 'Berhubungan dengan agama.');
addQ(4, k4b1, 'Memilih ketua kelas melalui voting/musyawarah adalah contoh penerapan sila ke...', ['Satu', 'Dua', 'Tiga', 'Empat'], 3, 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan.', 'Sila berlambang Kepala Banteng.');
addQ(4, k4b1, 'Perilaku yang bertentangan dengan sila ketiga (Persatuan Indonesia) adalah...', ['Bekerja sama', 'Ikut upacara', 'Mengejek suku lain', 'Mempelajari tarian daerah'], 2, 'Mengejek suku lain dapat memecah belah persatuan.', 'Tindakan yang merusak persaudaraan.');
addQ(4, k4b1, 'Sikap adil terhadap semua teman tanpa membeda-bedakan sesuai dengan sila ke...', ['Satu', 'Tiga', 'Empat', 'Lima'], 3, 'Keadilan sosial bagi seluruh rakyat Indonesia.', 'Sila kelima.');
addQ(4, k4b1, 'Tidak memaksakan kehendak kepada orang lain saat berdiskusi adalah cerminan dari sila...', ['Kedua', 'Ketiga', 'Keempat', 'Kelima'], 2, 'Musyawarah menghargai pendapat setiap orang.', 'Sila Keempat.');
addQ(4, k4b1, 'Bangga memakai pakaian batik merupakan pengamalan Pancasila sila ke...', ['Pertama', 'Ketiga', 'Keempat', 'Kelima'], 1, 'Mencintai produk dan budaya dalam negeri adalah wujud persatuan bangsa.', 'Persatuan Indonesia.');
addQ(4, k4b1, 'Bergotong royong membersihkan kelas bersama teman-teman mencerminkan sila...', ['Satu', 'Dua', 'Tiga', 'Lima'], 3, 'Gotong royong untuk kepentingan bersama terkait dengan keadilan sosial (Sila 5).', 'Bekerja bersama demi kebaikan bersama.');
addQ(4, k4b1, 'Menjenguk teman yang sedang sakit di rumah sakit merupakan pengamalan sila...', ['Pertama', 'Kedua', 'Ketiga', 'Keempat'], 1, 'Bentuk rasa peduli dan kemanusiaan.', 'Kemanusiaan.');
addQ(4, k4b1, 'Berikut adalah perilaku yang bertentangan dengan Pancasila, KECUALI...', ['Tawuran', 'Mencuri', 'Menolong tetangga', 'Berbohong'], 2, 'Menolong tetangga adalah perbuatan mulia yang sesuai Pancasila.', 'Cari yang perbuatan baik.');

const k4b2 = "Bab 2: Norma dalam Kehidupan Sehari-hari";
addQ(4, k4b2, 'Hukuman berupa penjara atau denda diberikan kepada pelanggar norma...', ['Agama', 'Hukum', 'Kesopanan', 'Kesusilaan'], 1, 'Norma hukum dibuat oleh negara dan memiliki sanksi tegas.', 'Aturan dari negara/polisi.');
addQ(4, k4b2, 'Mencium tangan orang tua sebelum berangkat sekolah adalah pelaksanaan norma...', ['Hukum', 'Agama', 'Kesopanan', 'Kesusilaan'], 2, 'Berhubungan dengan tata krama dan sopan santun.', 'Aturan sopan santun.');
addQ(4, k4b2, 'Berbohong kepada guru karena tidak mengerjakan PR melanggar norma...', ['Kesusilaan', 'Hukum', 'Lalu lintas', 'UUD'], 0, 'Ketidakjujuran melanggar suara hati/kesusilaan.', 'Berkaitan dengan hati nurani.');
addQ(4, k4b2, 'Sanksi jika kita melanggar norma kesopanan di masyarakat adalah...', ['Ditangkap polisi', 'Dikucilkan atau dicemooh', 'Mendapat dosa', 'Didenda uang'], 1, 'Pelanggar kesopanan akan mendapat sanksi sosial.', 'Hukuman dari masyarakat.');
addQ(4, k4b2, 'Melaksanakan ibadah tepat waktu adalah wujud ketaatan pada norma...', ['Kesopanan', 'Hukum', 'Agama', 'Kesusilaan'], 2, 'Agama mengatur hubungan manusia dengan Tuhan.', 'Berhubungan dengan Tuhan.');
addQ(4, k4b2, 'Sumber dari norma hukum di Indonesia adalah...', ['Hati nurani', 'Kebiasaan masyarakat', 'Peraturan perundang-undangan', 'Kitab suci'], 2, 'Norma hukum bersumber dari undang-undang.', 'Hukum negara.');
addQ(4, k4b2, 'Memakai helm saat mengendarai sepeda motor adalah contoh mematuhi norma...', ['Kesusilaan', 'Agama', 'Kesopanan', 'Hukum'], 3, 'Peraturan lalu lintas adalah bagian dari norma hukum.', 'Aturan polisi.');
addQ(4, k4b2, 'Berikut yang BUKAN merupakan jenis norma di masyarakat adalah norma...', ['Hukum', 'Agama', 'Sekolah', 'Kesusilaan'], 2, 'Sekolah memiliki tata tertib, bukan jenis norma dasar sosial.', 'Hanya ada 4 jenis norma utama.');
addQ(4, k4b2, 'Menyontek saat ujian adalah perbuatan yang melanggar norma...', ['Hukum', 'Kesusilaan', 'Agama', 'Kesopanan'], 1, 'Menyontek bertentangan dengan kejujuran (suara hati/kesusilaan).', 'Tidak jujur.');
addQ(4, k4b2, 'Manfaat menaati norma di masyarakat adalah...', ['Menimbulkan kekacauan', 'Menciptakan hidup yang aman dan damai', 'Membuat orang takut', 'Mendapat banyak uang'], 1, 'Aturan dibuat untuk kedamaian bersama.', 'Kedamaian.');

const k4b3 = "Bab 3: Membangun Jati Diri dalam Kebhinekaan";
addQ(4, k4b3, 'Semboyan Bhinneka Tunggal Ika diambil dari kitab Sutasoma karangan...', ['Mpu Prapanca', 'Mpu Sedah', 'Mpu Tantular', 'Mpu Panuluh'], 2, 'Kitab Sutasoma ditulis oleh Mpu Tantular pada zaman Majapahit.', 'Zaman Majapahit.');
addQ(4, k4b3, 'Arti dari "Bhinneka" dalam semboyan kita adalah...', ['Satu', 'Berbeda-beda/Beragam', 'Tetap', 'Jua'], 1, 'Bhinneka artinya beraneka ragam.', 'Banyak macamnya.');
addQ(4, k4b3, 'Keberagaman di Indonesia merupakan ... yang harus disyukuri.', ['Bencana', 'Kekurangan', 'Anugerah Tuhan', 'Ancaman'], 2, 'Keragaman budaya adalah kekayaan dan anugerah.', 'Pemberian berharga.');
addQ(4, k4b3, 'Tari Saman yang sangat kompak berasal dari daerah...', ['Bali', 'Aceh', 'Jawa Barat', 'Papua'], 1, 'Tari Saman ditarikan dengan gerakan cepat dan kompak dari Aceh.', 'Daerah Serambi Mekkah.');
addQ(4, k4b3, 'Sikap terbaik saat melihat pertunjukan seni dari daerah lain adalah...', ['Mengganggu', 'Meninggalkan tempat', 'Menghargai dan menikmati', 'Menertawakan'], 2, 'Menghargai seni daerah lain memperkuat jati diri bangsa.', 'Bentuk apresiasi.');
addQ(4, k4b3, 'Senjata tradisional "Rencong" berasal dari...', ['Jawa Timur', 'Kalimantan', 'Aceh', 'Sulawesi'], 2, 'Rencong adalah senjata khas masyarakat Aceh.', 'Mirip pisau yang melengkung.');
addQ(4, k4b3, 'Suku Asmat dan Suku Dani berasal dari pulau...', ['Jawa', 'Sumatera', 'Kalimantan', 'Papua'], 3, 'Suku-suku tersebut merupakan bagian dari keragaman di Papua.', 'Pulau di ujung timur Indonesia.');
addQ(4, k4b3, 'Menghargai tradisi lokal berarti kita turut serta menjaga...', ['Keretakan bangsa', 'Kebhinekaan', 'Kebencian', 'Ego kedaerahan'], 1, 'Menjaga kebhinekaan sama dengan menjaga persatuan.', 'Bhinneka Tunggal Ika.');
addQ(4, k4b3, 'Salah satu cara melestarikan makanan tradisional adalah...', ['Membelinya lalu membuangnya', 'Lebih suka makanan luar negeri', 'Menyukai dan memperkenalkannya kepada teman', 'Malu memakannya'], 2, 'Mengenalkan makanan lokal membantu kelestariannya.', 'Makan dan promosikan.');
addQ(4, k4b3, 'Gudeg adalah makanan tradisional yang manis, berasal dari...', ['Padang', 'Yogyakarta', 'Bali', 'Maluku'], 1, 'Gudeg terbuat dari nangka muda khas Yogyakarta.', 'Kota Pelajar.');

const k4b4 = "Bab 4: Negaraku Indonesia dan Gotong Royong";
addQ(4, k4b4, 'Kepanjangan dari NKRI adalah...', ['Negara Kerajaan Republik Indonesia', 'Negara Kesatuan Republik Indonesia', 'Negara Kumpulan Rakyat Indonesia', 'Negara Kesatuan Rakyat Indonesia'], 1, 'Bentuk negara kita adalah Kesatuan.', 'Ada kata Kesatuan.');
addQ(4, k4b4, 'Batas wilayah Indonesia bagian utara berbatasan langsung dengan negara...', ['Australia', 'Timor Leste', 'Malaysia', 'Papua Nugini'], 2, 'Di utara ada Malaysia (Sabah/Sarawak) dan Singapura.', 'Negara tetangga di atas pulau Kalimantan.');
addQ(4, k4b4, 'Gotong royong merupakan warisan budaya Indonesia yang mengajarkan...', ['Kerja sama', 'Persaingan', 'Permusuhan', 'Kecurangan'], 0, 'Kerja sama untuk meringankan beban adalah inti gotong royong.', 'Bekerja bersama.');
addQ(4, k4b4, 'Kerja sama di lingkungan sekolah dapat diwujudkan dalam bentuk...', ['Mengerjakan ulangan bersama', 'Piket kelas bersama', 'Membolos bersama', 'Menyontek'], 1, 'Piket kelas adalah kerja sama yang positif.', 'Membersihkan kelas.');
addQ(4, k4b4, 'Tradisi gotong royong memindahkan rumah di Sulawesi Selatan disebut...', ['Mappalette Bola', 'Ngaben', 'Subak', 'Sekaten'], 0, 'Mappalette Bola adalah tradisi suku Bugis memindahkan rumah panggung.', 'Tradisi Bugis.');
addQ(4, k4b4, 'Dengan bergotong royong, pekerjaan yang berat akan terasa lebih...', ['Lama', 'Berat', 'Ringan', 'Membosankan'], 2, 'Beban dibagi rata sehingga lebih mudah diselesaikan.', 'Cepat selesai.');
addQ(4, k4b4, 'Negara Indonesia disebut sebagai negara maritim karena...', ['Wilayah lautnya lebih luas dari daratan', 'Memiliki banyak gunung berapi', 'Terdiri dari banyak suku', 'Tanahnya subur'], 0, 'Maritim berhubungan dengan perairan/laut.', 'Banyak lautnya.');
addQ(4, k4b4, 'Kerja sama dalam kegiatan posyandu di kampung adalah bentuk gotong royong bidang...', ['Keamanan', 'Kesehatan', 'Pendidikan', 'Agama'], 1, 'Posyandu mengurus kesehatan ibu dan anak balita.', 'Kesehatan anak.');
addQ(4, k4b4, 'Pentingnya menjaga keutuhan NKRI adalah agar negara kita...', ['Ditakuti negara lain', 'Menjadi kaya raya seketika', 'Tidak mudah dipecah belah', 'Menjadi negara penjajah'], 2, 'Keutuhan NKRI menjaga kedamaian bangsa.', 'Tetap bersatu.');
addQ(4, k4b4, 'Indonesia terdiri atas belasan ribu pulau, sehingga disebut negara...', ['Benua', 'Kepulauan', 'Daratan', 'Pegunungan'], 1, 'Banyak pulau (archipelago).', 'Kumpulan pulau.');

// ===================== KELAS 5 =====================
const k5b1 = "Bab 1: Pancasila dalam Kehidupanku";
addQ(5, k5b1, 'Pancasila disahkan sebagai dasar negara pada tanggal...', ['17 Agustus 1945', '18 Agustus 1945', '1 Juni 1945', '1 Oktober 1945'], 1, 'Sehari setelah kemerdekaan oleh PPKI.', 'Sehari setelah proklamasi.');
addQ(5, k5b1, 'Istilah Pancasila pertama kali dikemukakan oleh... pada 1 Juni 1945.', ['Moh. Hatta', 'Soepomo', 'Soekarno', 'Ahmad Soebardjo'], 2, 'Bung Karno mengusulkan nama Pancasila pada sidang BPUPKI.', 'Bapak Proklamator.');
addQ(5, k5b1, 'Sebagai pandangan hidup bangsa, Pancasila berfungsi sebagai...', ['Hiasan dinding', 'Pedoman tingkah laku sehari-hari', 'Alat perang', 'Buku cerita'], 1, 'Pandangan hidup berarti pedoman bertingkah laku.', 'Petunjuk hidup.');
addQ(5, k5b1, 'Sikap rela berkorban demi kepentingan negara sesuai dengan nilai Pancasila sila ke...', ['Dua', 'Tiga', 'Empat', 'Lima'], 1, 'Rela berkorban menumbuhkan persatuan dan kesatuan.', 'Persatuan Indonesia.');
addQ(5, k5b1, 'Nilai gotong royong yang diwariskan leluhur merupakan perwujudan nyata dari sila ke...', ['Satu', 'Dua', 'Tiga', 'Lima'], 3, 'Mewujudkan keadilan sosial dengan saling membantu (gotong royong).', 'Sila ke-5.');
addQ(5, k5b1, 'Menghormati hak milik orang lain adalah penerapan nilai Pancasila, khususnya keadilan sosial (sila ke)...', ['3', '4', '5', '2'], 2, 'Sila kelima mengatur hak dan kewajiban sosial ekonomi.', 'Keadilan sosial.');
addQ(5, k5b1, 'Jika ada teman yang mengalami musibah, tindakan yang mencerminkan nilai Pancasila adalah...', ['Mengejeknya', 'Mengumpulkan sumbangan untuk membantunya', 'Membiarkannya', 'Menjauhinya'], 1, 'Menggalang dana adalah wujud kemanusiaan (sila 2).', 'Bantulah temanmu.');
addQ(5, k5b1, 'Musyawarah merupakan tradisi bangsa Indonesia yang tercantum dalam Pancasila sila ke...', ['Satu', 'Dua', 'Tiga', 'Empat'], 3, 'Sila keempat menekankan musyawarah untuk mufakat.', 'Lambangnya banteng.');
addQ(5, k5b1, 'Salah satu usulan dasar negara oleh Muh. Yamin adalah Peri...', ['Kemanusiaan', 'Keadilan', 'Persatuan', 'Kemerdekaan'], 0, 'Muh. Yamin mengusulkan Peri Kebangsaan, Peri Kemanusiaan, dll.', 'Peri...');
addQ(5, k5b1, 'Menjaga kerukunan antar umat beragama merupakan pengamalan sila...', ['Pertama', 'Ketiga', 'Keempat', 'Kelima'], 0, 'Berhubungan dengan kebebasan dan kerukunan beragama.', 'Terkait Ketuhanan.');

const k5b2 = "Bab 2: Norma, Hak, dan Kewajiban Warga Negara";
addQ(5, k5b2, 'Setiap warga negara berhak mendapat pendidikan. Hal ini diatur dalam UUD 1945 pasal...', ['27', '28', '31', '33'], 2, 'Pasal 31 UUD 1945 mengatur tentang hak mendapat pendidikan.', 'Tiga belas dibalik.');
addQ(5, k5b2, 'Membayar pajak adalah contoh dari ... warga negara.', ['Hak', 'Kewajiban', 'Hadiah', 'Hukuman'], 1, 'Pajak wajib dibayarkan untuk pembangunan negara.', 'Hal yang wajib dilakukan.');
addQ(5, k5b2, 'Hak asasi manusia (HAM) dimiliki oleh manusia sejak...', ['Masuk sekolah', 'Dewasa', 'Lahir', 'Mendapat KTP'], 2, 'HAM adalah hak dasar pemberian Tuhan sejak manusia lahir.', 'Sejak bayi.');
addQ(5, k5b2, 'Kebebasan memeluk agama dan beribadah dijamin oleh UUD 1945 pasal...', ['29', '30', '31', '32'], 0, 'Pasal 29 ayat 2 menjamin kemerdekaan beragama.', 'Dua sembilan.');
addQ(5, k5b2, 'Jika seseorang tidak melaksanakan kewajibannya, maka ia bisa...', ['Mendapat hadiah', 'Mendapat sanksi/teguran', 'Diangkat jadi pejabat', 'Mendapat hak lebih'], 1, 'Pelanggaran kewajiban selalu diikuti sanksi.', 'Menerima hukuman.');
addQ(5, k5b2, 'Anak berhak mendapatkan perlindungan dari kekerasan di lingkungan...', ['Sekolah saja', 'Rumah saja', 'Di mana saja (Keluarga, Sekolah, Masyarakat)', 'Jalanan saja'], 2, 'Perlindungan anak berlaku di seluruh tempat.', 'Semua tempat.');
addQ(5, k5b2, 'Peraturan perundang-undangan tertinggi di Indonesia adalah...', ['Peraturan Presiden', 'Peraturan Daerah', 'UUD 1945', 'Ketetapan MPR'], 2, 'Undang-Undang Dasar 1945 adalah hukum dasar negara.', 'Hukum dasar tertulis.');
addQ(5, k5b2, 'Menjaga keamanan dan ketertiban masyarakat merupakan kewajiban...', ['Polisi saja', 'Tentara saja', 'Semua warga negara', 'Kepala desa saja'], 2, 'Siskamling adalah bukti bahwa keamanan adalah tugas bersama warga.', 'Setiap orang.');
addQ(5, k5b2, 'Sikap patuh pada peraturan lalu lintas merupakan bukti ketaatan warga negara terhadap hukum...', ['Tertulis', 'Tidak tertulis', 'Adat', 'Agama'], 0, 'Aturan lalu lintas diatur dalam undang-undang resmi.', 'UU Lalu lintas.');
addQ(5, k5b2, 'Menikmati fasilitas jalan raya yang bagus merupakan ... warga negara.', ['Hak', 'Kewajiban', 'Beban', 'Tanggung jawab'], 0, 'Setelah membayar pajak (kewajiban), warga berhak menikmati jalan raya (hak).', 'Sesuatu yang didapat.');

const k5b3 = "Bab 3: Menjaga Persatuan dan Kesatuan Bangsa";
addQ(5, k5b3, 'Ancaman terhadap keutuhan NKRI dari dalam negeri contohnya adalah...', ['Penjajahan asing', 'Konflik antar suku', 'Pertukaran pelajar', 'Bantuan luar negeri'], 1, 'Konflik antar suku bisa memecah belah bangsa dari dalam.', 'Kerusuhan internal.');
addQ(5, k5b3, 'Sikap yang dapat merusak persatuan dan kesatuan bangsa adalah...', ['Toleransi', 'Chauvinisme (Terlalu membanggakan suku/bangsanya dan merendahkan yang lain)', 'Nasionalisme', 'Patriotisme'], 1, 'Sikap merendahkan daerah lain memicu perpecahan.', 'Sombong daerah.');
addQ(5, k5b3, 'Jika terjadi perselisihan antar umat beragama, sikap kita seharusnya...', ['Membela agama kita secara membabi buta', 'Mengutamakan musyawarah dan toleransi', 'Ikut bertengkar', 'Meninggalkan negara'], 1, 'Toleransi dapat meredakan konflik.', 'Berdamai.');
addQ(5, k5b3, 'Peristiwa Sumpah Pemuda pada 28 Oktober 1928 sangat penting karena...', ['Mengawali penjajahan', 'Mempersatukan para pemuda dari seluruh daerah Nusantara', 'Merupakan akhir kemerdekaan', 'Membubarkan organisasi pemuda'], 1, 'Pemuda berikrar satu nusa, bangsa, dan bahasa.', 'Menyatukan semangat.');
addQ(5, k5b3, 'Menghargai teman yang memiliki warna kulit dan bentuk rambut berbeda adalah bentuk...', ['Menghargai keragaman ras', 'Menghargai keragaman agama', 'Menghargai kekayaan alam', 'Menghargai profesi'], 0, 'Ciri fisik berkaitan dengan keragaman ras (seperti Papua, Melayu).', 'Terkait fisik.');
addQ(5, k5b3, 'Rasa cinta tanah air yang berlebihan hingga merendahkan bangsa lain disebut...', ['Nasionalisme', 'Patriotisme', 'Chauvinisme', 'Egoisme'], 2, 'Chauvinisme adalah rasa kebangsaan yang terlalu sempit dan berbahaya.', 'Istilah dari luar.');
addQ(5, k5b3, 'Sikap proklamator kita yang patut dicontoh dalam menjaga persatuan adalah...', ['Rela berkorban dan mengesampingkan kepentingan pribadi', 'Egois', 'Ingin kaya sendiri', 'Malas-malasan'], 0, 'Mereka berkorban demi merdekanya bangsa secara bersatu.', 'Rela berkorban.');
addQ(5, k5b3, 'Bermain tanpa membedakan agama dan asal daerah di sekolah akan menciptakan...', ['Keributan', 'Kerukunan', 'Kekacauan', 'Persaingan tidak sehat'], 1, 'Kerukunan tercipta jika tidak ada diskriminasi.', 'Damai.');
addQ(5, k5b3, 'Semboyan yang tepat untuk menyatukan perbedaan pendapat adalah...', ['Bercerai kita runtuh', 'Bersatu kita teguh, bercerai kita runtuh', 'Satu untuk semua', 'Maju pantang mundur'], 1, 'Semboyan persatuan bangsa.', 'Bersatu kita teguh...');
addQ(5, k5b3, 'Upaya mencegah perpecahan (disintegrasi) bangsa merupakan tugas...', ['Presiden', 'Tentara (TNI) saja', 'Seluruh warga negara Indonesia', 'Polisi saja'], 2, 'Persatuan dijaga oleh semua elemen masyarakat.', 'Tugas bersama.');

const k5b4 = "Bab 4: Negaraku Tercinta Indonesia";
addQ(5, k5b4, 'Pahlawan nasional wanita dari Aceh yang gigih melawan Belanda adalah...', ['R.A. Kartini', 'Cut Nyak Dien', 'Dewi Sartika', 'Martha Christina Tiahahu'], 1, 'Cut Nyak Dien memimpin perang gerilya di Aceh.', 'Dari Aceh.');
addQ(5, k5b4, 'Peristiwa heroik di Surabaya pada 10 November diperingati sebagai...', ['Hari Pendidikan', 'Hari Pahlawan', 'Hari Ibu', 'Hari Pramuka'], 1, 'Bung Tomo membakar semangat arek-arek Suroboyo.', 'Tanggal 10 November.');
addQ(5, k5b4, 'Bentuk bela negara bagi seorang pelajar saat ini adalah...', ['Membawa senjata ke sekolah', 'Belajar dengan giat dan meraih prestasi', 'Ikut perang militer', 'Bolos sekolah'], 1, 'Pelajar berjuang lewat ilmu dan prestasi.', 'Tugas siswa.');
addQ(5, k5b4, 'Teks proklamasi kemerdekaan Indonesia dibacakan di jalan...', ['Sudirman', 'MH Thamrin', 'Pegangsaan Timur No. 56', 'Merdeka Barat'], 2, 'Di kediaman Soekarno.', 'Jalan Pegangsaan...');
addQ(5, k5b4, 'Rasa nasionalisme ditunjukkan dengan sikap...', ['Membeli barang mewah dari luar negeri', 'Mencintai produk dan budaya dalam negeri', 'Malu berbahasa Indonesia', 'Pindah ke negara lain'], 1, 'Cinta produk lokal berarti memajukan bangsa.', 'Cintai produk Indonesia.');
addQ(5, k5b4, 'Pahlawan pendidikan yang mendirikan perguruan Taman Siswa adalah...', ['Ki Hajar Dewantara', 'Dr. Soetomo', 'Ir. Soekarno', 'Ahmad Dahlan'], 0, 'Hari Pendidikan Nasional diambil dari hari kelahirannya.', 'Bapak pendidikan.');
addQ(5, k5b4, 'Perjuangan bangsa Indonesia sebelum tahun 1908 masih sering gagal karena...', ['Senjatanya modern', 'Bersifat kedaerahan (belum bersatu)', 'Pahlawannya banyak', 'Belanda lemah'], 1, 'Mereka masih berjuang sendiri-sendiri per daerah.', 'Belum bersatu.');
addQ(5, k5b4, 'Siapa yang mengetik naskah Proklamasi Kemerdekaan?', ['Sayuti Melik', 'Sukarni', 'Fatmawati', 'Latief Hendraningrat'], 0, 'Sayuti Melik mengetik teks menggunakan mesin tik.', 'Pengetik proklamasi.');
addQ(5, k5b4, 'Untuk menumbuhkan semangat kebangsaan, lagu kebangsaan kita selalu dinyanyikan saat...', ['Mandi', 'Tidur', 'Upacara bendera', 'Bermain bola'], 2, 'Upacara Senin adalah waktu menyanyikan Indonesia Raya.', 'Di sekolah setiap Senin.');
addQ(5, k5b4, 'Sikap rela berkorban pahlawan dapat kita tiru di sekolah dengan cara...', ['Memberi contekan pada teman', 'Menolong teman yang piket walau bukan jadwal kita', 'Membuang sampah sembarangan', 'Memarahi guru'], 1, 'Rela berkorban waktu dan tenaga untuk teman.', 'Saling membantu.');

// ===================== KELAS 6 =====================
const k6b1 = "Bab 1: Nilai-Nilai Pancasila dalam Kehidupan Global";
addQ(6, k6b1, 'Pengaruh budaya luar (asing) di era globalisasi sangat cepat masuk melalui...', ['Surat menyurat', 'Internet dan media sosial', 'Koran lama', 'Merpati pos'], 1, 'Teknologi informasi membuat budaya luar masuk dengan hitungan detik.', 'Teknologi saat ini.');
addQ(6, k6b1, 'Sikap yang benar terhadap budaya asing yang masuk ke Indonesia adalah...', ['Menolak semuanya', 'Menerima semuanya', 'Menyaring (memilih) yang sesuai dengan nilai Pancasila', 'Meniru gaya hidup bebas'], 2, 'Filter (saringan) kita adalah budaya bangsa (Pancasila).', 'Jangan telan mentah-mentah.');
addQ(6, k6b1, 'Contoh pengaruh positif dari era globalisasi adalah...', ['Mudahnya mencari informasi/ilmu dari internet', 'Gaya hidup konsumtif', 'Lunturnya budaya lokal', 'Berkurangnya sopan santun'], 0, 'Internet membantu kita belajar lebih luas.', 'Manfaat internet.');
addQ(6, k6b1, 'Sila manakah yang mengajarkan kita untuk tidak bergaya hidup mewah di era globalisasi?', ['Sila ke-2', 'Sila ke-3', 'Sila ke-4', 'Sila ke-5'], 3, 'Keadilan sosial (Sila ke-5) menentang gaya hidup boros/mewah (konsumtif).', 'Keadilan sosial.');
addQ(6, k6b1, 'Sikap individualisme (mementingkan diri sendiri) bertentangan dengan budaya Indonesia, yaitu...', ['Konsumtif', 'Gotong royong', 'Tawuran', 'Bersaing'], 1, 'Indonesia identik dengan kerja sama dan kebersamaan.', 'Bekerja bersama.');
addQ(6, k6b1, 'Agar bahasa Indonesia tidak tergeser oleh bahasa gaul/asing, kita harus...', ['Malu menggunakannya', 'Bangga menggunakan bahasa Indonesia yang baik dan benar', 'Hanya pakai bahasa Inggris', 'Menutup diri'], 1, 'Bahasa menunjukkan bangsa.', 'Gunakan dengan bangga.');
addQ(6, k6b1, 'Globalisasi berasal dari kata "global" yang artinya...', ['Lokal', 'Desa', 'Mendunia (seluruh dunia)', 'Sempit'], 2, 'Segala sesuatu menyebar ke seluruh penjuru dunia tanpa batas.', 'Mendunia.');
addQ(6, k6b1, 'Mengutamakan pemakaian produk dalam negeri merupakan cerminan pengamalan sila ke...', ['Satu', 'Dua', 'Tiga', 'Empat'], 2, 'Mencintai produk lokal adalah wujud persatuan dan cinta tanah air (Sila 3).', 'Cinta tanah air.');
addQ(6, k6b1, 'Menjaga toleransi antar agama di era digital sangat penting agar tidak termakan isu...', ['Kesehatan', 'Hoaks (berita bohong) yang memecah belah', 'Pendidikan', 'Bencana'], 1, 'Berita palsu (hoaks) sering memicu konflik antar kelompok.', 'Berita bohong.');
addQ(6, k6b1, 'Sikap menghargai HAM (Hak Asasi Manusia) di tingkat global sesuai dengan Pancasila sila...', ['Kedua', 'Ketiga', 'Keempat', 'Kelima'], 0, 'Kemanusiaan yang adil dan beradab.', 'Sila kemanusiaan.');

const k6b2 = "Bab 2: Hak, Kewajiban, dan Tanggung Jawab Warga";
addQ(6, k6b2, 'Setiap orang berhak atas lingkungan hidup yang baik. Kewajiban kita adalah...', ['Menanam pohon dan menjaga kebersihan', 'Membuang sampah ke laut', 'Membakar sampah sembarangan', 'Menggunduli hutan'], 0, 'Untuk menikmati lingkungan baik, kita wajib merawatnya.', 'Menjaga alam.');
addQ(6, k6b2, 'Dampak negatif jika membuang limbah pabrik langsung ke sungai adalah...', ['Sungai menjadi bersih', 'Ikan di sungai berkembang biak', 'Air sungai tercemar dan ekosistem rusak', 'Nelayan mendapat banyak ikan'], 2, 'Limbah mengandung racun yang membahayakan biota sungai.', 'Pencemaran.');
addQ(6, k6b2, 'Tanggung jawab siswa terhadap fasilitas sekolah (seperti meja/kursi) adalah...', ['Mencoret-coretnya', 'Menjaganya agar tidak cepat rusak', 'Membawanya pulang', 'Menghancurkannya'], 1, 'Fasilitas umum adalah aset yang dipinjamkan untuk belajar.', 'Merawat barang.');
addQ(6, k6b2, 'Dalam UUD 1945 Pasal 27 ayat 1, semua warga negara memiliki kedudukan yang sama di dalam...', ['Hukum dan pemerintahan', 'Kekayaan', 'Jabatan', 'Agama'], 0, 'Semua orang tunduk pada hukum yang sama tanpa pandang bulu.', 'Hukum.');
addQ(6, k6b2, 'Memiliki kartu tanda penduduk (KTP) bagi yang sudah berumur 17 tahun adalah contoh...', ['Hak mutlak', 'Kewajiban warga negara', 'Hadiah dari desa', 'Hukuman'], 1, 'Merekam data KTP adalah kewajiban administrasi negara.', 'Syarat administrasi.');
addQ(6, k6b2, 'Jika kita menuntut hak tetapi mengabaikan kewajiban, maka akan terjadi...', ['Ketidakadilan dan konflik', 'Keberhasilan', 'Kerukunan', 'Hadiah besar'], 0, 'Keseimbangan sangat diperlukan dalam hidup bermasyarakat.', 'Masalah.');
addQ(6, k6b2, 'Membayar retribusi (karcis) saat masuk kawasan wisata adalah bentuk tanggung jawab...', ['Sebagai wisatawan (warga)', 'Sebagai petugas kebersihan', 'Sebagai bupati', 'Sebagai polisi'], 0, 'Wisatawan wajib membayar retribusi untuk perawatan tempat tersebut.', 'Tugas pengunjung.');
addQ(6, k6b2, 'Mengikuti upacara bendera hari Senin dengan khidmat merupakan bentuk tanggung jawab terhadap...', ['Diri sendiri', 'Orang tua', 'Bangsa dan negara', 'Teman sebangku'], 2, 'Upacara adalah bentuk penghormatan pada negara.', 'Cinta negara.');
addQ(6, k6b2, 'Orang yang bertanggung jawab akan ... akibat dari perbuatannya.', ['Lari dari', 'Menyalahkan orang lain atas', 'Berani menanggung', 'Bersembunyi dari'], 2, 'Tanggung jawab berarti berani menanggung risiko.', 'Berani mengambil risiko.');
addQ(6, k6b2, 'Kebebasan mengeluarkan pendapat (demonstrasi/unjuk rasa) harus dilakukan dengan...', ['Anarkis dan merusak', 'Tanggung jawab dan damai (tidak melanggar hak orang lain)', 'Membakar fasilitas umum', 'Menyerang polisi'], 1, 'Pendapat bebas asal tidak melanggar hukum dan hak orang lain.', 'Damai.');

const k6b3 = "Bab 3: Keberagaman Budaya dan Peran di Dunia Global";
addQ(6, k6b3, 'Organisasi kerja sama negara-negara di kawasan Asia Tenggara disebut...', ['PBB', 'OPEC', 'ASEAN', 'WHO'], 2, 'ASEAN didirikan pada tahun 1967 oleh 5 negara.', 'Association of Southeast Asian Nations.');
addQ(6, k6b3, 'Peran Indonesia dalam mewujudkan perdamaian dunia adalah dengan mengirimkan...', ['Pasukan Garuda', 'Tenaga kerja ilegal', 'Senjata nuklir', 'Barang mewah'], 0, 'Pasukan Garuda (TNI) dikirim ke negara konflik di bawah bendera PBB.', 'Kontingen Garuda.');
addQ(6, k6b3, 'Kerja sama antar dua negara saja disebut kerja sama...', ['Multilateral', 'Bilateral', 'Regional', 'Internasional'], 1, 'Bi berarti dua (dua belah pihak).', 'Kata awalan "Bi".');
addQ(6, k6b3, 'Mempromosikan budaya Indonesia (seperti tari Bali) ke luar negeri berguna untuk...', ['Mengurangi devisa', 'Menarik wisatawan asing', 'Membuat negara rugi', 'Membuat budaya asing masuk'], 1, 'Wisatawan membawa devisa (pendapatan) bagi negara.', 'Pariwisata.');
addQ(6, k6b3, 'Indonesia aktif di PBB (Perserikatan Bangsa-Bangsa). PBB didirikan untuk menjaga perdamaian...', ['Asia saja', 'Dunia', 'Eropa', 'Indonesia saja'], 1, 'PBB (United Nations) mengurus masalah seluruh dunia.', 'Global.');
addQ(6, k6b3, 'Sikap yang harus dihindari saat bergaul di dunia internasional adalah...', ['Ramah', 'Sopan', 'Rendah diri (Minder)', 'Percaya diri'], 2, 'Sebagai bangsa merdeka, kita sejajar dengan bangsa lain.', 'Jangan merasa kecil.');
addQ(6, k6b3, 'Angklung yang terbuat dari bambu ditetapkan sebagai warisan budaya dunia oleh organisasi...', ['WHO', 'UNESCO', 'UNICEF', 'WTO'], 1, 'UNESCO mengurus pendidikan dan kebudayaan dunia.', 'Organisasi budaya PBB.');
addQ(6, k6b3, 'Ajang olahraga negara-negara Asia Tenggara dinamakan...', ['Olimpiade', 'Asian Games', 'SEA Games', 'Piala Dunia'], 2, 'SEA Games (Southeast Asian Games) diadakan setiap 2 tahun sekali.', 'Southeast Asia.');
addQ(6, k6b3, 'Menjaga kebudayaan lokal di era globalisasi penting agar kita tidak...', ['Kehilangan identitas (jati diri) bangsa', 'Menjadi negara maju', 'Mendapat teman baru', 'Dikenal dunia'], 0, 'Budaya adalah ciri khas sebuah bangsa.', 'Ciri khas.');
addQ(6, k6b3, 'Pertukaran pelajar antar negara adalah contoh kerja sama di bidang...', ['Ekonomi', 'Militer', 'Pendidikan dan Kebudayaan', 'Kesehatan'], 2, 'Pelajar menuntut ilmu (pendidikan) dan mempelajari budaya.', 'Berkaitan dengan ilmu.');

const k6b4 = "Bab 4: Kepemimpinan dan Gotong Royong";
addQ(6, k6b4, 'Pemimpin yang baik adalah pemimpin yang mengutamakan kepentingan...', ['Pribadinya', 'Keluarganya', 'Anggotanya/Masyarakatnya', 'Kelompoknya saja'], 2, 'Pemimpin sejati melayani rakyat/anggotanya.', 'Bukan untuk diri sendiri.');
addQ(6, k6b4, 'Seorang ketua kelas harus bersikap adil. Artinya, ketua kelas...', ['Membela teman akrabnya saja', 'Memberi tugas kepada semua teman secara merata/bijaksana', 'Menghukum teman yang tidak disukai', 'Membiarkan teman berkelahi'], 1, 'Keadilan berarti memperlakukan semua anggota tanpa pilih kasih.', 'Tidak pilih kasih.');
addQ(6, k6b4, 'Musyawarah untuk mencapai mufakat adalah ciri khas kepemimpinan berdasarkan...', ['Pancasila', 'Komunis', 'Kerajaan', 'Penjajahan'], 0, 'Sesuai dengan sila ke-4 Pancasila.', 'Dasar negara kita.');
addQ(6, k6b4, 'Jika dalam rapat kelas tidak tercapai kesepakatan secara mufakat, maka dilakukan...', ['Pertengkaran', 'Undian', 'Voting (Pemungutan suara terbanyak)', 'Pembubaran rapat'], 2, 'Voting adalah jalan keluar terakhir jika mufakat gagal.', 'Suara terbanyak.');
addQ(6, k6b4, 'Sikap bijaksana seorang pemimpin ketika dikritik oleh anggotanya adalah...', ['Marah besar', 'Menerima kritik sebagai bahan perbaikan', 'Memecat anggota tersebut', 'Meninggalkan ruangan'], 1, 'Kritik yang membangun sangat penting untuk kemajuan.', 'Bersikap terbuka.');
addQ(6, k6b4, 'Gotong royong membangun pos kamling di RT dipimpin oleh seorang...', ['Presiden', 'Ketua RT', 'Kepala Sekolah', 'Bupati'], 1, 'Ketua RT adalah pemimpin di tingkat rukun tetangga.', 'Rukun Tetangga.');
addQ(6, k6b4, 'Seorang pemimpin harus memiliki sikap jujur. Jujur artinya...', ['Suka berbohong demi kebaikan', 'Berkata dan bertindak sesuai kebenaran', 'Menyembunyikan uang kas', 'Menyalahkan orang lain'], 1, 'Kejujuran menumbuhkan kepercayaan (trust) dari anggota.', 'Tidak bohong.');
addQ(6, k6b4, 'Bentuk gotong royong warga desa untuk menabung atau membantu keuangan bersama sering disebut...', ['Koperasi atau Arisan', 'Perusahaan asing', 'Bank Dunia', 'Pajak'], 0, 'Koperasi berasaskan kekeluargaan dan kegotongroyongan.', 'Usaha bersama.');
addQ(6, k6b4, 'Koperasi di Indonesia didirikan pertama kali dengan tujuan untuk...', ['Memperkaya pengurusnya', 'Mensejahterakan seluruh anggotanya secara gotong royong', 'Menyaingi bank besar', 'Meminjamkan uang dengan bunga tinggi'], 1, 'Bapak koperasi Indonesia (Moh. Hatta) mengedepankan asas kekeluargaan.', 'Kesejahteraan bersama.');
addQ(6, k6b4, 'Pesan moral dari gotong royong adalah berat sama dipikul, ringan sama...', ['Dibuang', 'Dijinjing', 'Dibawa', 'Dilihat'], 1, 'Pepatah ini bermakna kebersamaan dalam susah maupun senang.', 'Lanjutan pepatah lama.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 120 unique questions for PKN Kelas 4, 5, 6!');
