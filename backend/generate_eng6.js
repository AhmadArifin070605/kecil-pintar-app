const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 6 BAHASA_INGGRIS just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'BAHASA_INGGRIS' && q.classLevel === 6));
const questions = db.questionBank;

let idCounter = 15000;

function addQ(cLevel, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `eng_sd${cLevel}_${idCounter++}`,
    subject: 'BAHASA_INGGRIS',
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

// =================== KELAS 6 ===================
const k6b1 = "Unit 1: I Think It Is a Good Movie";
addQ(6, k6b1, 'Ungkapan yang tepat untuk menyatakan pendapat pribadi adalah...', ['I am sorry', 'I think... (Menurut saya...)', 'Thank you', 'Where are you?'], 1, 'I think / In my opinion digunakan untuk berpendapat.', 'Think = Berpikir/Menurut.');
addQ(6, k6b1, 'Jika kamu SETUJU dengan pendapat seseorang, kamu akan berkata...', ['I disagree', 'I don\'t know', 'I agree (Saya setuju)', 'You are wrong'], 2, 'Agree = Setuju.', 'Agree.');
addQ(6, k6b1, 'Jika kamu TIDAK SETUJU dengan pendapat temanmu, kamu akan berkata...', ['I disagree (Saya tidak setuju)', 'I agree with you', 'It is a good idea', 'Yes, sure'], 0, 'Disagree = Tidak setuju.', 'Bentuk negatif dari agree (dis-).');
addQ(6, k6b1, '"In my opinion, this book is very interesting." Kata "Opinion" artinya...', ['Buku', 'Opini / Pendapat', 'Gambar', 'Menarik'], 1, 'Opinion sama seperti opini/pendapat.', 'Pendapat.');
addQ(6, k6b1, '"I think the movie is boring." Kata "Boring" artinya...', ['Sangat seru', 'Menakutkan', 'Membosankan', 'Menarik'], 2, 'Boring = Membosankan (membuat mengantuk).', 'Bosan.');
addQ(6, k6b1, 'Anton: "I think mathematics is very difficult." (Saya rasa matematika sangat sulit). \nBudi: "... It is very easy for me." (Budi merasa itu mudah). \nJawaban Budi yang tepat adalah...', ['I agree', 'I think so', 'I disagree (Saya tidak setuju)', 'Yes, you are right'], 2, 'Budi merasa mudah, berarti Budi tidak setuju dengan Anton.', 'Budi beda pendapat.');
addQ(6, k6b1, 'Ungkapan untuk menanyakan pendapat seseorang adalah...', ['What is your name?', 'How are you?', 'What do you think about...? (Apa pendapatmu tentang...?)', 'Where do you live?'], 2, 'What do you think = Apa yang kamu pikirkan/pendapatmu.', 'What do you think...?');
addQ(6, k6b1, 'Kata sifat (adjective) yang berarti "Sangat menarik / seru" adalah...', ['Boring', 'Interesting', 'Bad', 'Lazy'], 1, 'Interesting = Menarik.', 'Awalannya In...');
addQ(6, k6b1, 'The opposite (Lawan kata) of "Good" (Bagus/Baik) is...', ['Beautiful', 'Smart', 'Bad (Buruk)', 'Clean'], 2, 'Bad = Jelek/Buruk.', 'Jelek.');
addQ(6, k6b1, 'Teacher: "Do you agree with this rule?" Student: "..., it is a good rule." (Student menyukainya).', ['No, I disagree', 'Yes, I agree', 'I don\'t know', 'I hate it'], 1, 'Karena aturannya bagus (good rule), maka siswa setuju.', 'Ya, saya setuju.');

const k6b2 = "Unit 2: When I Was a Child";
addQ(6, k6b2, 'Pola Past Continuous Tense (kejadian sedang berlangsung di masa lalu) menggunakan To Be...', ['Am / Is / Are', 'Do / Does', 'Was / Were', 'Will / Going to'], 2, 'Was dan Were adalah to be lampau.', 'Bentuk lampau dari am/is/are.');
addQ(6, k6b2, 'I ... (sedang) sleeping when my mother knocked the door.', ['am', 'were', 'was', 'is'], 2, 'Subjek I pasangannya Was (I was sleeping).', 'Pasangan subjek I tunggal.');
addQ(6, k6b2, 'They ... (sedang) playing football when it started to rain yesterday.', ['am', 'were', 'was', 'is'], 1, 'Subjek They (jamak) pasangannya Were.', 'Banyak orang (Were).');
addQ(6, k6b2, 'Kata penghubung "When" dalam konteks kejadian lampau (When I was a child...) artinya...', ['Kapan', 'Ketika / Saat', 'Di mana', 'Siapa'], 1, 'When sebagai konjungsi berarti Ketika.', 'Sewaktu / Ketika.');
addQ(6, k6b2, 'Kata penghubung "While" (While I was sleeping...) artinya...', ['Sementara / Sedang berlangsung', 'Karena', 'Tetapi', 'Jika'], 0, 'While digunakan saat dua kejadian berlangsung bersamaan.', 'Selagi / Sementara.');
addQ(6, k6b2, '"When I was a child" artinya...', ['Ketika saya masih anak-anak', 'Ketika saya menangis', 'Ketika saya tidur', 'Ketika saya bahagia'], 0, 'Child = Anak-anak.', 'Masih kecil.');
addQ(6, k6b2, 'I was watching TV ... my father arrived. (Saya sedang menonton TV *ketika* ayah tiba).', ['where', 'when', 'who', 'why'], 1, 'When = Ketika.', 'W-h-e-n.');
addQ(6, k6b2, 'She ... (was/were) reading a book last night.', ['were', 'are', 'was', 'is'], 2, 'Subjek She (tunggal) menggunakan Was.', 'Satu orang perempuan.');
addQ(6, k6b2, 'Bentuk V-ing dari kata kerja "Write" (Menulis) adalah...', ['Writeing', 'Writing', 'Wrote', 'Written'], 1, 'Huruf "e" di akhir dihilangkan lalu ditambah -ing.', 'Hilangkan huruf E.');
addQ(6, k6b2, 'Kalimat mana yang menceritakan dua hal di masa lampau? (Past Continuous + Simple Past)', ['I will go to school.', 'I am reading now.', 'I was taking a bath when the phone rang.', 'I sleep every night.'], 2, 'Ada kata was + v-ing dan Verb 2 (rang).', 'Ada "was" dan "rang".');

const k6b3 = "Unit 3: Modern Technology";
addQ(6, k6b3, 'Benda elektronik genggam pintar untuk menelepon, internet, dan foto adalah...', ['Television', 'Radio', 'Smartphone', 'Printer'], 2, 'Smart = Pintar, Phone = Telepon.', 'Telepon pintar.');
addQ(6, k6b3, 'Komputer yang bisa dilipat dan dibawa ke mana-mana disebut...', ['Desktop', 'Laptop', 'Mouse', 'Keyboard'], 1, 'Lap = Pangkuan, Top = Atas. Komputer pangkuan.', 'Bisa dilipat ke tas.');
addQ(6, k6b3, 'Jaringan komputer global yang menghubungkan seluruh dunia (Website/Google) adalah...', ['Internet', 'Bluetooth', 'Printer', 'Cable'], 0, 'Interconnected Network.', 'Internet.');
addQ(6, k6b3, 'Mesin untuk mencetak dokumen/foto dari komputer ke selembar kertas disebut...', ['Mouse', 'Keyboard', 'Monitor', 'Printer'], 3, 'Print = Mencetak.', 'Pencetak kertas.');
addQ(6, k6b3, 'Aplikasi seperti Instagram, Facebook, dan TikTok termasuk dalam kategori...', ['Social media', 'Hardware', 'Hardware store', 'Printer'], 0, 'Media untuk bersosialisasi secara online.', 'Medsos.');
addQ(6, k6b3, 'Manfaat dari Internet adalah (dalam bahasa Inggris)...', ['To make pollution', 'To find information quickly (Mencari informasi dengan cepat)', 'To sleep easily', 'To print paper'], 1, 'Find = Mencari, Info = Informasi.', 'Cari bahan PR.');
addQ(6, k6b3, 'Pesan tertulis elektronik yang dikirim melalui jaringan internet (seperti Gmail/Yahoo) disebut...', ['Letter', 'Postcard', 'E-mail (Electronic Mail)', 'Stamp'], 2, 'Mail = Surat, E = Elektronik.', 'Surat elektronik.');
addQ(6, k6b3, 'Perangkat untuk mengetik huruf pada komputer disebut...', ['Mouse', 'Keyboard', 'Screen', 'Printer'], 1, 'Key = Kunci/Tombol, Board = Papan.', 'Papan ketik.');
addQ(6, k6b3, 'Layar yang menampilkan gambar pada komputer disebut...', ['Monitor / Screen', 'Keyboard', 'Speaker', 'Mouse'], 0, 'Screen = Layar.', 'Layar visual.');
addQ(6, k6b3, '"Download" file dari internet artinya...', ['Mengunggah ke internet', 'Mengunduh/Menyimpan dari internet ke perangkat kita', 'Menghapus file', 'Mencetak kertas'], 1, 'Mengambil data dari server.', 'Ambil data/Unduh.');

const k6b4 = "Unit 4: Let's Save Energy";
addQ(6, k6b4, 'Pemanasan bumi akibat polusi udara dan efek rumah kaca secara global disebut...', ['Global warming', 'Global cooling', 'Save energy', 'Recycle'], 0, 'Warm = Hangat/Panas.', 'Bumi makin panas.');
addQ(6, k6b4, 'Apa yang harus dilakukan saat keluar dari ruangan agar menghemat listrik?', ['Turn on the lamp', 'Turn off the lamp (Matikan lampu)', 'Break the lamp', 'Buy a new lamp'], 1, 'Turn off = Mematikan (Switch off).', 'Dimatikan.');
addQ(6, k6b4, 'Untuk menjaga ketersediaan air bersih di bumi, kita harus... air saat menggosok gigi.', ['Turn off the tap (Mematikan keran air)', 'Leave the tap open (Biarkan mengalir terus)', 'Drink all the water', 'Throw the water'], 0, 'Matikan keran jika tidak sedang dibilas.', 'Tutup kerannya.');
addQ(6, k6b4, 'Bahan bakar fosil (seperti bensin/batu bara) adalah energi yang bisa...', ['Run out (Habis)', 'Never end (Tidak pernah habis)', 'Renewable (Bisa diperbarui cepat)', 'Useless'], 0, 'Fosil butuh jutaan tahun dan jumlahnya terbatas.', 'Bisa ludes/habis.');
addQ(6, k6b4, 'Energi terbarukan (Renewable energy) yang ramah lingkungan bersumber dari alam, KECUALI...', ['Matahari (Sun)', 'Angin (Wind)', 'Batu Bara (Coal)', 'Air (Water)'], 2, 'Batu bara menimbulkan polusi dan bisa habis.', 'Bahan tambang kotor.');
addQ(6, k6b4, '"Reduce plastic waste" artinya...', ['Perbanyak sampah plastik', 'Mengurangi sampah/limbah plastik', 'Membeli plastik baru', 'Membakar plastik'], 1, 'Reduce = Mengurangi.', 'Kurangi.');
addQ(6, k6b4, 'Cara terbaik pergi ke sekolah terdekat untuk mengurangi emisi gas beracun kendaraan adalah...', ['By airplane', 'By sports car', 'By bicycle or walking (Sepeda / Jalan kaki)', 'By big truck'], 2, 'Tanpa asap knalpot dan hemat bensin.', 'Gerak badan.');
addQ(6, k6b4, '"Switch off the TV if you don\'t watch it." Artinya...', ['Nyalakan TV terus', 'Matikan TV jika tidak ditonton', 'Jual TV-nya', 'Tonton TV setiap saat'], 1, 'Switch off = Matikan.', 'Dimatikan.');
addQ(6, k6b4, 'Kertas terbuat dari pohon. Jika kita menghemat kertas, berarti kita menyelamatkan...', ['Trees (Pepohonan di hutan)', 'Fish (Ikan)', 'Sun (Matahari)', 'Stars'], 0, 'Menebang pohon untuk bikin kertas.', 'Hutan.');
addQ(6, k6b4, 'Pesannya adalah: "Save the Earth for our..." (Jaga bumi untuk masa depan...).', ['Future', 'Past', 'Yesterday', 'History'], 0, 'Future = Masa depan.', 'Hari esok/masa depan.');

const k6b5 = "Unit 5: Narrative Texts";
addQ(6, k6b5, 'Cerita narasi fiktif yang tokoh-tokohnya adalah HEWAN (seperti Kancil dan Buaya) disebut...', ['Legend', 'Fable (Fabel)', 'Fairy Tale', 'Myth'], 1, 'Cerita binatang yang bisa bicara.', 'F-a-b-e-l.');
addQ(6, k6b5, 'Cerita rakyat tentang asal-usul suatu tempat (seperti Tangkuban Perahu, Danau Toba) disebut...', ['Fable', 'Legend (Legenda)', 'Science Fiction', 'Biography'], 1, 'Kisah sejarah masa lalu lokal.', 'L-e-g-e-n-d.');
addQ(6, k6b5, 'Cerita dongeng dengan unsur keajaiban, peri, dan penyihir (seperti Cinderella, Snow White) disebut...', ['Fable', 'Legend', 'Fairy Tale (Dongeng Peri)', 'News'], 2, 'Fairy = Peri pembawa keajaiban.', 'Dongeng magic.');
addQ(6, k6b5, 'Tokoh protagonis (baik) dan antagonis (jahat) dalam sebuah cerita bahasa Inggrisnya disebut...', ['Setting', 'Plot', 'Characters (Karakter/Tokoh)', 'Theme'], 2, 'Characters = Para pemain di dalam cerita.', 'Tokoh-tokoh.');
addQ(6, k6b5, 'Tempat dan waktu terjadinya sebuah cerita narasi disebut...', ['Characters', 'Setting (Latar tempat/waktu)', 'Plot', 'Moral value'], 1, 'Setting = Latar / Setting tempat.', 'Tempat kejadian.');
addQ(6, k6b5, 'Alur maju/mundur peristiwa dalam cerita dari awal konflik hingga akhir penyelesaian disebut...', ['Plot (Alur cerita)', 'Setting', 'Characters', 'Title'], 0, 'Jalan cerita.', 'Alur cerita/Plot.');
addQ(6, k6b5, 'Pesan mendidik atau nasihat baik yang bisa kita ambil di akhir cerita narasi disebut...', ['Plot', 'Setting', 'Moral value (Pesan Moral)', 'Author'], 2, 'Moral = Pesan etika (kebaikan/keburukan).', 'Nasihat baik cerita.');
addQ(6, k6b5, 'Kalimat pembuka yang sangat sering digunakan dalam cerita dongeng zaman dahulu adalah...', ['Once upon a time... (Pada zaman dahulu kala...)', 'Tomorrow morning...', 'In the future...', 'Hello everyone...'], 0, 'Once upon a time...', 'Pada suatu ketika...');
addQ(6, k6b5, 'The "Malin Kundang" story is an example of a...', ['Fable', 'Fairy Tale', 'Legend (Legenda dari Sumatra Barat)', 'Comedy'], 2, 'Kisah asal usul batu kutukan manusia.', 'Asal usul legenda.');
addQ(6, k6b5, 'In a Fable, the animals can ... (seperti manusia dalam cerita).', ['Fly to the moon', 'Speak and act like humans (Bicara & bertingkah)', 'Build a car', 'Become a robot'], 1, 'Binatang bisa berdialog satu sama lain.', 'Bisa ngomong/bertingkah.');

const k6b6 = "Unit 6: Tourist Destinations";
addQ(6, k6b6, 'Tempat wisata sejarah berupa candi/kuil batu kuno (seperti Borobudur) dalam bahasa Inggris disebut...', ['Beach', 'Temple (Candi)', 'Mountain', 'Lake'], 1, 'Temple = Candi / Tempat ibadah kuno.', 'Candi budha/hindu.');
addQ(6, k6b6, 'Wisata alam dengan pasir putih dan ombak laut disebut...', ['Mountain', 'Lake', 'Beach (Pantai)', 'Waterfall'], 2, 'Kuta Beach, Sanur Beach.', 'Pantai.');
addQ(6, k6b6, 'Benda kerajinan khas atau makanan kecil yang dibeli untuk oleh-oleh dibawa pulang disebut...', ['Souvenir', 'Garbage', 'Ticket', 'Money'], 0, 'Cinderamata.', 'Beli oleh-oleh (S...).');
addQ(6, k6b6, 'Orang asing/luar kota yang datang berlibur berkunjung ke tempat wisata disebut...', ['Teacher', 'Tourist (Turis/Wisatawan)', 'Police', 'Pilot'], 1, 'Orang yang melakukan Tour.', 'Turis.');
addQ(6, k6b6, 'Kertas/Kartu izin masuk yang harus dibeli sebelum masuk taman bermain atau kebun binatang disebut...', ['Souvenir', 'Map', 'Ticket (Tiket)', 'Passport'], 2, 'Karcis masuk.', 'Karcis.');
addQ(6, k6b6, 'Peta penunjuk jalan untuk memudahkan wisatawan agar tidak tersesat adalah...', ['Map', 'Ticket', 'Hat', 'Money'], 0, 'Kertas berisi gambar denah.', 'M-a-p.');
addQ(6, k6b6, 'Jika ingin melihat hewan-hewan buas eksotis yang dilindungi dari seluruh dunia di satu tempat kota, turis pergi ke...', ['Museum', 'Zoo (Kebun Binatang)', 'Beach', 'Temple'], 1, 'Tempat berbagai macam binatang dikumpulkan.', 'Ragunan (Z..).');
addQ(6, k6b6, '"Mount Bromo is a beautiful..." (Gunung Bromo adalah ... yang indah).', ['Beach', 'Lake', 'Mountain (Gunung)', 'River'], 2, 'Mount = Singkatan dari Mountain.', 'Gunung.');
addQ(6, k6b6, 'Tempat wisata berupa air terjun deras (seperti Niagara) bahasa Inggrisnya...', ['Lake', 'River', 'Waterfall', 'Beach'], 2, 'Water = Air, Fall = Jatuh.', 'Air yang jatuh.');
addQ(6, k6b6, 'Orang (pemandu) yang bertugas menjelaskan sejarah dan memandu turis keliling wisata disebut...', ['Security', 'Tour Guide (Pemandu Wisata)', 'Cashier', 'Janitor'], 1, 'Guide = Pembimbing/Penunjuk jalan.', 'Pemandu turis.');

const k6b7 = "Unit 7: What Will You Do After Graduation?";
addQ(6, k6b7, 'Lulus dari sekolah dasar (SD) dalam bahasa Inggris disebut...', ['Graduation / Graduate', 'Fail', 'Drop out', 'Study'], 0, 'Wisuda / Kelulusan tamat belajar.', 'G-r-a-d-u-a-t-i-o-n.');
addQ(6, k6b7, 'Sekolah Menengah Pertama (SMP) dalam tingkatan bahasa Inggris sering disamakan dengan...', ['Kindergarten (TK)', 'Elementary School (SD)', 'Junior High School (SMP)', 'University (Kampus)'], 2, 'Junior High School = SMP.', 'Jenjang setelah SD (Elementary).');
addQ(6, k6b7, 'Sekolah Dasar (SD) dalam bahasa Inggris adalah...', ['Senior High', 'Elementary School', 'Junior High', 'University'], 1, 'Element = Dasar.', 'E-l-e-m-e-n-t-a-r-y.');
addQ(6, k6b7, 'Ungkapan perpisahan kepada teman saat lulus adalah...', ['Hello', 'Good morning', 'Goodbye and good luck! (Selamat tinggal & semoga sukses)', 'How are you?'], 2, 'Mengucapkan selamat jalan.', 'Bye bye.');
addQ(6, k6b7, 'Untuk menyatakan terima kasih kepada guru yang telah mendidik selama 6 tahun...', ['I hate you', 'Thank you very much for everything', 'Where are you?', 'Goodbye'], 1, 'Thank you = Terima kasih.', 'Ucapan terima kasih.');
addQ(6, k6b7, 'Jika kamu ingin mendaftar ke SMP favorit, kamu harus belajar giat untuk persiapan "Ujian Akhir". Ujian dalam bahasa Inggris adalah...', ['Holiday', 'Examination / Test (Ujian)', 'Graduation', 'Party'], 1, 'Test kemampuan.', 'T-e-s-t.');
addQ(6, k6b7, 'Acara pesta kelulusan merayakan selesainya sekolah disebut...', ['Birthday party', 'Farewell / Graduation Party (Pesta Perpisahan)', 'Wedding party', 'Dinner'], 1, 'Farewell = Perpisahan.', 'Pesta tamat belajar.');
addQ(6, k6b7, '"I hope you will be successful." Kata "Successful" artinya...', ['Gagal', 'Sukses / Berhasil', 'Malas', 'Marah'], 1, 'Success = Sukses.', 'Sukses.');
addQ(6, k6b7, '"What is your ambition?" / "What is your dream?" Pertanyaan ini menanyakan tentang...', ['Cita-cita / Impian masa depan', 'Nama lengkap', 'Alamat rumah', 'Uang jajan'], 0, 'Ambition/Dream (Mimpi di masa depan akan jadi apa).', 'Cita-cita saat besar nanti.');
addQ(6, k6b7, 'I want to ... (melanjutkan) my study to Junior High School.', ['Continue', 'Stop', 'Fail', 'Sleep'], 0, 'Continue = Melanjutkan (ke tahap berikutnya).', 'Terus maju/Lanjut.');

const k6b8 = "Unit 8: Final Review and Practice";
addQ(6, k6b8, '(Reading) "Budi goes to the library every break time. He loves reading history books." \nWhat is Budi\'s hobby?', ['Playing football', 'Eating', 'Reading books (Membaca buku)', 'Sleeping'], 2, 'Di teks tertulis "He loves reading...".', 'Membaca.');
addQ(6, k6b8, '(Grammar) "Yesterday, my mother ... a delicious cake in the kitchen." (Bentuk Past Tense)', ['Make', 'Makes', 'Made', 'Making'], 2, 'Made adalah bentuk lampau (Irregular) dari Make.', 'Bentuk lampau (Verb 2).');
addQ(6, k6b8, '(Grammar) "Look! The monkey ... a banana right now." (Sedang terjadi - Present Continuous)', ['Is eating', 'Ate', 'Eat', 'Eats'], 0, 'Right now = Sekarang. Pakai is + Verb-ing.', 'Ada to be "is" dan akhiran "-ing".');
addQ(6, k6b8, '(Vocabulary) The antonym (lawan kata) of "Expensive" (Mahal) is...', ['Cheap (Murah)', 'Rich', 'Big', 'Fast'], 0, 'Cheap = Harga murah terjangkau.', 'C-h-e-a-p.');
addQ(6, k6b8, '(Vocabulary) The synonym (persamaan kata) of "Smart" (Pintar) is...', ['Stupid', 'Lazy', 'Clever', 'Fat'], 2, 'Clever = Cerdas/Pintar.', 'C-l-e-v-e-r.');
addQ(6, k6b8, '(Grammar - Comparative) "A train is ... (panjang) than a bus." (Lebih panjang)', ['Longer', 'Longest', 'Long', 'More long'], 0, 'Long + er = Longer (Lebih panjang).', 'Akhiran -er.');
addQ(6, k6b8, '(Grammar - Superlative) "The elephant is the ... (berat) animal on land." (Paling berat)', ['Heavy', 'Heavier', 'Heaviest', 'More heavy'], 2, 'Heavy (berat) -> Paling berat (The Heaviest). Huruf y jadi i + est.', 'Akhiran -est.');
addQ(6, k6b8, '(Reading) "We must not cut down trees illegally. Trees give us oxygen and prevent flood." \nWhy do we need trees? Because...', ['They are expensive', 'They give us oxygen and prevent flood (Oksigen dan cegah banjir)', 'They are bad', 'They cause fire'], 1, 'Jawaban ada persis di dalam teks kalimat kedua.', 'Oksigen (O2).');
addQ(6, k6b8, '(Vocabulary) Orang yang bekerja memeriksa dan mematikan api saat kebakaran adalah...', ['Police', 'Firefighter (Pemadam Kebakaran)', 'Pilot', 'Doctor'], 1, 'Fire = Api, Fighter = Petarung.', 'Pemadam api.');
addQ(6, k6b8, 'Susun kata ini menjadi kalimat benar: "to - going - am - I - school"', ['I am school going to', 'I to school am going', 'I am going to school (Saya akan pergi ke sekolah)', 'School going to I am'], 2, 'Pola: S + to be + going to + Noun/Place.', 'Saya akan pergi...');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 questions for BAHASA_INGGRIS Kelas 6!');
