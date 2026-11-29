const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 4,5 BAHASA_INGGRIS just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'BAHASA_INGGRIS' && q.classLevel >= 4 && q.classLevel <= 5));
const questions = db.questionBank;

let idCounter = 14000;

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

// =================== KELAS 4 ===================
const k4b1 = "Unit 1: What Are You Doing?";
addQ(4, k4b1, 'Sita is holding a book. She is ... a book in the library.', ['Read', 'Reads', 'Reading', 'To read'], 2, 'Present Continuous Tense menggunakan to be + V-ing.', 'Ada akhiran -ing.');
addQ(4, k4b1, 'They ... playing football in the field now.', ['am', 'is', 'are', 'was'], 2, 'Subjek They menggunakan to be "are".', 'Pasangan subjek majemuk/banyak.');
addQ(4, k4b1, 'I ... eating an apple at the moment.', ['am', 'is', 'are', 'do'], 0, 'Subjek I menggunakan to be "am".', 'Pasangan subjek "Saya".');
addQ(4, k4b1, '"What are you doing?" (Apa yang sedang kamu lakukan?). I am ... TV.', ['Watch', 'Watching', 'Watched', 'Watches'], 1, 'Menggunakan Verb-ing.', 'V-ing (Sedang terjadi).');
addQ(4, k4b1, 'He is ... (berenang) in the pool.', ['Swimming', 'Swim', 'Swam', 'Swims'], 0, 'Swim + ing = Swimming.', 'Gunakan kata kerja bentuk ing.');
addQ(4, k4b1, 'My mother is ... (memasak) fried rice in the kitchen.', ['Cooking', 'Cook', 'Cooks', 'Cooked'], 0, 'Cook + ing = Cooking.', 'Sedang memasak.');
addQ(4, k4b1, 'Pola kalimat yang menyatakan kejadian sedang berlangsung sekarang adalah...', ['Subject + Verb 1', 'Subject + Verb 2', 'Subject + to be (am/is/are) + Verb-ing', 'Subject + will + Verb'], 2, 'Ini adalah rumus dasar Present Continuous Tense.', 'Ada to be dan V-ing.');
addQ(4, k4b1, 'Ani and Budi ... studying together.', ['am', 'is', 'are', 'was'], 2, 'Subjeknya lebih dari satu orang (Ani dan Budi setara dengan They).', 'Dua orang.');
addQ(4, k4b1, 'The cat is ... (tidur) on the sofa.', ['Sleeps', 'Sleeping', 'Slept', 'Sleep'], 1, 'Sleep + ing = Sleeping.', 'Tidur + ing.');
addQ(4, k4b1, 'What is he doing? He is ... (menggambar) a mountain.', ['Draws', 'Drawing', 'Drew', 'Draw'], 1, 'Draw + ing = Drawing.', 'Menggambar + ing.');

const k4b2 = "Unit 2: There Are 50 Rooms in My School";
addQ(4, k4b2, 'Bahasa Inggris dari angka "Seratus" adalah...', ['One ten', 'One hundred', 'One thousand', 'One million'], 1, 'Hundred = Ratusan.', 'Hundred.');
addQ(4, k4b2, 'There ... one library in my school.', ['is', 'are', 'am', 'do'], 0, 'There is digunakan untuk benda tunggal (one library).', 'Is untuk satu benda.');
addQ(4, k4b2, 'There ... twenty classrooms in my school.', ['is', 'are', 'am', 'was'], 1, 'There are digunakan untuk benda jamak/banyak (twenty classrooms).', 'Are untuk banyak benda.');
addQ(4, k4b2, 'Bentuk jamak dari kantin (canteen) jika jumlahnya tiga adalah...', ['Three canteen', 'Three canteens', 'Three canteenes', 'Three canteeni'], 1, 'Ditambah huruf "s" di belakang.', 'Banyak kantin.');
addQ(4, k4b2, 'Bahasa Inggris dari angka "Tiga ratus" adalah...', ['Thirty', 'Three thousand', 'Three hundred', 'Three ten'], 2, 'Three = Tiga, Hundred = Ratus.', 'Tiga ratus.');
addQ(4, k4b2, '... are fifty teachers in my school.', ['They', 'There', 'This', 'That'], 1, 'There are = Ada (untuk banyak orang).', 'There.');
addQ(4, k4b2, 'Terjemahkan: "Ada sebuah lapangan luas di sekolahku."', ['There are a big field in my school.', 'There is a big field in my school.', 'There is many field in my school.', 'Here is big field.'], 1, 'Sebuah (a) berarti tunggal, pakai There is.', 'Pakai "There is".');
addQ(4, k4b2, 'Tempat di sekolah yang luas untuk upacara atau bermain bola adalah...', ['Library', 'Canteen', 'Field (Lapangan)', 'Restroom'], 2, 'Field / School yard.', 'Lapangan terbuka.');
addQ(4, k4b2, 'Ruang tempat siswa berobat sementara jika sakit di sekolah adalah...', ['Teacher\'s office', 'UKS (School Clinic)', 'Canteen', 'Library'], 1, 'Clinic = Klinik / UKS.', 'Klinik sekolah.');
addQ(4, k4b2, '"Two hundred and fifty" jika ditulis angka adalah...', ['250', '215', '205', '25'], 0, '200 (Two hundred) dan 50 (Fifty).', '200 + 50.');

const k4b3 = "Unit 3: My Friends and I";
addQ(4, k4b3, 'Ciri fisik seseorang yang berbadan sangat tinggi disebut...', ['Short', 'Tall', 'Fat', 'Thin'], 1, 'Tall = Tinggi.', 'Tinggi menjulang.');
addQ(4, k4b3, 'Lawan kata dari "Tall" (Tinggi) adalah...', ['Short (Pendek)', 'Big (Besar)', 'Thin (Kurus)', 'Fat (Gemuk)'], 0, 'Short = Pendek.', 'Pendek.');
addQ(4, k4b3, 'Rambut lurus dalam bahasa Inggris disebut...', ['Curly hair', 'Short hair', 'Straight hair', 'Long hair'], 2, 'Straight = Lurus (tidak keriting).', 'Straight.');
addQ(4, k4b3, 'Rambut keriting (ikal) dalam bahasa Inggris disebut...', ['Curly hair', 'Straight hair', 'Black hair', 'White hair'], 0, 'Curly = Keriting (ikal).', 'Curly.');
addQ(4, k4b3, 'Seseorang yang sangat kurus disebut...', ['Fat', 'Thin (Kurus)', 'Tall', 'Smart'], 1, 'Thin = Kurus / Tipis.', 'Tidak gemuk.');
addQ(4, k4b3, 'Lawan kata dari "Thin" (Kurus) adalah...', ['Tall (Tinggi)', 'Short (Pendek)', 'Fat (Gemuk)', 'Kind (Baik)'], 2, 'Fat = Gemuk.', 'Gendut.');
addQ(4, k4b3, 'Sifat seseorang yang suka membantu dan murah senyum disebut...', ['Lazy (Malas)', 'Angry (Marah)', 'Kind / Friendly (Baik/Ramah)', 'Sad (Sedih)'], 2, 'Friendly = Mudah berteman.', 'Baik hati.');
addQ(4, k4b3, 'Siswa yang selalu belajar rajin setiap malam disebut siswa yang...', ['Lazy', 'Diligent (Rajin)', 'Fat', 'Tall'], 1, 'Diligent = Rajin / Tekun.', 'Rajin belajar.');
addQ(4, k4b3, 'Anak yang pintar dan cerdas dalam pelajaran disebut...', ['Smart / Clever', 'Lazy', 'Thin', 'Short'], 0, 'Smart = Pintar.', 'Cerdas.');
addQ(4, k4b3, '"Budi is a tall boy with curly hair." Artinya...', ['Budi anak yang pendek berambut lurus', 'Budi anak yang tinggi berambut lurus', 'Budi anak yang tinggi berambut keriting', 'Budi anak gemuk berambut keriting'], 2, 'Tall = Tinggi, Curly = Keriting.', 'Tinggi dan keriting.');

const k4b4 = "Unit 4: My Transportation";
addQ(4, k4b4, 'Kendaraan roda dua yang tidak menggunakan mesin (dikayuh) adalah...', ['Car', 'Bus', 'Bicycle (Sepeda)', 'Train'], 2, 'Bicycle = Sepeda (Bi=Dua, Cycle=Roda).', 'Dikayuh kaki.');
addQ(4, k4b4, 'Kendaraan darat panjang yang berjalan di atas rel baja adalah...', ['Train (Kereta api)', 'Bus', 'Ship', 'Airplane'], 0, 'Train = Kereta api.', 'Kereta.');
addQ(4, k4b4, 'Kendaraan berukuran sangat besar yang mengangkut penumpang di udara adalah...', ['Train', 'Ship', 'Airplane / Plane', 'Car'], 2, 'Plane = Pesawat terbang.', 'Terbang di langit.');
addQ(4, k4b4, 'Kendaraan laut besar pengangkut barang dan orang antar pulau adalah...', ['Bicycle', 'Car', 'Ship (Kapal laut)', 'Bus'], 2, 'Ship = Kapal besar.', 'Kapal.');
addQ(4, k4b4, '"I go to school ... bicycle." (Saya pergi sekolah NAIK sepeda). Kata depan yang tepat adalah...', ['In', 'By', 'On', 'With'], 1, 'By digunakan untuk menyatakan alat transportasi (By bus, By car).', 'Pakai "By".');
addQ(4, k4b4, 'Ayah pergi bekerja mengendarai mobil. "My father goes to work by..."', ['Train', 'Bus', 'Car', 'Ship'], 2, 'Car = Mobil roda empat.', 'Mobil.');
addQ(4, k4b4, 'Jika rumahmu sangat dekat dengan sekolah, kamu berjalan kaki. "I go to school on..."', ['Foot (Jalan kaki)', 'Car', 'Bus', 'Bicycle'], 0, 'On foot = Berjalan kaki.', 'Kaki.');
addQ(4, k4b4, 'Tempat berhentinya pesawat terbang untuk menaikkan penumpang disebut...', ['Bus station', 'Harbor (Pelabuhan)', 'Airport (Bandara)', 'Railway station'], 2, 'Air = Udara, Port = Pelabuhan.', 'Bandara udara.');
addQ(4, k4b4, 'Tempat berhentinya kapal laut disebut...', ['Airport', 'Railway station', 'Harbor / Port (Pelabuhan)', 'Bus stop'], 2, 'Harbor = Pelabuhan kapal.', 'Pelabuhan.');
addQ(4, k4b4, 'Kereta api (Train) berhenti di...', ['Airport', 'Railway station (Stasiun)', 'Harbor', 'Bus stop'], 1, 'Station = Stasiun kereta.', 'Stasiun.');

const k4b5 = "Unit 5: Where Is the Public Library?";
addQ(4, k4b5, 'Perintah "Belok Kiri" dalam bahasa Inggris adalah...', ['Turn right', 'Go straight', 'Turn left', 'Stop'], 2, 'Left = Kiri.', 'Kiri.');
addQ(4, k4b5, 'Perintah "Belok Kanan" dalam bahasa Inggris adalah...', ['Turn left', 'Go straight', 'Turn right', 'Stop'], 2, 'Right = Kanan.', 'Kanan.');
addQ(4, k4b5, 'Perintah "Jalan lurus terus" dalam bahasa Inggris adalah...', ['Turn left', 'Turn right', 'Go straight', 'Go back'], 2, 'Straight = Lurus tanpa belok.', 'Jalan lurus.');
addQ(4, k4b5, 'Tempat umum untuk menyimpan, menabung, atau meminjam uang adalah...', ['Hospital', 'Bank', 'Post office', 'Park'], 1, 'Bank = Tempat urusan uang.', 'B-A-N-K.');
addQ(4, k4b5, 'Tempat merawat orang sakit gawat dengan banyak dokter dan perawat adalah...', ['Bank', 'Hospital (Rumah Sakit)', 'Post office', 'Market'], 1, 'Hospital = Rumah sakit besar.', 'Rumah sakit.');
addQ(4, k4b5, 'Tempat untuk mengirim surat atau paket barang adalah...', ['Post office (Kantor Pos)', 'Hospital', 'Park', 'Bank'], 0, 'Post = Pos / Pengiriman.', 'Kantor pos.');
addQ(4, k4b5, 'Tempat terbuka hijau dengan pohon dan bangku untuk bermain/bersantai adalah...', ['Hospital', 'Bank', 'Park (Taman)', 'Market'], 2, 'Park = Taman kota.', 'Taman.');
addQ(4, k4b5, 'Tempat bertemunya penjual dan pembeli (pasar) dalam bahasa Inggris disebut...', ['Market', 'Park', 'Bank', 'Post office'], 0, 'Market = Pasar (contoh: Supermarket).', 'Pasar belanja.');
addQ(4, k4b5, '"Where is the hospital?" (Di mana rumah sakit?). Pertanyaan ini menanyakan...', ['Waktu', 'Lokasi/Arah suatu tempat', 'Harga barang', 'Nama orang'], 1, 'Where = Di mana.', 'Menanyakan tempat.');
addQ(4, k4b5, '"Stop at the red light." Artinya...', ['Jalan lurus di lampu merah', 'Berhenti di lampu merah (rambu lalu lintas)', 'Belok kiri di lampu merah', 'Belok kanan'], 1, 'Stop = Berhenti.', 'Berhenti.');

const k4b6 = "Unit 6: The Way to the Museum";
addQ(4, k4b6, 'Kata depan (preposition) yang artinya "Di sebelah / Berdampingan" adalah...', ['Next to', 'Opposite', 'Between', 'In'], 0, 'Next to = Di sebelah persis.', 'Di sebelah.');
addQ(4, k4b6, 'Kata depan (preposition) yang artinya "Di antara dua benda/bangunan" adalah...', ['Opposite', 'Between', 'Next to', 'On'], 1, 'Between = Di antara (tengah-tengah).', 'Di antara A dan B.');
addQ(4, k4b6, 'Kata depan (preposition) yang artinya "Berseberangan / Berhadapan (dipisah jalan)" adalah...', ['Next to', 'Opposite', 'Between', 'Under'], 1, 'Opposite = Saling berhadapan.', 'Seberang jalan.');
addQ(4, k4b6, '"The bank is between the hospital and the school." Artinya bank berada...', ['Di sebelah sekolah', 'Di seberang rumah sakit', 'Di antara rumah sakit dan sekolah', 'Di dalam sekolah'], 2, 'Between = Di tengah-tengah dua tempat.', 'Di tengah-tengah dua tempat.');
addQ(4, k4b6, 'Jika museum berada tepat di seberang jalan taman, kalimatnya adalah...', ['The museum is next to the park', 'The museum is opposite the park', 'The museum is between the park', 'The museum is in the park'], 1, 'Opposite = Berseberangan.', 'Seberang jalan.');
addQ(4, k4b6, 'Tempat untuk menyimpan benda-benda bersejarah kuno (pameran) adalah...', ['Museum', 'Hospital', 'Bank', 'Market'], 0, 'Museum = Tempat menyimpan sejarah.', 'M-u-s-e-u-m.');
addQ(4, k4b6, '"Go straight and turn left. The museum is on your right." Artinya...', ['Lurus lalu belok kanan, museum di kiri', 'Lurus lalu belok kiri, museum ada di sebelah kananmu', 'Belok kiri lalu belok kanan', 'Berhenti di kiri museum'], 1, 'Go straight (Lurus), turn left (belok kiri), on your right (di sisi kananmu).', 'Lurus, belok kiri, ada di sebelah kanan.');
addQ(4, k4b6, 'Simbol pertigaan dalam bahasa Inggris disebut...', ['T-junction', 'Crossroads', 'Roundabout', 'Straight'], 0, 'T-junction = Simpang tiga (berbentuk T).', 'Bentuk huruf T.');
addQ(4, k4b6, 'Simbol perempatan jalan dalam bahasa Inggris disebut...', ['T-junction', 'Crossroads', 'Roundabout', 'Dead end'], 1, 'Cross = Silang/Perempatan.', 'Persilangan.');
addQ(4, k4b6, 'Bundaran jalan raya bahasa Inggrisnya adalah...', ['Roundabout', 'T-junction', 'Crossroads', 'Traffic light'], 0, 'Round = Bundar/Melingkar.', 'Bundaran lalu lintas.');

const k4b7 = "Unit 7: I Lost My Bag";
addQ(4, k4b7, 'Kata ganti kepemilikan (Possessive Adjective) untuk "Saya" (I) adalah...', ['Your', 'My', 'His', 'Her'], 1, 'My book = Buku saya.', 'M-y.');
addQ(4, k4b7, 'Kata ganti kepemilikan untuk "Kamu" (You) adalah...', ['My', 'Your', 'Our', 'Their'], 1, 'Your book = Buku kamu.', 'Y-o-u-r.');
addQ(4, k4b7, 'Kata ganti kepemilikan untuk "Dia (Laki-laki)" (He) adalah...', ['Her', 'His', 'My', 'Our'], 1, 'His book = Bukunya (Laki-laki).', 'H-i-s.');
addQ(4, k4b7, 'Kata ganti kepemilikan untuk "Dia (Perempuan)" (She) adalah...', ['His', 'Her', 'Your', 'Their'], 1, 'Her book = Bukunya (Perempuan).', 'H-e-r.');
addQ(4, k4b7, 'Kata ganti kepemilikan untuk "Mereka" (They) adalah...', ['Our', 'My', 'Your', 'Their'], 3, 'Their books = Buku-buku mereka.', 'T-h-e-i-r.');
addQ(4, k4b7, 'Kata ganti kepemilikan untuk "Kami/Kita" (We) adalah...', ['Our', 'Your', 'Their', 'His'], 0, 'Our school = Sekolah kita.', 'O-u-r.');
addQ(4, k4b7, '"I lost my bag." Artinya...', ['Saya menemukan tas saya', 'Saya membeli tas', 'Saya kehilangan tas saya', 'Ini tas saya'], 2, 'Lost = Hilang (dari kata lose).', 'Kehilangan sesuatu.');
addQ(4, k4b7, 'Kalimat "This is Budi. ... bag is blue." Kata ganti yang tepat untuk Budi (Laki-laki) adalah...', ['My', 'Her', 'His', 'Your'], 2, 'Budi laki-laki (He) maka kepemilikannya (His).', 'Tasnya (laki-laki).');
addQ(4, k4b7, 'Kalimat "This is Siti. ... bag is red." Kata ganti yang tepat untuk Siti (Perempuan) adalah...', ['His', 'Her', 'My', 'Our'], 1, 'Siti perempuan (She) maka kepemilikannya (Her).', 'Tasnya (Perempuan).');
addQ(4, k4b7, 'Pertanyaan untuk mencari barang yang hilang: "... is my pen?" (Di manakah pulpenku?)', ['Where', 'What', 'Who', 'When'], 0, 'Where = Di mana (Menanyakan tempat).', 'Di mana.');

const k4b8 = "Unit 8: When Do You Get Up?";
addQ(4, k4b8, 'Pola Simple Present Tense untuk subjek "I" (Saya) adalah...', ['I gets up', 'I get up', 'I getting up', 'I to get up'], 1, 'Subjek I, You, We, They kata kerjanya TIDAK ditambah s/es.', 'Tidak pakai akhiran s/es.');
addQ(4, k4b8, 'Pola Simple Present Tense untuk subjek "He" (Dia Laki-laki) adalah...', ['He get up', 'He gets up', 'He getting up', 'He got up'], 1, 'Subjek He, She, It kata kerjanya HARUS ditambah s/es.', 'Ada akhiran -s (gets).');
addQ(4, k4b8, 'She ... (mencuci) her face every morning.', ['Wash', 'Washes', 'Washing', 'Washed'], 1, 'Subjek She, kata "wash" (berakhiran sh) ditambah "es" menjadi washes.', 'Akhiran -es.');
addQ(4, k4b8, 'They ... (bermain) football every Sunday.', ['Plays', 'Playing', 'Play', 'Played'], 2, 'Subjek They, kata kerjanya asli tanpa tambahan.', 'Kata kerja murni asli.');
addQ(4, k4b8, 'Kalimat tanya (Do/Does) untuk subjek "You": "... you take a bath in the morning?"', ['Does', 'Do', 'Are', 'Is'], 1, 'Do digunakan untuk I, You, We, They.', 'Pakai Do.');
addQ(4, k4b8, 'Kalimat tanya (Do/Does) untuk subjek "She": "... she go to school?"', ['Do', 'Does', 'Is', 'Are'], 1, 'Does digunakan untuk He, She, It.', 'Pakai Does.');
addQ(4, k4b8, 'My father ... (pergi) to work at 7 o\'clock.', ['Go', 'Goes', 'Going', 'Went'], 1, 'My father = He (Tunggal), sehingga kata kerjanya "goes".', 'Akhiran -es.');
addQ(4, k4b8, '"When do you get up?" (Kapan kamu bangun tidur?). Jawabannya...', ['I get up at 5 o\'clock', 'He gets up at 5 o\'clock', 'I am sleeping', 'You get up early'], 0, 'Ditanya "you", dijawab dengan "I".', 'Saya bangun...');
addQ(4, k4b8, '"Every morning" artinya...', ['Setiap malam', 'Setiap sore', 'Setiap pagi', 'Setiap hari'], 2, 'Every = Setiap, Morning = Pagi.', 'Tiap pagi.');
addQ(4, k4b8, 'I don\'t ... (suka) apples, but he doesn\'t ... (suka) bananas.', ['likes / like', 'like / like', 'like / likes', 'likes / likes'], 1, 'Setelah "don\'t" atau "doesn\'t", kata kerja kembali ke bentuk murni (tanpa s).', 'Kata kerja murni tanpa tambahan apapun.');

// =================== KELAS 5 ===================
const k5b1 = "Unit 1: What Did You Do Yesterday?";
addQ(5, k5b1, 'Tense (waktu) yang digunakan untuk menceritakan kejadian di MASA LAMPAU (sudah terjadi) adalah...', ['Simple Present Tense', 'Present Continuous Tense', 'Simple Past Tense', 'Future Tense'], 2, 'Past = Masa lampau/lewat.', 'Ada kata Past.');
addQ(5, k5b1, 'Keterangan waktu "Yesterday" artinya...', ['Besok', 'Hari ini', 'Kemarin', 'Bulan depan'], 2, 'Menunjukkan waktu yang sudah berlalu (Past Tense).', 'Satu hari yang lalu.');
addQ(5, k5b1, 'Keterangan waktu "Last night" artinya...', ['Nanti malam', 'Semalam / Tadi malam', 'Besok pagi', 'Tahun lalu'], 1, 'Last = Lalu/Selesai, Night = Malam.', 'Malam kemarin.');
addQ(5, k5b1, 'Bentuk lampau (Verb 2) dari kata kerja "Play" (Regular verb) adalah...', ['Playing', 'Plays', 'Played', 'Play'], 2, 'Regular verb (kata kerja beraturan) cukup ditambah -ed di akhir.', 'Akhiran -ed.');
addQ(5, k5b1, 'Bentuk lampau (Verb 2) dari kata kerja "Go" (Irregular verb) adalah...', ['Goed', 'Went', 'Gone', 'Going'], 1, 'Irregular verb (tidak beraturan) berubah bentuk, dari Go menjadi Went.', 'Berubah menjadi awalan huruf W.');
addQ(5, k5b1, 'Bentuk lampau (Verb 2) dari kata kerja "Eat" (Makan) adalah...', ['Eated', 'Eaten', 'Ate', 'Eating'], 2, 'Eat menjadi Ate (Irregular verb).', 'Ejaan hurufnya dibalik (A-T-E).');
addQ(5, k5b1, 'I ... (bermain) football yesterday.', ['Play', 'Played', 'Plays', 'Playing'], 1, 'Kejadian "yesterday" maka menggunakan Verb 2 (-ed).', 'Ada akhiran ed.');
addQ(5, k5b1, 'She ... (pergi) to the zoo last week.', ['Go', 'Went', 'Goes', 'Going'], 1, 'Bentuk lampau dari Go adalah Went.', 'Gunakan Went.');
addQ(5, k5b1, 'Untuk kalimat negatif lampau, kita menggunakan kata bantu...', ['Don\'t (Do not)', 'Doesn\'t (Does not)', 'Didn\'t (Did not)', 'Aren\'t'], 2, 'Did adalah bentuk lampau dari Do/Does.', 'D-I-D.');
addQ(5, k5b1, 'I ... (tidak makan) noodle last night.', ['don\'t eat', 'didn\'t eat', 'didn\'t ate', 'doesn\'t eat'], 1, 'Setelah "didn\'t" kata kerja kembali ke bentuk Verb 1 murni (eat, bukan ate).', 'Didn\'t + Verb asli (eat).');

const k5b2 = "Unit 2: My Healthy Body";
addQ(5, k5b2, '"Headache" (Head-ache) artinya sakit...', ['Perut', 'Kepala', 'Gigi', 'Telinga'], 1, 'Head = Kepala, Ache = Sakit.', 'Pusing kepala.');
addQ(5, k5b2, '"Stomachache" artinya sakit...', ['Kepala', 'Gigi', 'Perut', 'Telinga'], 2, 'Stomach = Perut.', 'Mulas perut.');
addQ(5, k5b2, '"Toothache" artinya sakit...', ['Gigi', 'Kepala', 'Mata', 'Kaki'], 0, 'Tooth = Gigi.', 'Gigi berlubang.');
addQ(5, k5b2, 'Jika suhu tubuhmu tinggi dan panas (demam), bahasa Inggrisnya adalah...', ['Cold', 'Cough', 'Fever', 'Healthy'], 2, 'Fever = Demam / Suhu badan panas.', 'F-e-v-e-r.');
addQ(5, k5b2, 'Penyakit pilek atau kedinginan dalam bahasa Inggris disebut...', ['Cough', 'Cold', 'Fever', 'Toothache'], 1, 'Cold = Pilek/Flu dingin.', 'Pilek.');
addQ(5, k5b2, 'Batuk dalam bahasa Inggris disebut...', ['Cough', 'Cold', 'Fever', 'Headache'], 0, 'Cough (dibaca "kaf") = Batuk.', 'C-o-u-g-h.');
addQ(5, k5b2, 'Jika temanmu sakit, saran yang tepat: "You should..." (Kamu seharusnya...)', ['Go to school', 'Play football', 'Take a rest (Istirahat)', 'Eat ice cream'], 2, 'Orang sakit butuh istirahat.', 'Tidur / Istirahat.');
addQ(5, k5b2, 'Temanmu sakit gigi parah. "You should see a..."', ['Teacher', 'Police', 'Dentist (Dokter Gigi)', 'Pilot'], 2, 'Dentist = Dokter spesialis gigi.', 'Dokter spesialis gigi.');
addQ(5, k5b2, 'Seseorang yang sehat disebut...', ['Sick', 'Ill', 'Healthy', 'Weak'], 2, 'Healthy = Sehat/Bugar.', 'H-e-a-l-t-h-y.');
addQ(5, k5b2, 'Anton is coughing heavily. You should say: "Don\'t drink ... water!"', ['Warm (Hangat)', 'Hot', 'Cold/Ice (Es dingin)', 'Clean'], 2, 'Orang batuk dilarang minum air es dingin (cold water).', 'Minuman dingin.');

const k5b3 = "Unit 3: How Much Is It?";
addQ(5, k5b3, 'Bahasa Inggris dari "Seribu" (1.000) adalah...', ['One hundred', 'One thousand', 'One million', 'One ten'], 1, 'Thousand = Ribuan.', 'Ribuan.');
addQ(5, k5b3, 'Bahasa Inggris dari "Satu Juta" (1.000.000) adalah...', ['One thousand', 'One billion', 'One million', 'One hundred'], 2, 'Million = Jutaan.', 'Jutaan.');
addQ(5, k5b3, 'Uang sebesar Rp 5.000 dibaca...', ['Five hundred rupiahs', 'Fifty thousand rupiahs', 'Five thousand rupiahs', 'Five rupiahs'], 2, 'Five (5) thousand (ribu).', '5 Ribu.');
addQ(5, k5b3, 'Uang sebesar Rp 50.000 dibaca...', ['Five thousand rupiahs', 'Fifty thousand rupiahs', 'Fifteen thousand rupiahs', 'Fifty million rupiahs'], 1, 'Fifty (50) thousand (ribu).', '50 Ribu.');
addQ(5, k5b3, '"How much is this book?" - "It is twenty thousand rupiahs." Berapakah harganya?', ['Rp 2.000', 'Rp 20.000', 'Rp 200.000', 'Rp 12.000'], 1, 'Twenty = 20, Thousand = Ribu (000).', 'Angka 20 tambah ribu.');
addQ(5, k5b3, 'Kosakata tempat orang berbelanja kebutuhan sehari-hari yang besar dan bersih adalah...', ['Bank', 'Hospital', 'Supermarket', 'Post office'], 2, 'Supermarket = Pasar swalayan besar.', 'Toko besar ber-AC.');
addQ(5, k5b3, 'Uang kertas dalam bahasa Inggris disebut...', ['Coin', 'Paper money / Banknote', 'Card', 'Cheque'], 1, 'Paper = Kertas.', 'Uang Kertas.');
addQ(5, k5b3, 'Uang logam (recehan) disebut...', ['Coin', 'Paper', 'Note', 'Bill'], 0, 'Koin (logam bundar).', 'Koin.');
addQ(5, k5b3, 'Orang yang melayani pembayaran di kasir toko disebut...', ['Teacher', 'Doctor', 'Cashier (Kasir)', 'Security'], 2, 'Orang yang menerima uang belanjaan.', 'Kasir.');
addQ(5, k5b3, 'Jika barang terlalu mahal dan kita ingin meminta diskon (menawar harga), kita berkata...', ['It is too cheap', 'It is too expensive (Sangat mahal). Can you give me a discount?', 'I don\'t want money', 'I will run away'], 1, 'Expensive = Mahal.', 'Kemahalan.');

const k5b4 = "Unit 4: The Extracurricular Activities";
addQ(5, k5b4, 'Kegiatan ekstrakurikuler "Pramuka" dalam bahasa Inggris disebut...', ['Scout', 'Choir', 'Sports club', 'Dance club'], 0, 'Scout = Pramuka / Pandu.', 'S-c-o-u-t.');
addQ(5, k5b4, 'Ekstrakurikuler menyanyi paduan suara disebut...', ['Traditional dance', 'Choir', 'Basketball', 'Painting'], 1, 'Choir (dibaca "kwa-yer") = Paduan suara.', 'Paduan suara.');
addQ(5, k5b4, 'Kegiatan menari tarian daerah disebut ekstrakurikuler...', ['Modern dance', 'Traditional dance', 'Ballet', 'Choir'], 1, 'Traditional = Tradisional / Daerah.', 'Tarian tradisional.');
addQ(5, k5b4, 'Pencak silat dan Karate termasuk ke dalam ekstrakurikuler (klub)...', ['Music club', 'Art club', 'Martial arts (Bela Diri)', 'Science club'], 2, 'Martial arts = Seni bela diri (pukulan dan tendangan).', 'Bela diri.');
addQ(5, k5b4, 'Nama-nama hari Senin sampai Minggu dalam bahasa Inggris yang benar adalah...', ['Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday', 'January, February, March...', 'Morning, Afternoon, Evening...', 'Red, Blue, Green...'], 0, 'Urutan nama hari dalam sepekan (Days of the week).', 'Senin, selasa, rabu...');
addQ(5, k5b4, 'Jadwal ekskul Pramuka adalah hari "Friday". Friday artinya hari...', ['Rabu', 'Kamis', 'Jumat', 'Sabtu'], 2, 'Friday = Jumat, hari kelima kerja.', 'Hari sebelum Sabtu.');
addQ(5, k5b4, 'Jadwal ekskul Paduan Suara (Choir) adalah hari "Wednesday". Wednesday artinya hari...', ['Senin', 'Selasa', 'Rabu', 'Kamis'], 2, 'Wednesday = Rabu.', 'Rabu.');
addQ(5, k5b4, 'Kegiatan akhir pekan sekolah biasanya libur pada hari "Sunday". Sunday artinya...', ['Sabtu', 'Minggu / Ahad', 'Senin', 'Jumat'], 1, 'Sun-day (Hari matahari) biasanya libur akhir pekan.', 'Hari ke tujuh libur santai.');
addQ(5, k5b4, 'Klub menggambar dan melukis disebut...', ['Sport club', 'Art / Painting club (Seni)', 'English club', 'Math club'], 1, 'Art = Seni, Paint = Melukis.', 'Seni rupa.');
addQ(5, k5b4, 'Alasan siswa mengikuti kegiatan ekstrakurikuler adalah...', ['To sleep', 'To get sick', 'To learn new skills and make friends (Belajar skill baru)', 'To cry'], 2, 'Menambah keterampilan dan teman baru.', 'Menambah wawasan hobi.');

const k5b5 = "Unit 5: Comparing Things";
addQ(5, k5b5, 'Untuk membandingkan dua benda (Lebih...), kita menggunakan tingkat perbandingan...', ['Positive', 'Comparative Degree', 'Superlative', 'Past tense'], 1, 'Comparative (Banding) untuk 2 benda.', 'Compare (Membandingkan).');
addQ(5, k5b5, 'Gajah "lebih besar" daripada sapi. Kata "lebih besar" bahasa Inggrisnya...', ['Big', 'Biger', 'Bigger', 'Biggest'], 2, 'Kata sifat pendek (1 suku kata) ditambah -er di belakang (Big -> Bigger). Huruf g digandakan.', 'Akhiran -er.');
addQ(5, k5b5, 'Sepeda "lebih lambat" daripada mobil. Lambat (Slow) diubah menjadi "Lebih lambat"...', ['Slower', 'Slow', 'More slow', 'Slowest'], 0, 'Slow (pendek) ditambah -er = Slower.', 'Akhiran -er.');
addQ(5, k5b5, 'Untuk kata sifat panjang (lebih dari 2 suku kata) seperti "Expensive" (Mahal), cara mengubahnya menjadi "Lebih Mahal" adalah...', ['Expensiver', 'More expensive', 'Most expensive', 'Expensive-er'], 1, 'Ditambah kata "More" di depannya, bukan -er di belakang.', 'Gunakan kata awalan "More".');
addQ(5, k5b5, 'Mobil "lebih mahal" daripada sepeda. The car is ... than the bicycle.', ['More expensive', 'Expensiver', 'Cheaper', 'Bigger'], 0, 'Mobil harganya lebih tinggi/mahal.', 'Pakai awalan "More".');
addQ(5, k5b5, 'Kata penghubung wajib yang artinya "daripada" dalam perbandingan adalah...', ['Then', 'Than', 'That', 'The'], 1, 'Contoh: bigger THAN you (lebih besar DARIPADA kamu).', 'T-h-a-n (pakai A).');
addQ(5, k5b5, 'Budi is 150 cm. Anton is 140 cm. Budi is ... than Anton.', ['Shorter', 'Taller (Lebih tinggi)', 'Fatter', 'Smaller'], 1, 'Budi lebih tinggi (150 > 140).', 'Tinggi + er.');
addQ(5, k5b5, 'Bentuk comparative (lebih) iregular (tidak beraturan) dari kata "Good" (Bagus) adalah...', ['Gooder', 'More good', 'Better (Lebih baik)', 'Best'], 2, 'Bukan gooder, tapi better.', 'Huruf depannya B.');
addQ(5, k5b5, 'Bentuk comparative dari "Bad" (Buruk) adalah...', ['Bader', 'More bad', 'Worse (Lebih buruk)', 'Worst'], 2, 'Bukan bader, tapi worse.', 'Worse.');
addQ(5, k5b5, 'A cheetah is ... (lebih cepat) than a turtle.', ['Slow', 'Fast', 'Faster', 'Fastest'], 2, 'Fast (cepat) + er (lebih).', 'Cepat + er.');

const k5b6 = "Unit 6: The Most Expensive";
addQ(5, k5b6, 'Untuk menyatakan "Paling..." (di antara semua/lebih dari 2 benda), kita menggunakan tingkat...', ['Comparative', 'Superlative Degree', 'Positive', 'Present tense'], 1, 'Superlative (Tingkat Paling/Super).', 'Super / Paling ujung.');
addQ(5, k5b6, 'Hewan darat yang "Paling tinggi" (Tinggi = Tall) adalah jerapah. "Paling tinggi" bahasa Inggrisnya...', ['Taller', 'The tallest', 'More tall', 'Tall'], 1, 'Kata sifat pendek ditambah "The ... -est".', 'Akhiran -est.');
addQ(5, k5b6, 'Pesawat adalah transportasi "Paling cepat" (Fast). "Paling cepat" = ...', ['Faster', 'Fast', 'The fastest', 'More fast'], 2, 'Fast + est.', 'Akhiran -est.');
addQ(5, k5b6, 'Untuk kata sifat panjang seperti "Expensive" (Mahal), cara mengubahnya menjadi "Paling Mahal" adalah...', ['The expensivest', 'The more expensive', 'The most expensive', 'Expensiver'], 2, 'Ditambah kata "The most" di depannya.', 'Gunakan awalan "The most".');
addQ(5, k5b6, 'Tas itu harganya 1 juta. Itu adalah tas "Paling mahal". It is ... bag.', ['The most expensive', 'The more expensive', 'Cheaper', 'The cheapest'], 0, 'Paling mahal (The most expensive).', 'The most...');
addQ(5, k5b6, 'Bentuk superlative iregular dari "Good" (Bagus) -> "Paling Bagus / Terbaik" adalah...', ['Goodest', 'Most good', 'Better', 'The best'], 3, 'Seperti istilah "Dia teman terbaikku" (My best friend).', 'B-e-s-t.');
addQ(5, k5b6, 'Bentuk superlative dari "Bad" (Buruk) -> "Paling Buruk" adalah...', ['Baddest', 'The worst', 'Worse', 'Most bad'], 1, 'Bukan baddest, tapi the worst.', 'W-o-r-s-t.');
addQ(5, k5b6, 'Semut adalah hewan darat yang "Paling kecil" (Small). Semut is ... animal.', ['The smallest', 'Smaller', 'Small', 'Most small'], 0, 'Small + est.', 'Akhiran -est.');
addQ(5, k5b6, 'Bunga mawar sangat cantik (Beautiful). Mawar adalah bunga "Paling cantik". The rose is ... flower.', ['Beautifulest', 'The most beautiful', 'More beautiful', 'The beauty'], 1, 'Beautiful kata sifat panjang (3 suku kata), pakai "The most".', 'The most...');
addQ(5, k5b6, 'Siapa yang paling tua (Old) di keluargamu? "Kakek adalah yang paling tua." Grandpa is ...', ['Older', 'The oldest', 'Old', 'Most old'], 1, 'Old + est.', 'Akhiran -est.');

const k5b7 = "Unit 7: Protecting Our Earth";
addQ(5, k5b7, 'Istilah bahasa Inggris untuk "Mendaur ulang sampah" agar bisa jadi barang berguna lagi adalah...', ['Throw away', 'Recycle', 'Burn', 'Cut down'], 1, 'Recycle (Re = ulang, Cycle = siklus/putar).', 'R-e-c-y-c-l-e.');
addQ(5, k5b7, 'Sampah secara umum dalam bahasa Inggris disebut...', ['Rubbish / Trash', 'Water', 'Tree', 'Paper'], 0, 'Trash can = Tempat sampah.', 'Trash/Rubbish.');
addQ(5, k5b7, 'Peringatan/Larangan "Jangan membuang sampah sembarangan!" dalam bahasa Inggris adalah...', ['Let\'s throw trash', 'Don\'t throw trash carelessly!', 'Save energy', 'Cut the trees'], 1, 'Don\'t = Jangan.', 'Ada kata larangan (Don\'t).');
addQ(5, k5b7, 'Ajakan "Ayo bersihkan ruang kelas!" dalam bahasa Inggris adalah...', ['Let\'s dirty the room!', 'Let\'s clean the classroom!', 'Don\'t clean!', 'Stop cleaning!'], 1, 'Let\'s = Ayo (Let us). Clean = Bersihkan.', 'Gunakan kata "Let\'s" (Ayo).');
addQ(5, k5b7, 'Plastik yang terbuang ke laut dan membahayakan ikan disebut...', ['Plastic waste', 'Food waste', 'Clean water', 'Air pollution'], 0, 'Waste = Limbah/Sampah, Plastic = Plastik.', 'Limbah plastik.');
addQ(5, k5b7, 'Untuk mencegah global warming, kita disarankan untuk menanam pohon. Menanam pohon = ...', ['Cut trees', 'Plant trees', 'Burn trees', 'Climb trees'], 1, 'Plant = Menanam (sebagai kata kerja).', 'Plant...');
addQ(5, k5b7, 'Mematikan lampu di siang hari adalah salah satu cara untuk...', ['Waste energy (Boros)', 'Save energy (Hemat energi)', 'Make pollution', 'Cut trees'], 1, 'Save = Menyelamatkan / Menghemat.', 'Menghemat (Save).');
addQ(5, k5b7, 'Udara kotor dari knalpot pabrik dan mobil menyebabkan...', ['Water pollution', 'Soil pollution', 'Air pollution (Polusi udara)', 'Sound pollution'], 2, 'Air = Udara.', 'Polusi langit/udara.');
addQ(5, k5b7, '"Let\'s save our Earth!" Artinya...', ['Mari hancurkan Bumi kita!', 'Mari tinggalkan Bumi!', 'Mari selamatkan/jaga Bumi kita!', 'Mari buat polusi!'], 2, 'Save = Jaga/Selamatkan, Earth = Bumi.', 'Jaga tempat tinggal kita.');
addQ(5, k5b7, 'Daur ulang (Recycle), Mengurangi (Reduce), dan Memakai ulang (Reuse) disingkat menjadi prinsip...', ['3R (Reduce, Reuse, Recycle)', '3M (Mengubur, Menutup...)', '5W 1H', 'ABC'], 0, 'Semuanya berawalan huruf R.', 'Prinsip Tiga R.');

const k5b8 = "Unit 8: My Future Plan";
addQ(5, k5b8, 'Tense (waktu) yang digunakan untuk menyatakan rencana (Plan) atau hal yang BELUM TERJADI di MASA DEPAN adalah...', ['Simple Past Tense', 'Present Continuous Tense', 'Future Tense', 'Simple Present Tense'], 2, 'Future = Masa depan.', 'Future.');
addQ(5, k5b8, 'Kata bantu (Auxiliary) yang sering digunakan untuk menyatakan kejadian pasti masa depan/rencana kuat adalah...', ['Did', 'Was', 'Going to / Will', 'Does'], 2, 'I am going to... / I will...', 'Will atau Going to.');
addQ(5, k5b8, 'Rumus pola rencana masa depan menggunakan "Going to" adalah...', ['Subject + to be (am/is/are) + going to + Verb 1', 'Subject + Verb 2', 'Subject + did + Verb 1', 'Subject + Verb-ing'], 0, 'Harus ada to be sebelum kata going to.', 'Pakai to be + going to.');
addQ(5, k5b8, 'I ... going to visit Bali next holiday.', ['is', 'are', 'am', 'was'], 2, 'Subjek I pasangannya am (I am going to).', 'Pasangan subjek saya (I).');
addQ(5, k5b8, 'She ... going to buy a new book tomorrow.', ['am', 'is', 'are', 'were'], 1, 'Subjek She pasangannya is (She is going to).', 'Is.');
addQ(5, k5b8, 'Keterangan waktu "Next week" artinya...', ['Minggu lalu', 'Minggu depan', 'Hari ini', 'Kemarin'], 1, 'Next = Depan/Selanjutnya, Week = Minggu (pekan).', 'Pekan depan.');
addQ(5, k5b8, 'Keterangan waktu "Tomorrow" artinya...', ['Besok', 'Kemarin', 'Tahun lalu', 'Bulan depan'], 0, 'Hari esok setelah hari ini.', 'Satu hari setelah ini.');
addQ(5, k5b8, '"What are you going to do tomorrow?" (Apa yang akan kamu lakukan besok?). Jawabannya...', ['I played football.', 'I am going to play football.', 'I was sleeping.', 'I eat rice.'], 1, 'Ditanya going to, dijawab going to juga.', 'Pilih yang pakai going to.');
addQ(5, k5b8, 'Kata "Will" bisa dipendekkan (disingkat) menjadi...', ['\'ll (contoh: I\'ll, She\'ll)', '\'s (contoh: I\'s)', '\'ve (contoh: I\'ve)', '\'d'], 0, 'I will = I\'ll.', 'Koma atas dan dua huruf L.');
addQ(5, k5b8, 'Kalimat negatif "Saya TIDAK AKAN pergi ke Jakarta besok" menggunakan kata bantu...', ['Didn\'t go', 'Don\'t go', 'Will not (Won\'t) go / Am not going to go', 'Haven\'t gone'], 2, 'Will not sering disingkat Won\'t.', 'Won\'t.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 160 questions for BAHASA_INGGRIS Kelas 4, 5!');
