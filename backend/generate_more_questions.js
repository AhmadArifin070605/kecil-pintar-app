const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const questions = db.questionBank || [];
let idCounter = questions.length + 1; // start from 81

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
// MATEMATIKA (10 more for SD, 10 more for SMP)
// ==========================================
// SD
addQ('MATEMATIKA', 'SD', 2, 'Pengukuran Waktu', 'Jika sekarang pukul 08:00, 2 jam lagi pukul...', ['09:00', '10:00', '11:00', '12:00'], 1, '8 + 2 = 10.', 'Hitung maju 2 jam.');
addQ('MATEMATIKA', 'SD', 2, 'Perbandingan', 'Antara 45 dan 54, mana yang lebih besar?', ['45', '54', 'Sama besar', 'Tidak tahu'], 1, 'Angka puluhan 5 lebih besar dari 4.', 'Lihat angka puluhannya.');
addQ('MATEMATIKA', 'SD', 3, 'Pecahan Sederhana', 'Bentuk pecahan dari setengah adalah...', ['1/4', '1/3', '1/2', '2/3'], 2, 'Setengah = 1 dibagi 2.', 'Angka bawahnya 2.');
addQ('MATEMATIKA', 'SD', 3, 'Bangun Datar', 'Bangun datar yang memiliki 3 sisi adalah...', ['Persegi', 'Segitiga', 'Lingkaran', 'Layang-layang'], 1, 'Tiga sisi disebut segitiga.', 'Namanya mengandung kata tiga.');
addQ('MATEMATIKA', 'SD', 4, 'Keliling Persegi', 'Berapa keliling persegi dengan panjang sisi 5 cm?', ['10 cm', '15 cm', '20 cm', '25 cm'], 2, 'K = 4 x sisi = 4 x 5 = 20.', 'Tambahkan semua sisinya (4 sisi).');
addQ('MATEMATIKA', 'SD', 4, 'Desimal', 'Bentuk desimal dari 1/10 adalah...', ['0.1', '0.01', '1.1', '10.0'], 0, 'Satu dibagi sepuluh adalah 0.1.', 'Ada satu angka di belakang koma.');
addQ('MATEMATIKA', 'SD', 5, 'Kecepatan', 'Jika jarak 100 km ditempuh dalam 2 jam, maka kecepatannya...', ['30 km/jam', '40 km/jam', '50 km/jam', '60 km/jam'], 2, 'V = J / W = 100 / 2 = 50.', 'Jarak dibagi waktu.');
addQ('MATEMATIKA', 'SD', 5, 'Akar Pangkat 2', 'Berapakah akar kuadrat dari 144?', ['10', '11', '12', '14'], 2, '12 x 12 = 144.', 'Belasan dikali belasan yang ekornya 4.');
addQ('MATEMATIKA', 'SD', 6, 'Volume Prisma', 'Prisma segitiga alas luasnya 10 dan tinggi 5, volumenya?', ['15', '25', '50', '100'], 2, 'Volume = luas alas x tinggi = 10 x 5 = 50.', 'Luas alas dikali tinggi.');
addQ('MATEMATIKA', 'SD', 6, 'Penyajian Data', 'Diagram yang berbentuk lingkaran disebut...', ['Diagram Batang', 'Diagram Garis', 'Diagram Lingkaran', 'Piktogram'], 2, 'Disebut juga Pie Chart / Diagram Lingkaran.', 'Sesuai dengan bentuknya.');

// SMP
addQ('MATEMATIKA', 'SMP', 7, 'Pecahan Aljabar', '2x/3 + x/3 = ...', ['x', 'x/3', '3x/6', '3x'], 0, '(2x + x)/3 = 3x/3 = x.', 'Penyebut sudah sama.');
addQ('MATEMATIKA', 'SMP', 7, 'Sudut', 'Sudut yang besarnya lebih dari 90 derajat disebut...', ['Siku-siku', 'Lancip', 'Tumpul', 'Lurus'], 2, 'Lebih besar dari siku-siku.', 'Tidak tajam.');
addQ('MATEMATIKA', 'SMP', 8, 'Faktorisasi Aljabar', 'Faktor dari x^2 - 4 adalah...', ['(x-2)(x-2)', '(x+2)(x+2)', '(x-4)(x+1)', '(x-2)(x+2)'], 3, 'Selisih kuadrat a^2 - b^2 = (a-b)(a+b).', 'Gunakan rumus selisih kuadrat.');
addQ('MATEMATIKA', 'SMP', 8, 'Fungsi Relasi', 'Himpunan pasangan berurutan yang menghubungkan setiap domain tepat satu disebut...', ['Fungsi', 'Relasi', 'Korespondensi', 'Grafik'], 0, 'Itu adalah definisi dari pemetaan / fungsi.', 'Berawalan F.');
addQ('MATEMATIKA', 'SMP', 9, 'Persamaan Kuadrat', 'Akar-akar dari x^2 - 5x + 6 = 0 adalah...', ['2 dan 3', '-2 dan -3', '1 dan 6', '-1 dan -6'], 0, '(x-2)(x-3) = 0, maka x=2 atau x=3.', 'Cari 2 angka yang dikali hasilnya 6, ditambah -5.');
addQ('MATEMATIKA', 'SMP', 9, 'Transformasi', 'Bayangan titik (2,3) dicerminkan sumbu x adalah...', ['(-2,3)', '(2,-3)', '(-2,-3)', '(3,2)'], 1, 'Jika dicerminkan sumbu x, nilai y menjadi negatif.', 'Nilai x tetap, y berubah tanda.');
addQ('MATEMATIKA', 'SMP', 7, 'Perbandingan Senilai', 'Jika 2 buku harganya 10.000, maka 5 buku harganya...', ['20.000', '25.000', '30.000', '50.000'], 1, '1 buku = 5000. 5 x 5000 = 25000.', 'Cari harga 1 buku dulu.');
addQ('MATEMATIKA', 'SMP', 8, 'Lingkaran', 'Rumus keliling lingkaran adalah...', ['π r^2', '2 π r', 'π d^2', '4 π r'], 1, 'K = 2 π r atau K = π d.', 'Berkaitan dengan jari-jari (r).');
addQ('MATEMATIKA', 'SMP', 9, 'Bola', 'Volume bola yang berjari-jari r adalah...', ['4/3 π r^2', '4/3 π r^3', '4 π r^2', '1/3 π r^3'], 1, 'Volume bola = 4/3 π r^3.', 'Pangkat 3 karena volume.');
addQ('MATEMATIKA', 'SMP', 9, 'Kesebangunan', 'Dua bangun dikatakan sebangun jika...', ['Sudutnya beda', 'Sisinya sama panjang', 'Sudut bersesuaian sama besar', 'Bentuknya beda'], 2, 'Syarat sebangun: sudut sama, perbandingan sisi sebanding.', 'Fokus pada sudutnya.');

// ==========================================
// IPA
// ==========================================
// SD
addQ('IPA', 'SD', 2, 'Sumber Energi', 'Sumber energi panas terbesar bagi bumi adalah...', ['Bulan', 'Bintang', 'Matahari', 'Api'], 2, 'Matahari menghangatkan bumi.', 'Bersinar di siang hari.');
addQ('IPA', 'SD', 2, 'Alat Indra', 'Lidah berfungsi untuk...', ['Melihat', 'Mendengar', 'Mengecap', 'Meraba'], 2, 'Lidah mengecap rasa manis, asam, asin, pahit.', 'Saat makan permen.');
addQ('IPA', 'SD', 3, 'Perubahan Cuaca', 'Alat pengukur curah hujan disebut...', ['Termometer', 'Anemometer', 'Pluviometer', 'Barometer'], 2, 'Pluviometer (penakar hujan) mengukur curah hujan.', 'Berawalan P.');
addQ('IPA', 'SD', 3, 'Gerak Benda', 'Benda yang dilempar ke atas akan jatuh karena adanya...', ['Gaya dorong', 'Gaya magnet', 'Gaya gravitasi', 'Gaya pegas'], 2, 'Gravitasi bumi menarik semua benda ke bawah.', 'Gaya tarik bumi.');
addQ('IPA', 'SD', 4, 'Sifat Cahaya', 'Cahaya dapat merambat...', ['Melingkar', 'Lurus', 'Zigzag', 'Berbelok'], 1, 'Cahaya dari senter merambat lurus.', 'Seperti sinar laser.');
addQ('IPA', 'SD', 4, 'Pelestarian Alam', 'Hewan yang dilindungi di Ujung Kulon adalah...', ['Orangutan', 'Harimau', 'Badak Bercula Satu', 'Komodo'], 2, 'Badak jawa / bercula satu ikon Ujung Kulon.', 'Punya cula di hidungnya.');
addQ('IPA', 'SD', 5, 'Perubahan Wujud', 'Kapur barus yang habis di lemari mengalami proses...', ['Mencair', 'Membeku', 'Menyublim', 'Menguap'], 2, 'Padat menjadi gas disebut menyublim.', 'Dari padat langsung jadi uap wangi.');
addQ('IPA', 'SD', 5, 'Pernapasan Hewan', 'Ikan bernapas menggunakan...', ['Paru-paru', 'Trakea', 'Kulit', 'Insang'], 3, 'Insang menyaring oksigen di dalam air.', 'Berada di sisi kepala ikan.');
addQ('IPA', 'SD', 6, 'Adaptasi', 'Cicak memutuskan ekornya untuk mengelabui musuh. Ini disebut...', ['Mimikri', 'Autotomi', 'Ekolokasi', 'Hibernasi'], 1, 'Auto = sendiri, tomi = memotong (memotong ekor).', 'Istilah ilmiah pemotongan ekor.');
addQ('IPA', 'SD', 6, 'Perkembangbiakan', 'Pisang berkembang biak dengan...', ['Spora', 'Tunas', 'Biji', 'Stek'], 1, 'Tunas pisang tumbuh di sebelah induknya.', 'Anak pisang kecil di bawah pohon.');

// SMP
addQ('IPA', 'SMP', 7, 'Zat dan Wujudnya', 'Zat yang bentuk dan volumenya tetap adalah...', ['Padat', 'Cair', 'Gas', 'Plasma'], 0, 'Zat padat partikelnya sangat rapat.', 'Benda keras seperti kayu.');
addQ('IPA', 'SMP', 7, 'Pencemaran Lingkungan', 'Hujan asam terjadi akibat tingginya gas...', ['Oksigen', 'Nitrogen', 'Sulfur dioksida', 'Helium'], 2, 'Belerang (Sulfur) dari pabrik bereaksi dengan uap air.', 'Polusi dari asap pabrik.');
addQ('IPA', 'SMP', 8, 'Usaha dan Pesawat Sederhana', 'Gunting adalah pesawat sederhana jenis...', ['Katrol', 'Bidang Miring', 'Tuas Golongan 1', 'Tuas Golongan 2'], 2, 'Titik tumpu berada di antara kuasa dan beban.', 'Seperti jungkat-jungkit.');
addQ('IPA', 'SMP', 8, 'Struktur Tumbuhan', 'Jaringan yang mengangkut air dari akar ke daun adalah...', ['Floem', 'Xilem', 'Kambium', 'Epidermis'], 1, 'Xilem mengangkut air (ke atas).', 'Xilem (air).');
addQ('IPA', 'SMP', 9, 'Sistem Reproduksi', 'Tempat pembuahan (fertilisasi) pada manusia terjadi di...', ['Ovarium', 'Tuba falopi', 'Uterus', 'Vagina'], 1, 'Sel telur bertemu sperma di Tuba falopi (Oviduk).', 'Saluran telur.');
addQ('IPA', 'SMP', 9, 'Bioteknologi Modern', 'Hewan hasil kloning pertama di dunia adalah domba bernama...', ['Daisy', 'Dolly', 'Molly', 'Sally'], 1, 'Kloning domba Dolly tahun 1996.', 'Namanya berawalan D.');
addQ('IPA', 'SMP', 7, 'Kalor', 'Perpindahan panas melalui pancaran tanpa zat perantara disebut...', ['Konduksi', 'Konveksi', 'Radiasi', 'Isolasi'], 2, 'Contoh: Panas matahari ke bumi.', 'Bentuk pancaran energi.');
addQ('IPA', 'SMP', 8, 'Bunyi', 'Kelelawar menggunakan pantulan bunyi untuk mencari mangsa (ekolokasi) jenis...', ['Infrasonik', 'Audiosonik', 'Ultrasonik', 'Supersonik'], 2, 'Ultrasonik > 20.000 Hz.', 'Bunyi dengan frekuensi sangat tinggi.');
addQ('IPA', 'SMP', 9, 'Atom', 'Partikel penyusun atom yang bermuatan negatif adalah...', ['Proton', 'Neutron', 'Elektron', 'Nukleus'], 2, 'Elektron bergerak mengelilingi inti atom.', 'Berawalan E.');
addQ('IPA', 'SMP', 9, 'Teknologi Ramah Lingkungan', 'Biogas utamanya mengandung gas...', ['Oksigen', 'Metana', 'Karbon monoksida', 'Helium'], 1, 'Gas metana (CH4) mudah terbakar dan dihasilkan dari kotoran.', 'Sering keluar dari pembusukan kotoran hewan.');

// ==========================================
// PPKN
// ==========================================
// SD
addQ('PPKN', 'SD', 2, 'Tolong Menolong', 'Bila teman terjatuh, kita sebaiknya...', ['Menertawakan', 'Melihat saja', 'Menolong', 'Meninggalkan'], 2, 'Menolong teman adalah perbuatan terpuji.', 'Sikap yang baik.');
addQ('PPKN', 'SD', 2, 'Disiplin', 'Datang ke sekolah tepat waktu adalah contoh sikap...', ['Malas', 'Disiplin', 'Sombong', 'Pemarah'], 1, 'Disiplin waktu penting sebagai pelajar.', 'Taat pada aturan waktu.');
addQ('PPKN', 'SD', 3, 'Musyawarah', 'Penyelesaian masalah bersama sebaiknya dilakukan dengan...', ['Musyawarah', 'Bertengkar', 'Diam', 'Paksaan'], 0, 'Musyawarah untuk mufakat.', 'Berdiskusi bersama.');
addQ('PPKN', 'SD', 3, 'Semboyan', 'Dasar negara Indonesia adalah...', ['Garuda', 'UUD 1945', 'Pancasila', 'Bhinneka Tunggal Ika'], 2, 'Pancasila adalah pondasi / dasar negara.', 'Lima sila.');
addQ('PPKN', 'SD', 4, 'Keragaman Budaya', 'Tari Kecak berasal dari daerah...', ['Jawa', 'Bali', 'Sumatera', 'Papua'], 1, 'Tari Kecak sangat terkenal di pulau Dewata (Bali).', 'Pulau Dewata.');
addQ('PPKN', 'SD', 4, 'Simbol Negara', 'Burung Garuda menengok ke arah...', ['Kiri', 'Bawah', 'Kanan', 'Atas'], 2, 'Garuda Pancasila menengok ke kanan.', 'Arah kebaikan.');
addQ('PPKN', 'SD', 5, 'Nilai Pancasila', 'Gotong royong sesuai dengan pengamalan sila ke...', ['Dua', 'Tiga', 'Empat', 'Lima'], 1, 'Sila ketiga (Persatuan Indonesia) mencakup gotong royong.', 'Pohon beringin.');
addQ('PPKN', 'SD', 5, 'Wilayah Indonesia', 'Provinsi paling timur di Indonesia adalah...', ['Aceh', 'Maluku', 'Papua', 'Nusa Tenggara'], 2, 'Papua terletak di ujung timur.', 'Merauke ada di provinsi ini.');
addQ('PPKN', 'SD', 6, 'Pahlawan', 'Bapak Proklamator Indonesia adalah...', ['Bung Tomo', 'Ir. Soekarno & Moh. Hatta', 'Pangeran Diponegoro', 'Jenderal Sudirman'], 1, 'Soekarno-Hatta memproklamasikan kemerdekaan.', 'Dua pahlawan yang membacakan teks proklamasi.');
addQ('PPKN', 'SD', 6, 'Kerja Sama Internasional', 'Markas besar PBB berada di negara...', ['Inggris', 'Perancis', 'Swiss', 'Amerika Serikat'], 3, 'Di New York, Amerika Serikat.', 'Negara Paman Sam.');

// SMP
addQ('PPKN', 'SMP', 7, 'Perumusan Pancasila', 'Siapa yang mengusulkan nama Pancasila?', ['Moh. Yamin', 'Soepomo', 'Soekarno', 'Hatta'], 2, 'Soekarno mengusulkan dalam pidatonya 1 Juni 1945.', 'Presiden pertama RI.');
addQ('PPKN', 'SMP', 7, 'Aturan Hukum', 'Hukum yang mengatur hubungan antar individu disebut hukum...', ['Pidana', 'Perdata', 'Tata Negara', 'Internasional'], 1, 'Hukum perdata bersifat privat.', 'Berawalan P, berkaitan dengan hak pribadi.');
addQ('PPKN', 'SMP', 8, 'Sumpah Pemuda', 'Bahasa persatuan yang diikrarkan pada Sumpah Pemuda adalah...', ['Bahasa Melayu', 'Bahasa Jawa', 'Bahasa Indonesia', 'Bahasa Daerah'], 2, 'Kami putra putri Indonesia menjunjung bahasa persatuan, Bahasa Indonesia.', 'Bahasa resmi kita.');
addQ('PPKN', 'SMP', 8, 'Sistem Pemerintahan', 'Lembaga yang bertugas membuat undang-undang adalah...', ['Eksekutif', 'Yudikatif', 'Legislatif', 'Federatif'], 2, 'DPR adalah lembaga legislatif.', 'Parlemen.');
addQ('PPKN', 'SMP', 9, 'Kedaulatan Rakyat', 'Pemegang kekuasaan eksekutif di Indonesia adalah...', ['DPR', 'Presiden', 'MPR', 'MA'], 1, 'Presiden melaksanakan pemerintahan.', 'Kepala pemerintahan.');
addQ('PPKN', 'SMP', 9, 'Otonomi Daerah', 'Kepala daerah tingkat provinsi adalah...', ['Bupati', 'Walikota', 'Gubernur', 'Menteri'], 2, 'Gubernur memimpin provinsi.', 'Dipilih dalam Pilkada Provinsi.');
addQ('PPKN', 'SMP', 7, 'Semangat Kebangsaan', 'Sikap rela berkorban demi bangsa dan negara disebut...', ['Chauvinisme', 'Patriotisme', 'Nasionalisme', 'Egoisme'], 1, 'Patriot berarti pahlawan yang rela berkorban.', 'Semangat pahlawan.');
addQ('PPKN', 'SMP', 8, 'Lembaga Negara', 'Yang mengadili pada tingkat kasasi adalah...', ['Pengadilan Negeri', 'Pengadilan Tinggi', 'Mahkamah Konstitusi', 'Mahkamah Agung'], 3, 'Mahkamah Agung (MA) adalah peradilan tertinggi.', 'Berada di puncak peradilan.');
addQ('PPKN', 'SMP', 9, 'Bela Negara', 'Pasal yang mengatur pertahanan dan keamanan negara adalah...', ['Pasal 27', 'Pasal 29', 'Pasal 30', 'Pasal 31'], 2, 'Pasal 30 UUD 1945.', 'Angkanya bulat puluhan.');
addQ('PPKN', 'SMP', 9, 'Hubungan Internasional', 'Asas hukum internasional yang menghargai hukum negara lain disebut...', ['Pacta Sunt Servanda', 'Teritorial', 'Kebangsaan', 'Courtesy'], 3, 'Courtesy adalah asas kehormatan / saling menghargai.', 'Berasal dari bahasa Inggris yang berarti kesopanan.');

// ==========================================
// BAHASA INGGRIS
// ==========================================
// SD
addQ('BAHASA_INGGRIS', 'SD', 2, 'Fruit', 'Pisang dalam bahasa Inggris adalah...', ['Apple', 'Grape', 'Banana', 'Mango'], 2, 'Banana adalah pisang.', 'Kuning dan panjang.');
addQ('BAHASA_INGGRIS', 'SD', 2, 'Body Parts', 'Mata dalam bahasa Inggris adalah...', ['Nose', 'Ear', 'Eye', 'Hair'], 2, 'Eye = mata.', 'Bisa untuk melihat.');
addQ('BAHASA_INGGRIS', 'SD', 3, 'Adjectives', 'Bahasa Inggris dari kata "Senang" adalah...', ['Sad', 'Angry', 'Happy', 'Tired'], 2, 'Happy = senang.', 'Jika diberi hadiah, rasanya...');
addQ('BAHASA_INGGRIS', 'SD', 3, 'Things in Classroom', 'Papan tulis bahasa Inggrisnya...', ['Chair', 'Table', 'Blackboard', 'Book'], 2, 'Blackboard / Whiteboard.', 'Ada kata board-nya.');
addQ('BAHASA_INGGRIS', 'SD', 4, 'Prepositions', 'Buku berada "di atas" meja. Di atas in English is...', ['In', 'Under', 'On', 'Behind'], 2, 'On = menempel di atas permukaan.', 'Terdiri dari 2 huruf awalan O.');
addQ('BAHASA_INGGRIS', 'SD', 4, 'Clothes', 'Sepatu bahasa Inggrisnya...', ['Shirt', 'Hat', 'Shoes', 'Pants'], 2, 'Shoes dipakai di kaki.', 'Bentuk jamak berakhiran S.');
addQ('BAHASA_INGGRIS', 'SD', 5, 'Hobbies', 'Saya suka berenang. "Berenang" is...', ['Reading', 'Swimming', 'Singing', 'Cooking'], 1, 'Swim = renang.', 'Aktivitas di air.');
addQ('BAHASA_INGGRIS', 'SD', 5, 'Transport', 'Kereta api dalam bahasa Inggris...', ['Bus', 'Car', 'Plane', 'Train'], 3, 'Train = kereta.', 'Mirip dengan kata training (tapi beda arti).');
addQ('BAHASA_INGGRIS', 'SD', 6, 'Describing People', 'She is very "cantik". Cantik is...', ['Handsome', 'Ugly', 'Beautiful', 'Strong'], 2, 'Beautiful untuk perempuan cantik.', 'Berawalan B.');
addQ('BAHASA_INGGRIS', 'SD', 6, 'Question Words', 'Kata tanya untuk menanyakan Tempat adalah...', ['What', 'Who', 'Where', 'When'], 2, 'Where = Di mana.', 'Berawalan Wh.');

// SMP
addQ('BAHASA_INGGRIS', 'SMP', 7, 'Articles', 'I have ... apple.', ['a', 'an', 'the', 'some'], 1, 'Apple berawalan huruf vokal (a,i,u,e,o).', 'Gunakan an.');
addQ('BAHASA_INGGRIS', 'SMP', 7, 'Daily Routine', 'She ... to school everyday.', ['go', 'goes', 'going', 'went'], 1, 'Present tense untuk subjek She menggunakan V1+s/es.', 'Ada es-nya.');
addQ('BAHASA_INGGRIS', 'SMP', 8, 'Modal Verbs', 'You ... wear uniform at school.', ['must', 'can', 'may', 'would'], 0, 'Must menunjukkan keharusan mutlak.', 'Wajib / harus.');
addQ('BAHASA_INGGRIS', 'SMP', 8, 'Continuous Tense', 'They are ... football right now.', ['play', 'plays', 'played', 'playing'], 3, 'To be + V-ing untuk kegiatan yang sedang berlangsung.', 'Ada akhiran -ing.');
addQ('BAHASA_INGGRIS', 'SMP', 9, 'Passive Voice 2', 'The window ... broken by him.', ['were', 'is', 'was', 'am'], 2, 'Subject the window (tunggal), maka to be pasif (lampau) = was.', 'Singular past to be.');
addQ('BAHASA_INGGRIS', 'SMP', 9, 'Relative Pronouns', 'The man ... is standing there is my uncle.', ['who', 'which', 'whom', 'whose'], 0, 'Who digunakan mengganti subjek orang.', 'Menggantikan kata The man sebagai subjek.');
addQ('BAHASA_INGGRIS', 'SMP', 7, 'Greetings', 'How do you do? Tanggapannya adalah...', ['I am fine', 'How do you do', 'Nice to meet you', 'Goodbye'], 1, 'Direspon dengan kalimat yang sama.', 'Sama persis.');
addQ('BAHASA_INGGRIS', 'SMP', 8, 'Descriptive Text', 'Teks yang mendeskripsikan ciri-ciri hewan secara umum adalah...', ['Descriptive', 'Narrative', 'Report', 'Procedure'], 2, 'Report text untuk deskripsi ilmiah/umum.', 'Sering tertukar dengan descriptive.');
addQ('BAHASA_INGGRIS', 'SMP', 9, 'Agreement', 'A: I think we should go. B: I entirely ... with you.', ['disagree', 'think', 'agree', 'see'], 2, 'Agree = setuju.', 'Kata lain dari setuju.');
addQ('BAHASA_INGGRIS', 'SMP', 9, 'Tag Question', 'You are a student, ...?', ['aren\'t you', 'are you', 'don\'t you', 'do you'], 0, 'Kalimat positif (+) maka tag-nya negatif (-).', 'Kebalikan dari are.');

db.questionBank = questions;
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 ADDITIONAL questions (Total: ' + questions.length + ')!');
