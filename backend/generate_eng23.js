const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 2,3 BAHASA_INGGRIS just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'BAHASA_INGGRIS' && q.classLevel >= 2 && q.classLevel <= 3));
const questions = db.questionBank;

let idCounter = 13000;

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

// =================== KELAS 2 ===================
const k2b1 = "Unit 1: What is This?";
addQ(2, k2b1, 'Teacher: "What is this?" (menunjuk sebuah tas). Student: "This is a ..."', ['Book', 'Pencil', 'Bag', 'Eraser'], 2, 'Bag artinya tas.', 'Digunakan untuk membawa buku.');
addQ(2, k2b1, 'Bahasa Inggris dari "Buku" adalah...', ['Bag', 'Book', 'Ruler', 'Pen'], 1, 'Book artinya buku.', 'B-o-o-k.');
addQ(2, k2b1, '"Eraser" dalam bahasa Indonesia artinya...', ['Penggaris', 'Pensil', 'Penghapus', 'Papan tulis'], 2, 'Eraser digunakan untuk menghapus tulisan pensil.', 'Untuk menghapus.');
addQ(2, k2b1, 'What is this? (Menunjuk penggaris panjang)', ['This is a ruler.', 'This is a pen.', 'This is a bag.', 'This is a book.'], 0, 'Ruler artinya penggaris.', 'Untuk menggaris.');
addQ(2, k2b1, 'Teacher: "Is this a pen?" (menunjuk pulpen). Student: "..."', ['Yes, it is.', 'No, it is not.', 'This is a bag.', 'I am fine.'], 0, 'Pertanyaan "Is this..." dijawab dengan Yes/No.', 'Jawabannya Iya.');
addQ(2, k2b1, 'Benda yang digunakan untuk menulis selain pensil adalah...', ['Bag', 'Ruler', 'Eraser', 'Pen'], 3, 'Pen artinya pulpen/pena.', 'Pulpen.');
addQ(2, k2b1, 'Kata "This" digunakan untuk menunjuk benda yang posisinya...', ['Sangat jauh', 'Dekat dengan kita', 'Tidak terlihat', 'Banyak sekali'], 1, 'This artinya "Ini" (untuk benda tunggal yang dekat).', 'Ini...');
addQ(2, k2b1, 'Jika gurumu bertanya "What is this?", kamu menjawab...', ['My name is Budi.', 'This is a pencil.', 'I am fine.', 'Good morning.'], 1, 'Guru menanyakan nama benda.', 'Menjawab nama benda.');
addQ(2, k2b1, 'Susun huruf ini menjadi kata yang benar: E - R - L - U - R', ['RULER', 'LURER', 'RERUL', 'RELUR'], 0, 'Ruler = Penggaris.', 'Berawalan huruf R.');
addQ(2, k2b1, 'Kata yang tepat untuk melengkapi kalimat: "This ... a book."', ['are', 'am', 'is', 'do'], 2, 'This selalu berpasangan dengan to be "is".', 'Pasangan This.');

const k2b2 = "Unit 2: I Have Four Pencils";
addQ(2, k2b2, 'Jika kamu memiliki 3 buah buku, kamu akan berkata...', ['I have three book.', 'I have three books.', 'I have two books.', 'I have three bag.'], 1, 'Benda lebih dari satu (plural) harus ditambah huruf "s" di belakangnya.', 'Ada huruf s di akhir kata benda.');
addQ(2, k2b2, 'Bahasa Inggris dari angka "Dua puluh lima" adalah...', ['Twenty one', 'Twenty five', 'Thirty five', 'Fifteen'], 1, 'Twenty = 20, Five = 5.', 'Dua puluh = Twenty.');
addQ(2, k2b2, 'Bahasa Inggris dari angka "Tiga puluh" adalah...', ['Twenty', 'Thirty', 'Forty', 'Fifty'], 1, 'Thirty artinya tiga puluh.', 'Mirip kata Three.');
addQ(2, k2b2, 'I have ... (40) pens.', ['Fourteen', 'Forty', 'Fifty', 'Twenty'], 1, 'Forty artinya empat puluh.', 'Angka 40.');
addQ(2, k2b2, 'Jika Budi punya 1 pensil dan Ani punya 2 pensil. Jumlah pensil mereka adalah...', ['Two pencils', 'Three pencils', 'Four pencils', 'One pencil'], 1, '1 + 2 = 3 (Three).', 'Tiga.');
addQ(2, k2b2, 'Bentuk plural (jamak) dari kata "Box" (kotak) adalah...', ['Boxs', 'Box', 'Boxes', 'Boxies'], 2, 'Kata yang berakhiran -x ditambah -es menjadi boxes.', 'Tambah es.');
addQ(2, k2b2, '"Fifty" dalam bahasa Indonesia adalah angka...', ['15', '5', '50', '25'], 2, 'Fifty = 50, Fifteen = 15.', 'Lima puluh.');
addQ(2, k2b2, 'Angka setelah twenty-nine (29) adalah...', ['Twenty-eight', 'Thirty', 'Thirty-one', 'Forty'], 1, 'Setelah 29 adalah 30 (Thirty).', 'Tiga puluh.');
addQ(2, k2b2, 'Berapa banyak huruf "s" pada kalimat "I have five pencils"?', ['Satu', 'Dua', 'Tiga', 'Tidak ada'], 0, 'Hanya pada kata pencil(s).', 'Akhiran jamak.');
addQ(2, k2b2, 'Hitung dalam bahasa Inggris: 21, 22, ..., 24.', ['Twenty-three', 'Twenty-five', 'Twenty-two', 'Thirty'], 0, 'Dua puluh tiga.', 'Angka 23.');

const k2b3 = "Unit 3: My Family";
addQ(2, k2b3, 'Bahasa Inggris dari "Ayah" adalah...', ['Mother', 'Brother', 'Father', 'Sister'], 2, 'Father artinya ayah.', 'F-a-t-h-e-r.');
addQ(2, k2b3, 'Orang tua perempuan (Ibu) dalam bahasa Inggris disebut...', ['Grandmother', 'Mother', 'Aunt', 'Sister'], 1, 'Mother artinya ibu.', 'M-o-t-h-e-r.');
addQ(2, k2b3, 'Saudara laki-laki disebut...', ['Brother', 'Sister', 'Uncle', 'Father'], 0, 'Brother = Saudara laki-laki.', 'Berawalan B.');
addQ(2, k2b3, '"Sister" artinya adalah...', ['Ayah', 'Ibu', 'Saudara perempuan', 'Kakek'], 2, 'Sister = Saudara perempuan.', 'Saudari.');
addQ(2, k2b3, 'Kakek dalam bahasa Inggris disebut...', ['Grandmother', 'Grandfather', 'Uncle', 'Brother'], 1, 'Grandfather = Kakek (Ayah dari orang tua kita).', 'Ada kata "Grand".');
addQ(2, k2b3, 'Ayah dan Ibu kita secara bersama-sama disebut...', ['Children', 'Grandparents', 'Parents', 'Family'], 2, 'Parents artinya orang tua.', 'P-a-r-e-n-t-s.');
addQ(2, k2b3, 'Cara memperkenalkan ibumu kepada teman: "Hello, this is my ..."', ['Brother', 'Mother', 'Grandfather', 'Father'], 1, 'Memperkenalkan ibu menggunakan kata Mother.', 'Ibu.');
addQ(2, k2b3, 'Nenek dalam bahasa Inggris disebut...', ['Grandfather', 'Grandmother', 'Aunt', 'Sister'], 1, 'Grandmother = Nenek (Ibu dari orang tua kita).', 'Ada kata "Grand".');
addQ(2, k2b3, 'Anggota keluarga yang berjenis kelamin laki-laki adalah...', ['Mother dan Sister', 'Father dan Brother', 'Grandmother dan Mother', 'Aunt dan Sister'], 1, 'Ayah dan saudara laki-laki.', 'Ayah dan saudara.');
addQ(2, k2b3, 'Kata "Family" artinya adalah...', ['Keluarga', 'Teman', 'Sekolah', 'Rumah'], 0, 'Family = Keluarga.', 'K-e-l-u-a-r-g-a.');

const k2b4 = "Unit 4: My Body";
addQ(2, k2b4, 'Kita melihat menggunakan...', ['Nose', 'Ears', 'Eyes', 'Mouth'], 2, 'Eyes artinya mata, untuk melihat.', 'Mata.');
addQ(2, k2b4, 'Bagian tubuh untuk mendengar suara adalah...', ['Ears', 'Eyes', 'Head', 'Legs'], 0, 'Ears artinya telinga.', 'Telinga.');
addQ(2, k2b4, 'Bahasa Inggris dari "Hidung" adalah...', ['Mouth', 'Nose', 'Head', 'Hands'], 1, 'Nose artinya hidung, untuk mencium bau.', 'Berawalan N.');
addQ(2, k2b4, 'Kita mengunyah makanan menggunakan...', ['Ears', 'Nose', 'Mouth', 'Eyes'], 2, 'Mouth artinya mulut.', 'Mulut.');
addQ(2, k2b4, 'Perintah "Touch your head!" artinya...', ['Sentuh hidungmu!', 'Sentuh kepalamu!', 'Buka matamu!', 'Tutup mulutmu!'], 1, 'Touch = Sentuh, Head = Kepala.', 'Pegang kepala.');
addQ(2, k2b4, 'Bagian tubuh yang digunakan untuk berjalan atau berlari adalah...', ['Hands', 'Legs', 'Head', 'Ears'], 1, 'Legs artinya kaki.', 'Kaki.');
addQ(2, k2b4, 'Kata "Hands" artinya...', ['Kepala', 'Tangan', 'Kaki', 'Mata'], 1, 'Hands = Tangan (untuk memegang).', 'Tangan.');
addQ(2, k2b4, 'Perintah "Open your eyes!" artinya...', ['Tutup matamu!', 'Buka matamu!', 'Pegang matamu!', 'Cuci matamu!'], 1, 'Open = Buka, Eyes = Mata.', 'Buka mata.');
addQ(2, k2b4, 'Manusia memiliki dua (two) ...', ['Head', 'Nose', 'Hands', 'Mouth'], 2, 'Manusia punya dua tangan (hands), tapi hanya satu kepala (head).', 'Kiri dan kanan.');
addQ(2, k2b4, 'Susun huruf ini: N - S - E - O', ['NOSES', 'NOSE', 'SONE', 'ONIES'], 1, 'Nose = Hidung.', 'Hidung.');

const k2b5 = "Unit 5: Animals Around Us";
addQ(2, k2b5, 'Hewan peliharaan yang suka mengeong dan menangkap tikus adalah...', ['Dog', 'Cat', 'Bird', 'Fish'], 1, 'Cat = Kucing.', 'Kucing.');
addQ(2, k2b5, 'Hewan peliharaan yang suka menggonggong adalah...', ['Cat', 'Cow', 'Dog', 'Duck'], 2, 'Dog = Anjing.', 'Anjing.');
addQ(2, k2b5, 'Bahasa Inggris dari "Burung" adalah...', ['Fish', 'Duck', 'Bird', 'Cow'], 2, 'Bird = Burung (bisa terbang).', 'B-i-r-d.');
addQ(2, k2b5, 'Hewan yang hidup dan berenang di dalam air adalah...', ['Cow', 'Dog', 'Cat', 'Fish'], 3, 'Fish = Ikan.', 'Ikan.');
addQ(2, k2b5, '"The elephant is big." Kata "big" artinya...', ['Kecil', 'Besar', 'Cepat', 'Lambat'], 1, 'Big = Besar.', 'Ukuran raksasa.');
addQ(2, k2b5, 'Hewan penghasil susu yang bersuara "Mooo" adalah...', ['Duck', 'Bird', 'Cow', 'Cat'], 2, 'Cow = Sapi.', 'Sapi.');
addQ(2, k2b5, 'Bahasa Inggris dari bebek adalah...', ['Chicken', 'Bird', 'Duck', 'Fish'], 2, 'Duck = Bebek.', 'Kwek-kwek.');
addQ(2, k2b5, '"The cat is black." Apa warna kucing tersebut?', ['Putih', 'Kuning', 'Merah', 'Hitam'], 3, 'Black = Hitam.', 'Warna gelap.');
addQ(2, k2b5, 'Lawan kata dari "Big" (besar) adalah...', ['Small', 'Tall', 'Long', 'Fat'], 0, 'Small = Kecil.', 'S-m-a-l-l.');
addQ(2, k2b5, 'Hewan yang biasa dipelihara di dalam sangkar karena kicauannya adalah...', ['Cow', 'Fish', 'Bird', 'Dog'], 2, 'Bird sering dipelihara dalam sangkar burung.', 'Bersayap.');

const k2b6 = "Unit 6: What Color Is It?";
addQ(2, k2b6, 'Warna bendera negara kita (Indonesia) adalah...', ['Blue and White', 'Red and White', 'Green and Yellow', 'Black and Red'], 1, 'Red = Merah, White = Putih.', 'Merah Putih.');
addQ(2, k2b6, 'Warna langit di siang hari yang cerah adalah...', ['Black', 'Yellow', 'Blue', 'Green'], 2, 'Blue = Biru.', 'Biru.');
addQ(2, k2b6, 'Warna daun pada umumnya adalah...', ['Green', 'Red', 'Purple', 'Orange'], 0, 'Green = Hijau.', 'Hijau.');
addQ(2, k2b6, 'Bahasa Inggris dari warna "Kuning" adalah...', ['Red', 'Yellow', 'Black', 'White'], 1, 'Yellow = Kuning (seperti matahari).', 'Warna pisang matang.');
addQ(2, k2b6, 'Bentuk dasar yang bulat seperti bola/roda disebut...', ['Square', 'Triangle', 'Circle', 'Line'], 2, 'Circle = Lingkaran.', 'Lingkaran bulat.');
addQ(2, k2b6, 'Bentuk yang memiliki tiga sudut (seperti potongan pizza) adalah...', ['Square', 'Circle', 'Triangle', 'Box'], 2, 'Triangle = Segitiga (Tri = Tiga).', 'Segitiga.');
addQ(2, k2b6, 'Bentuk kotak / persegi empat dalam bahasa Inggris disebut...', ['Circle', 'Triangle', 'Square', 'Star'], 2, 'Square = Persegi.', 'Kotak.');
addQ(2, k2b6, 'Warna buah manggis (kulit luarnya) atau bunga janda bolong adalah ungu, bahasa inggrisnya...', ['Purple', 'Orange', 'Green', 'Red'], 0, 'Purple = Ungu.', 'Ungu.');
addQ(2, k2b6, 'Campuran warna merah (red) dan kuning (yellow) menghasilkan warna...', ['Green', 'Purple', 'Orange', 'Black'], 2, 'Orange = Jingga/Oranye.', 'Warna jeruk.');
addQ(2, k2b6, '"The sun is yellow and circle." Artinya...', ['Matahari berwarna biru dan kotak', 'Matahari berwarna kuning dan bulat (lingkaran)', 'Bulan berwarna kuning dan segitiga', 'Bintang berwarna merah dan kotak'], 1, 'Yellow = kuning, Circle = lingkaran.', 'Matahari kuning bundar.');

const k2b7 = "Unit 7: At the Canteen";
addQ(2, k2b7, 'Makanan pokok orang Indonesia yang berasal dari padi adalah...', ['Bread', 'Noodle', 'Rice', 'Milk'], 2, 'Rice = Nasi/Beras.', 'Nasi.');
addQ(2, k2b7, 'Minuman sehat yang dihasilkan oleh sapi adalah...', ['Water', 'Milk', 'Ice cream', 'Tea'], 1, 'Milk = Susu.', 'Susu.');
addQ(2, k2b7, 'Bahasa Inggris dari "Roti" adalah...', ['Rice', 'Bread', 'Noodle', 'Egg'], 1, 'Bread = Roti.', 'Roti.');
addQ(2, k2b7, 'Makanan panjang keriting yang sering kita rebus adalah...', ['Rice', 'Bread', 'Noodle', 'Ice cream'], 2, 'Noodle = Mie.', 'Mie.');
addQ(2, k2b7, 'Jika kamu sangat suka makan es krim, kamu berkata...', ['I don\'t like ice cream.', 'I like ice cream.', 'I hate ice cream.', 'Ice cream is hot.'], 1, 'I like = Saya suka.', 'Saya suka.');
addQ(2, k2b7, 'Jika kamu tidak suka makanan pedas, kamu berkata...', ['I like spicy food.', 'I don\'t like spicy food.', 'I want spicy food.', 'I love spicy food.'], 1, 'I don\'t like = Saya tidak suka.', 'Saya tidak suka.');
addQ(2, k2b7, 'Minuman paling dasar yang tidak berwarna dan tidak berasa adalah...', ['Milk', 'Coffee', 'Water', 'Tea'], 2, 'Water = Air putih.', 'Air.');
addQ(2, k2b7, 'Kamu pergi ke "Canteen" (Kantin) untuk...', ['Tidur (Sleep)', 'Makan dan minum (Eat and drink)', 'Bermain bola (Play football)', 'Membaca buku (Read a book)'], 1, 'Kantin adalah tempat membeli makanan di sekolah.', 'Makan/Jajan.');
addQ(2, k2b7, 'Sari buah jeruk yang diperas disebut jus jeruk, bahasa inggrisnya...', ['Apple juice', 'Orange juice', 'Milk', 'Water'], 1, 'Orange = Jeruk.', 'Jus jeruk.');
addQ(2, k2b7, 'Budi is eating ... (nasi goreng).', ['Fried noodle', 'Fried rice', 'Boiled egg', 'Bread'], 1, 'Fried = Goreng, Rice = Nasi.', 'Nasi goreng.');

const k2b8 = "Unit 8: My Daily Activities";
addQ(2, k2b8, 'Aktivitas yang kita lakukan pertama kali di pagi hari setelah tidur adalah...', ['Sleep', 'Eat', 'Wake up', 'Play'], 2, 'Wake up = Bangun tidur.', 'Bangun.');
addQ(2, k2b8, 'Membersihkan tubuh dengan air dan sabun disebut...', ['Take a bath', 'Eat', 'Study', 'Sleep'], 0, 'Take a bath = Mandi.', 'Mandi.');
addQ(2, k2b8, 'Bahasa Inggris dari "Belajar" adalah...', ['Play', 'Sleep', 'Study', 'Eat'], 2, 'Study = Belajar.', 'Belajar.');
addQ(2, k2b8, 'Waktu pagi hari dalam bahasa Inggris disebut...', ['Night', 'Afternoon', 'Morning', 'Evening'], 2, 'Good morning = Selamat pagi.', 'Pagi.');
addQ(2, k2b8, 'Waktu siang/sore hari setelah pukul 12 siang disebut...', ['Morning', 'Night', 'Afternoon', 'Midnight'], 2, 'Good afternoon = Selamat siang/sore.', 'Siang.');
addQ(2, k2b8, 'Aktivitas yang kita lakukan saat lapar adalah...', ['Eat', 'Sleep', 'Play', 'Study'], 0, 'Eat = Makan.', 'Makan.');
addQ(2, k2b8, 'Saat malam hari (night), kita akan pergi ke tempat tidur untuk...', ['Study', 'Play', 'Sleep', 'Wake up'], 2, 'Sleep = Tidur.', 'Tidur.');
addQ(2, k2b8, 'Aktivitas bersenang-senang dengan teman (bermain) disebut...', ['Study', 'Eat', 'Play', 'Sleep'], 2, 'Play = Bermain.', 'Bermain.');
addQ(2, k2b8, 'Urutan kegiatan pagi hari yang benar sebelum berangkat sekolah adalah...', ['Wake up -> Take a bath -> Eat (Breakfast)', 'Sleep -> Play -> Study', 'Eat -> Sleep -> Wake up', 'Play -> Take a bath -> Sleep'], 0, 'Bangun, Mandi, lalu Sarapan.', 'Bangun mandi sarapan.');
addQ(2, k2b8, 'Sarapan pagi (makan di waktu pagi) disebut...', ['Dinner', 'Lunch', 'Breakfast', 'Snack'], 2, 'Breakfast = Sarapan pagi.', 'Sarapan.');

// =================== KELAS 3 ===================
const k3b1 = "Unit 1: What Do You Like Doing?";
addQ(3, k3b1, 'Jika hobi kamu adalah berenang, kamu berkata: "My hobby is..."', ['Reading', 'Drawing', 'Swimming', 'Cycling'], 2, 'Swim = Berenang.', 'Berenang.');
addQ(3, k3b1, 'Hobi membaca buku dalam bahasa Inggris disebut...', ['Playing football', 'Drawing', 'Cycling', 'Reading'], 3, 'Read = Membaca.', 'Membaca.');
addQ(3, k3b1, 'Hobi bermain sepak bola adalah...', ['Playing tennis', 'Playing football', 'Playing guitar', 'Playing chess'], 1, 'Football = Sepak bola.', 'Sepak bola.');
addQ(3, k3b1, 'Aktivitas menggambar menggunakan pensil warna atau krayon disebut...', ['Singing', 'Drawing', 'Swimming', 'Dancing'], 1, 'Draw = Menggambar.', 'Menggambar lukisan.');
addQ(3, k3b1, 'Kata tanya untuk menanyakan hobi temanmu adalah...', ['What is your hobby?', 'Where do you live?', 'How old are you?', 'What is your name?'], 0, 'Hobby = Kegemaran.', 'Tanya hobi.');
addQ(3, k3b1, 'Hobi bersepeda keliling taman disebut...', ['Running', 'Swimming', 'Cycling', 'Reading'], 2, 'Bicycle/Cycle = Sepeda.', 'Naik sepeda.');
addQ(3, k3b1, 'Siti suka menyanyi. Bahasa Inggris dari menyanyi adalah...', ['Dancing', 'Singing', 'Cooking', 'Drawing'], 1, 'Sing = Menyanyi.', 'Menyanyi.');
addQ(3, k3b1, '"I like cooking." Artinya hobi saya adalah...', ['Menari', 'Menyanyi', 'Memasak', 'Berenang'], 2, 'Cook = Memasak.', 'Di dapur.');
addQ(3, k3b1, 'Hobi menari secara umum disebut...', ['Singing', 'Dancing', 'Reading', 'Drawing'], 1, 'Dance = Menari.', 'Menari.');
addQ(3, k3b1, 'Pertanyaan lain yang sama artinya dengan menanyakan hobi adalah...', ['What time is it?', 'What do you like doing?', 'Who are you?', 'Where is the book?'], 1, 'Like doing = Suka melakukan (waktu luang).', 'Apa yang kamu suka lakukan?');

const k3b2 = "Unit 2: My Classroom";
addQ(3, k3b2, 'Ruang tempat kita belajar bersama guru di sekolah disebut...', ['Canteen', 'Library', 'Classroom', 'Restroom'], 2, 'Class = Kelas, Room = Ruang.', 'Ruang kelas.');
addQ(3, k3b2, 'Tempat untuk meminjam dan membaca banyak buku di sekolah adalah...', ['Restroom', 'Canteen', 'Library', 'Classroom'], 2, 'Library = Perpustakaan.', 'Perpustakaan.');
addQ(3, k3b2, 'Jika kamu ingin jajan saat istirahat, kamu pergi ke...', ['Teacher\'s office', 'Library', 'Classroom', 'Canteen'], 3, 'Canteen = Kantin.', 'Kantin sekolah.');
addQ(3, k3b2, 'Ruang tempat guru-guru beristirahat atau bekerja di luar jam mengajar adalah...', ['Canteen', 'Teacher\'s office', 'Restroom', 'Library'], 1, 'Teacher = Guru, Office = Kantor.', 'Kantor guru.');
addQ(3, k3b2, 'Kata depan bahasa Inggris untuk posisi "Di atas (menempel pada permukaan)" adalah...', ['In', 'Under', 'Beside', 'On'], 3, 'On the table = Di atas meja.', 'On.');
addQ(3, k3b2, 'Kata depan untuk posisi "Di dalam" (seperti pensil di dalam tas) adalah...', ['On', 'Under', 'In', 'Beside'], 2, 'In the bag = Di dalam tas.', 'In.');
addQ(3, k3b2, 'Posisi "Di bawah" meja bahasa Inggrisnya adalah...', ['On the table', 'In the table', 'Under the table', 'Beside the table'], 2, 'Under = Di bawah.', 'Under.');
addQ(3, k3b2, 'The chair is ... the desk. (Kursi berada "di samping" meja).', ['Beside', 'In', 'On', 'Under'], 0, 'Beside = Di samping / Sebelah.', 'Beside.');
addQ(3, k3b2, '"Restroom" di lingkungan sekolah sering diartikan sebagai...', ['Ruang makan', 'Kamar mandi / Toilet', 'Perpustakaan', 'Kantor guru'], 1, 'Tempat membuang hajat / cuci tangan.', 'Toilet.');
addQ(3, k3b2, 'Papan tulis di dalam kelas bahasa inggrisnya adalah...', ['Table', 'Chair', 'Whiteboard / Blackboard', 'Window'], 2, 'Papan warna putih (white) atau hitam (black).', 'Papan putih/hitam.');

const k3b3 = "Unit 3: What Time Is It?";
addQ(3, k3b3, 'Untuk menanyakan jam, kita menggunakan kalimat...', ['Where is it?', 'What time is it?', 'Who is it?', 'How much is it?'], 1, 'Time = Waktu/Jam.', 'Jam berapa?');
addQ(3, k3b3, 'Jam 07:00 tepat dalam bahasa Inggris dibaca...', ['It is seven past seven', 'It is seven o\'clock', 'It is six o\'clock', 'It is half past seven'], 1, 'o\'clock digunakan untuk jam tepat/bulat.', 'Jam tujuh tepat.');
addQ(3, k3b3, 'Kata "half past" digunakan untuk menunjukkan kelebihan waktu ... menit.', ['15', '45', '30 (Setengah jam)', '10'], 2, 'Half = Setengah (30 menit).', '30 menit.');
addQ(3, k3b3, 'Jam 08:30 dibaca...', ['It is half past eight', 'It is eight o\'clock', 'It is quarter past eight', 'It is half past nine'], 0, 'Lewat 30 menit dari jam 8.', 'Setengah sembilan (lewat 30 dari jam 8).');
addQ(3, k3b3, 'Kata "quarter" menunjukkan waktu sebanyak ... menit.', ['15 (Seperempat jam)', '30', '45', '60'], 0, 'Quarter = Seperempat.', '15 menit.');
addQ(3, k3b3, 'Kata "past" dalam membaca jam (contoh: quarter past ten) artinya...', ['Kurang', 'Lewat/Lebih', 'Tepat', 'Setengah'], 1, 'Past = Lewat dari jam tersebut.', 'Lebih.');
addQ(3, k3b3, 'Kata "to" dalam membaca jam (contoh: quarter to ten) artinya...', ['Kurang (Menuju jam tersebut)', 'Lewat', 'Tepat', 'Sama dengan'], 0, 'Menuju jam 10 (Kurang 15 menit lagi jam 10).', 'Kurang.');
addQ(3, k3b3, 'Jam 10:00 dibaca...', ['It is ten o\'clock', 'It is eleven o\'clock', 'It is nine o\'clock', 'It is ten past ten'], 0, 'Ten = Sepuluh.', 'Sepuluh tepat.');
addQ(3, k3b3, '"It is twelve o\'clock". Jam berapakah itu?', ['11:00', '01:00', '12:00', '10:00'], 2, 'Twelve = Dua belas.', 'Jam 12.');
addQ(3, k3b3, 'Jika sekarang jam 06:15, kita bisa membacanya...', ['It is quarter past six', 'It is quarter to six', 'It is half past six', 'It is six o\'clock'], 0, 'Lewat (past) 15 (quarter) dari jam 6 (six).', '15 menit lewat jam 6.');

const k3b4 = "Unit 4: Jobs and Occupations";
addQ(3, k3b4, 'Profesi yang bertugas mengajar murid di sekolah adalah...', ['Doctor', 'Police', 'Teacher', 'Farmer'], 2, 'Teacher = Guru.', 'Guru.');
addQ(3, k3b4, 'Profesi yang memeriksa dan mengobati orang sakit di rumah sakit adalah...', ['Pilot', 'Doctor', 'Chef', 'Farmer'], 1, 'Doctor = Dokter.', 'Dokter.');
addQ(3, k3b4, 'Orang yang pekerjaannya menanam padi di sawah adalah...', ['Farmer', 'Police', 'Nurse', 'Pilot'], 0, 'Farmer = Petani (Bekerja di farm/kebun).', 'Petani.');
addQ(3, k3b4, 'Profesi yang bertugas menjaga keamanan dan ketertiban lalu lintas adalah...', ['Chef', 'Police (Polisi)', 'Teacher', 'Nurse'], 1, 'Polisi mengatur lalu lintas dan menangkap pencuri.', 'Polisi.');
addQ(3, k3b4, 'Orang yang bertugas menerbangkan pesawat udara adalah...', ['Driver', 'Pilot', 'Doctor', 'Farmer'], 1, 'Pilot = Pengemudi pesawat terbang.', 'Pilot pesawat.');
addQ(3, k3b4, 'Profesi yang membantu dokter merawat pasien di rumah sakit adalah...', ['Nurse (Perawat)', 'Teacher', 'Police', 'Chef'], 0, 'Nurse merawat orang sakit.', 'Perawat/Suster.');
addQ(3, k3b4, 'Orang yang pekerjaannya memasak makanan lezat di restoran adalah...', ['Pilot', 'Farmer', 'Chef (Koki)', 'Teacher'], 2, 'Chef mengatur dapur dan memasak.', 'Koki dapur.');
addQ(3, k3b4, 'Pertanyaan "What does your father do?" bertujuan menanyakan...', ['Nama ayahmu', 'Pekerjaan/Profesi ayahmu', 'Hobi ayahmu', 'Umur ayahmu'], 1, 'Apa yang ayahmu lakukan (pekerjaannya)?', 'Tanya profesi.');
addQ(3, k3b4, 'Jika cita-citamu ingin menjadi dokter, kalimatnya adalah...', ['I want to be a teacher', 'I want to be a police', 'I want to be a doctor', 'I want to play'], 2, 'Ingin menjadi = want to be.', 'Saya ingin jadi dokter.');
addQ(3, k3b4, 'Profesi yang mengemudikan mobil (seperti bus atau taksi) secara umum disebut...', ['Driver (Sopir)', 'Pilot', 'Chef', 'Nurse'], 0, 'Drive = mengemudi mobil.', 'Sopir.');

const k3b5 = "Unit 5: My House";
addQ(3, k3b5, 'Ruang di rumah yang digunakan untuk menerima tamu atau bersantai bersama adalah...', ['Bedroom', 'Living room', 'Kitchen', 'Bathroom'], 1, 'Living room = Ruang tamu / ruang keluarga.', 'Ruang tengah.');
addQ(3, k3b5, 'Kamar yang digunakan untuk tidur disebut...', ['Living room', 'Bathroom', 'Bedroom', 'Kitchen'], 2, 'Bed = Kasur, Room = Ruangan.', 'Kamar tidur.');
addQ(3, k3b5, 'Ibu biasanya memasak makanan di ruangan...', ['Kitchen', 'Garage', 'Bedroom', 'Garden'], 0, 'Kitchen = Dapur.', 'Dapur memasak.');
addQ(3, k3b5, 'Ruang untuk mandi dan membersihkan diri adalah...', ['Kitchen', 'Bathroom', 'Living room', 'Garage'], 1, 'Bath = Mandi.', 'Kamar mandi.');
addQ(3, k3b5, 'Tempat menyimpan mobil atau motor di rumah disebut...', ['Bedroom', 'Garden', 'Garage', 'Living room'], 2, 'Garage = Garasi.', 'Garasi kendaraan.');
addQ(3, k3b5, 'Halaman yang banyak ditanami bunga di rumah disebut...', ['Kitchen', 'Garden', 'Bathroom', 'Garage'], 1, 'Garden = Taman/Kebun.', 'Taman bunga.');
addQ(3, k3b5, 'Benda empuk di kamar untuk kita tidur adalah...', ['Table', 'Television', 'Bed', 'Refrigerator'], 2, 'Bed = Kasur / Tempat tidur.', 'Kasur.');
addQ(3, k3b5, 'Tempat duduk panjang yang empuk di ruang tamu disebut...', ['Table', 'Sofa', 'Bed', 'Television'], 1, 'Sofa sering diletakkan di ruang tamu.', 'Kursi empuk panjang.');
addQ(3, k3b5, 'Alat elektronik untuk mendinginkan dan menyimpan makanan agar awet adalah...', ['Television', 'Bed', 'Refrigerator (Kulkas)', 'Sofa'], 2, 'Kulkas = Lemari es.', 'Lemari pendingin.');
addQ(3, k3b5, 'Benda berbentuk layar untuk menonton film dan berita di ruang keluarga adalah...', ['Table', 'Television', 'Bed', 'Refrigerator'], 1, 'TV / Televisi.', 'TV.');

const k3b6 = "Unit 6: My Clothes";
addQ(3, k3b6, 'Pakaian yang dikenakan di bagian atas tubuh yang berkancing atau berkerah disebut...', ['Skirt', 'Trousers', 'Shirt (Kemeja/Baju)', 'Shoes'], 2, 'Shirt = Baju atasan kemeja.', 'Baju.');
addQ(3, k3b6, 'Celana panjang dalam bahasa Inggris (khususnya British/sering diajarkan di sekolah) disebut...', ['Shirt', 'Trousers', 'Hat', 'Jacket'], 1, 'Trousers / Pants = Celana panjang.', 'Celana kaki panjang.');
addQ(3, k3b6, 'Pakaian wanita bagian bawah (Rok) disebut...', ['Shirt', 'Skirt', 'Shoes', 'Hat'], 1, 'Skirt = Rok.', 'Rok.');
addQ(3, k3b6, 'Benda yang dipakai di kepala untuk melindungi dari panas adalah...', ['Shoes', 'Jacket', 'Hat (Topi)', 'Trousers'], 2, 'Hat = Topi pelindung kepala.', 'Topi.');
addQ(3, k3b6, 'Alas kaki yang menutupi seluruh telapak kaki disebut...', ['Hat', 'Shirt', 'Shoes (Sepatu)', 'Skirt'], 2, 'Shoes dipakai saat pergi ke sekolah.', 'Sepatu.');
addQ(3, k3b6, 'Pakaian luar yang tebal dipakai saat cuaca dingin adalah...', ['Skirt', 'Jacket (Jaket)', 'Shoes', 'Hat'], 1, 'Jacket melindungi tubuh dari angin/dingin.', 'Jaket.');
addQ(3, k3b6, '"I am wearing a red shirt." Artinya...', ['Saya memakai celana merah', 'Saya memakai baju/kemeja merah', 'Saya memakai topi merah', 'Saya memakai sepatu merah'], 1, 'Red = Merah, Shirt = Baju/kemeja.', 'Memakai baju merah.');
addQ(3, k3b6, 'Alas kaki terbuka yang biasa dipakai di dalam rumah atau kamar mandi adalah...', ['Shoes', 'Hat', 'Slippers (Sandal)', 'Jacket'], 2, 'Slippers = Sandal santai.', 'Sandal jepit.');
addQ(3, k3b6, 'Pakaian santai mirip kaus tanpa kerah sering disebut...', ['T-shirt', 'Jacket', 'Skirt', 'Hat'], 0, 'Bentuknya menyerupai huruf T.', 'Kaus oblong.');
addQ(3, k3b6, 'Seragam sekolah dalam bahasa Inggris disebut...', ['Pajamas', 'Uniform', 'Jacket', 'Shoes'], 1, 'Pakaian yang sama dipakai semua murid.', 'Pakaian seragam.');

const k3b7 = "Unit 7: Fruits and Vegetables";
addQ(3, k3b7, 'Buah apel yang berwarna merah dalam bahasa Inggris adalah...', ['Banana', 'Apple', 'Orange', 'Carrot'], 1, 'A-p-p-l-e.', 'Apel.');
addQ(3, k3b7, 'Buah yang berwarna kuning, berbentuk panjang, dan disukai monyet adalah...', ['Apple', 'Banana (Pisang)', 'Spinach', 'Potato'], 1, 'Banana = Pisang.', 'Pisang kuning panjang.');
addQ(3, k3b7, 'Buah jeruk kaya akan vitamin C. Bahasa Inggris dari jeruk adalah...', ['Orange', 'Carrot', 'Potato', 'Apple'], 0, 'Sama dengan nama warnanya (Oranye/Jingga).', 'Jeruk.');
addQ(3, k3b7, 'Sayuran hijau (bayam) yang membuat kuat seperti tokoh kartun Popeye adalah...', ['Carrot', 'Potato', 'Spinach (Bayam)', 'Apple'], 2, 'Spinach = Daun bayam.', 'Bayam.');
addQ(3, k3b7, 'Sayuran berwarna oranye yang sangat disukai kelinci adalah...', ['Spinach', 'Potato', 'Carrot (Wortel)', 'Banana'], 2, 'Carrot baik untuk mata.', 'Wortel.');
addQ(3, k3b7, 'Sayuran berbentuk bulat berumbi yang sering dibuat menjadi French Fries (Kentang goreng) adalah...', ['Carrot', 'Potato (Kentang)', 'Spinach', 'Apple'], 1, 'Potato = Kentang.', 'Kentang bulat coklat.');
addQ(3, k3b7, 'Kalimat "How much is it?" ditanyakan saat di pasar untuk mengetahui...', ['Nama penjual', 'Warna buah', 'Harga barang', 'Nama buah'], 2, 'How much = Berapa banyak/Berapa harganya.', 'Tanya harga.');
addQ(3, k3b7, 'Teacher: "What is your favorite fruit?" (Apa buah kesukaanmu). Student: "..."', ['I like potato', 'I like spinach', 'I like apple', 'I like cat'], 2, 'Apple adalah nama buah.', 'Jawab nama buah.');
addQ(3, k3b7, 'Sayuran (Vegetables) sangat baik untuk kesehatan kita. Manakah di bawah ini yang semuanya Sayuran?', ['Apple and Banana', 'Carrot and Spinach', 'Orange and Potato', 'Banana and Carrot'], 1, 'Wortel dan Bayam.', 'Keduanya sayur.');
addQ(3, k3b7, 'Buah semangka yang besar dan merah di dalamnya disebut...', ['Watermelon', 'Melon', 'Mango', 'Banana'], 0, 'Buah ini banyak mengandung air (Water).', 'Semangka air.');

const k3b8 = "Unit 8: Weather and Seasons";
addQ(3, k3b8, 'Kondisi cuaca ketika matahari bersinar sangat terang dan terik disebut...', ['Rainy', 'Cloudy', 'Sunny (Cerah)', 'Cold'], 2, 'Sun = Matahari.', 'Matahari terik cerah.');
addQ(3, k3b8, 'Kondisi cuaca ketika air turun dari awan mendung disebut...', ['Sunny', 'Windy', 'Rainy (Hujan)', 'Hot'], 2, 'Rain = Hujan.', 'Hujan basah.');
addQ(3, k3b8, 'Cuaca ketika langit dipenuhi awan (mendung/berawan) disebut...', ['Sunny', 'Cloudy', 'Hot', 'Cold'], 1, 'Cloud = Awan.', 'Berawan/Mendung.');
addQ(3, k3b8, 'Cuaca ketika banyak angin yang bertiup kencang disebut...', ['Windy', 'Sunny', 'Rainy', 'Hot'], 0, 'Wind = Angin.', 'Berangin.');
addQ(3, k3b8, 'Jika suhu terasa sangat panas, kita berkata "It is..."', ['Cold', 'Windy', 'Hot', 'Rainy'], 2, 'Hot = Panas.', 'Sangat panas.');
addQ(3, k3b8, 'Jika suhu terasa sangat dingin, kita berkata "It is..."', ['Hot', 'Sunny', 'Cold', 'Cloudy'], 2, 'Cold = Dingin.', 'Sangat dingin.');
addQ(3, k3b8, '"It is sunny today." Artinya...', ['Hari ini hujan', 'Hari ini dingin', 'Hari ini cerah', 'Hari ini berangin'], 2, 'Sunny = Cerah terik.', 'Hari ini matahari terang.');
addQ(3, k3b8, 'Payung (Umbrella) sangat berguna digunakan saat cuaca...', ['Rainy (Hujan)', 'Cold (Dingin)', 'Cloudy (Berawan gelap)', 'Semua salah'], 0, 'Agar tidak basah kuyup.', 'Saat air turun (hujan).');
addQ(3, k3b8, 'Di Indonesia hanya ada dua musim besar (Season), yaitu Musim Hujan dan Musim...', ['Salju', 'Kemarau (Dry Season)', 'Gugur', 'Semi'], 1, 'Musim kering / tidak ada hujan.', 'Musim kering/kemarau.');
addQ(3, k3b8, 'Benda putih lembut dan sangat dingin yang turun dari langit di negara Barat saat musim dingin disebut...', ['Rain', 'Snow (Salju)', 'Cloud', 'Wind'], 1, 'Snowman = Manusia Salju.', 'Salju dingin.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 160 questions for BAHASA_INGGRIS Kelas 2, 3!');
