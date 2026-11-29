const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const questions = db.questionBank || [];
let idCounter = questions.length + 1;

function addQ(topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `matematika_sd_${idCounter++}`,
    subject: 'MATEMATIKA',
    gradeLevel: 'SD',
    classLevel: 2,
    topic,
    questionText: qText,
    options,
    correctAnswerIndex: answerIdx,
    explanation: exp,
    hint
  });
}

// Bab 1: Bilangan sampai 500
const bab1 = "Bab 1: Bilangan sampai 500";
addQ(bab1, 'Angka 345 dibaca...', ['Tiga empat lima', 'Tiga ratus empat puluh lima', 'Tiga ratus lima puluh empat', 'Tiga ribu empat ratus lima'], 1, '345 terdiri dari 3 ratusan, 4 puluhan, 5 satuan.', 'Ingat nilai tempat ratusan.');
addQ(bab1, 'Nilai tempat angka 4 pada 248 adalah...', ['Ratusan', 'Puluhan', 'Satuan', 'Ribuan'], 1, '4 berada di posisi kedua dari belakang, yaitu puluhan.', 'Posisinya di tengah.');
addQ(bab1, 'Bilangan mana yang lebih besar dari 412?', ['400', '410', '421', '411'], 2, '421 memiliki angka puluhan yang lebih besar dari 412.', 'Bandingkan dari depan.');
addQ(bab1, 'Urutkan dari yang terkecil: 350, 310, 380!', ['310, 350, 380', '380, 350, 310', '350, 310, 380', '310, 380, 350'], 0, 'Diurutkan menjadi 310, lalu 350, lalu 380.', 'Cari yang paling sedikit dulu.');
addQ(bab1, 'Lambang bilangan "dua ratus delapan belas" adalah...', ['281', '208', '218', '211'], 2, '2 ratusan, 1 puluhan, 8 satuan = 218.', 'Dua ratus (200) + delapan belas (18).');
addQ(bab1, 'Angka ratusan pada bilangan 492 adalah...', ['9', '2', '4', '0'], 2, 'Angka terdepan (paling kiri) adalah ratusan, yaitu 4.', 'Letaknya paling depan.');
addQ(bab1, '300 + 40 + 7 = ...', ['347', '374', '743', '437'], 0, 'Gabungkan ratusan, puluhan, dan satuan menjadi 347.', 'Tinggal digabungkan.');
addQ(bab1, 'Bilangan ganjil di antara pilihan berikut adalah...', ['240', '351', '402', '500'], 1, 'Bilangan ganjil memiliki angka satuan 1,3,5,7, atau 9.', 'Lihat angka paling belakang.');
addQ(bab1, 'Antara 499 dan 501 terdapat angka...', ['498', '500', '502', '490'], 1, 'Setelah 499 adalah 500.', 'Hitung maju satu langkah.');
addQ(bab1, 'Berapa jumlah stik jika ada 2 ikat ratusan, 3 ikat puluhan, dan 1 stik satuan?', ['132', '321', '231', '213'], 2, '2 ratusan + 3 puluhan + 1 satuan = 231.', '2 ratusan = 200.');

// Bab 2: Penjumlahan dan Pengurangan
const bab2 = "Bab 2: Penjumlahan dan Pengurangan";
addQ(bab2, 'Berapa hasil dari 125 + 132?', ['250', '257', '267', '247'], 1, '100+100=200, 20+30=50, 5+2=7. Hasilnya 257.', 'Tambahkan satuan dengan satuan.');
addQ(bab2, '240 + 160 = ...', ['300', '350', '400', '450'], 2, '40+60=100. 200+100+100=400.', 'Gunakan teknik menyimpan.');
addQ(bab2, 'Hasil dari 350 - 120 adalah...', ['220', '230', '130', '330'], 1, '300-100=200, 50-20=30. Hasilnya 230.', 'Kurangkan puluhan dengan puluhan.');
addQ(bab2, '415 - 125 = ...', ['290', '300', '280', '310'], 0, '5-5=0, 10-2=8, 300-100=200, pinjam jadi 290.', 'Gunakan teknik meminjam.');
addQ(bab2, 'Andi punya 150 kelereng. Diberi ayah 75 kelereng. Total kelereng Andi?', ['200', '215', '225', '250'], 2, '150 + 75 = 225.', 'Lakukan penjumlahan.');
addQ(bab2, 'Ibu membeli 300 gram gula, digunakan 150 gram. Sisa gula?', ['100 gram', '150 gram', '200 gram', '250 gram'], 1, '300 - 150 = 150.', 'Lakukan pengurangan.');
addQ(bab2, '25 + ... = 100', ['50', '65', '75', '85'], 2, '100 - 25 = 75.', 'Kurangkan 100 dengan 25.');
addQ(bab2, 'Budi membaca 112 halaman hari ini dan 104 halaman kemarin. Totalnya?', ['206', '216', '316', '226'], 1, '112 + 104 = 216.', 'Tambahkan saja keduanya.');
addQ(bab2, '189 - 99 = ...', ['80', '90', '100', '110'], 1, '189 - 100 = 89, ditambah 1 jadi 90.', 'Kurangi 100, lalu tambah 1.');
addQ(bab2, 'Siti punya uang Rp 500, beli permen Rp 200. Sisa uangnya?', ['Rp 200', 'Rp 300', 'Rp 400', 'Rp 500'], 1, '500 - 200 = 300.', 'Hitung seperti biasa.');

// Bab 3: Pengukuran Panjang
const bab3 = "Bab 3: Pengukuran Panjang";
addQ(bab3, 'Alat untuk mengukur panjang buku adalah...', ['Meteran pita', 'Timbangan', 'Penggaris', 'Termometer'], 2, 'Penggaris digunakan untuk benda yang pendek.', 'Bentuknya lurus ada angkanya.');
addQ(bab3, '1 meter = ... sentimeter', ['10', '100', '1000', '50'], 1, 'Satu meter sama dengan seratus sentimeter (100 cm).', 'Nilainya ratusan.');
addQ(bab3, 'Panjang meja 2 meter. Sama dengan berapa sentimeter?', ['20 cm', '200 cm', '2000 cm', '2 cm'], 1, '2 meter = 2 x 100 cm = 200 cm.', 'Kali dengan 100.');
addQ(bab3, 'Pita Ani 120 cm, pita Budi 1 m. Siapa yang lebih panjang?', ['Ani', 'Budi', 'Sama panjang', 'Tidak tahu'], 0, '1 m = 100 cm. 120 cm > 100 cm, jadi Ani lebih panjang.', 'Ubah dulu ke satuan yang sama.');
addQ(bab3, 'Alat ukur yang cocok untuk mengukur panjang kain adalah...', ['Meteran roll', 'Meteran pita', 'Penggaris', 'Jangka sorong'], 1, 'Meteran pita biasa digunakan penjahit mengukur kain.', 'Dipakai oleh penjahit.');
addQ(bab3, '150 cm - 50 cm = ... meter', ['1', '10', '100', '0.5'], 0, '150 - 50 = 100 cm = 1 meter.', 'Kurangi dulu, lalu ubah ke meter.');
addQ(bab3, 'Mana yang paling pendek?', ['1 m', '50 cm', '150 cm', '120 cm'], 1, '1 m = 100 cm. 50 cm adalah yang terkecil.', 'Bandingkan dalam sentimeter.');
addQ(bab3, '2 m 30 cm = ... cm', ['230', '203', '320', '50'], 0, '2 m = 200 cm. 200 + 30 = 230 cm.', 'Ubah meter ke sentimeter.');
addQ(bab3, 'Jarak pohon ke rumah 3 m. Setara dengan...', ['30 cm', '300 cm', '3000 cm', '3 cm'], 1, '3 m = 300 cm.', '1 m = 100 cm.');
addQ(bab3, 'Budi menggambar garis 10 cm, disambung lagi 15 cm. Panjangnya?', ['20 cm', '25 cm', '30 cm', '35 cm'], 1, '10 cm + 15 cm = 25 cm.', 'Tambahkan saja angkanya.');

// Bab 4: Pengukuran Berat
const bab4 = "Bab 4: Pengukuran Berat";
addQ(bab4, 'Alat untuk mengukur berat badan adalah...', ['Penggaris', 'Meteran', 'Timbangan', 'Gelas ukur'], 2, 'Timbangan adalah alat ukur massa/berat.', 'Kamu naik di atasnya.');
addQ(bab4, '1 kilogram = ... gram', ['10', '100', '1000', '10000'], 2, 'Satu kilogram setara dengan seribu gram.', 'Nolnya ada tiga.');
addQ(bab4, 'Ibu beli 2 kg telur. Sama dengan berapa gram?', ['200 g', '20 g', '2000 g', '2 g'], 2, '2 x 1000 = 2000 gram.', 'Kali dengan 1000.');
addQ(bab4, 'Buku beratnya 500 gram, tas 1 kg. Mana yang lebih berat?', ['Buku', 'Tas', 'Sama berat', 'Tidak tahu'], 1, '1 kg = 1000 gram. 1000 gram > 500 gram, jadi tas lebih berat.', 'Ubah ke gram dulu.');
addQ(bab4, '3 kg + 2 kg = ... gram', ['5', '50', '500', '5000'], 3, '3+2 = 5 kg. 5 kg = 5000 gram.', 'Ubah ke gram di akhir.');
addQ(bab4, 'Berat 1 kg kapas dengan 1 kg besi, lebih berat mana?', ['Besi', 'Kapas', 'Sama berat', 'Timbangan rusak'], 2, 'Keduanya sama-sama 1 kilogram.', 'Lihat angka dan satuannya.');
addQ(bab4, '2500 gram = ... kg ... gram', ['2 kg 500 g', '25 kg 0 g', '20 kg 50 g', '5 kg 200 g'], 0, '2000 gram = 2 kg. Sisanya 500 gram.', 'Bagi ribuan dan ratusan.');
addQ(bab4, 'Timbangan kue menunjukkan angka 400. Satuannya pasti...', ['kg', 'gram', 'meter', 'liter'], 1, 'Timbangan kue kecil biasanya menggunakan satuan gram.', 'Kue beratnya tidak sampai berton-ton.');
addQ(bab4, '1000 gram apel dimakan separuhnya. Sisa berapa gram?', ['100', '500', '250', '200'], 1, '1000 dibagi 2 = 500 gram.', 'Separuh = dibagi dua.');
addQ(bab4, 'Untuk menimbang sekarung beras besar, alat yang cocok...', ['Timbangan kue', 'Timbangan badan', 'Timbangan duduk / dacin', 'Timbangan emas'], 2, 'Timbangan beras harus kuat untuk menahan berat.', 'Cari timbangan yang ukurannya besar.');

// Bab 5: Perkalian dan Pembagian
const bab5 = "Bab 5: Perkalian dan Pembagian";
addQ(bab5, 'Perkalian 3 x 4 artinya...', ['3+3+3', '4+4+4', '3+4', '4+4+4+4'], 1, '3 x 4 artinya 4 dijumlahkan 3 kali (4+4+4) atau sebaliknya, hasilnya 12.', 'Penjumlahan berulang.');
addQ(bab5, '5 x 6 = ...', ['25', '30', '35', '40'], 1, '5 x 6 = 30.', 'Gunakan hafalan perkalian 5.');
addQ(bab5, 'Ada 4 keranjang, tiap keranjang isi 5 apel. Total apel?', ['9', '15', '20', '25'], 2, '4 x 5 = 20.', 'Kali jumlah keranjang dan isinya.');
addQ(bab5, 'Pembagian 12 : 3 = ...', ['3', '4', '5', '6'], 1, '12 dikurangi 3 berulang kali sampai habis (12-3-3-3-3 = 0). Hasilnya 4.', 'Cari perkalian 3 yang hasilnya 12.');
addQ(bab5, '20 kue dibagi rata untuk 4 anak. Tiap anak dapat...', ['4', '5', '6', '10'], 1, '20 : 4 = 5.', '20 dibagi 4.');
addQ(bab5, '7 x 0 = ...', ['7', '0', '70', '1'], 1, 'Bilangan berapapun jika dikali 0 hasilnya 0.', 'Nol memakan segalanya.');
addQ(bab5, '8 x 1 = ...', ['8', '1', '0', '81'], 0, 'Bilangan dikali 1 hasilnya tetap bilangan itu sendiri.', 'Seperti cermin.');
addQ(bab5, '15 - 5 - 5 - 5 = 0. Artinya...', ['15 x 3 = 5', '15 : 5 = 3', '5 : 3 = 15', '15 - 3 = 5'], 1, 'Pengurangan berulang 5 sebanyak 3 kali artinya 15 dibagi 5 = 3.', 'Berapa kali kamu mengurangi?');
addQ(bab5, 'Mana yang hasilnya 24?', ['4 x 5', '6 x 4', '7 x 3', '3 x 9'], 1, '6 x 4 = 24.', 'Coba hitung satu-satu.');
addQ(bab5, '24 : 6 = ...', ['2', '3', '4', '5'], 2, 'Karena 4 x 6 = 24.', '6 kali berapa hasilnya 24?');

// Bab 6: Mengenal Bentuk Bangun Datar
const bab6 = "Bab 6: Mengenal Bentuk Bangun Datar";
addQ(bab6, 'Bangun datar yang memiliki 4 sisi sama panjang adalah...', ['Segitiga', 'Persegi panjang', 'Persegi', 'Lingkaran'], 2, 'Persegi (bujur sangkar) memiliki 4 sisi sama panjang.', 'Bentuknya kotak sempurna.');
addQ(bab6, 'Segitiga memiliki berapa sudut?', ['2', '3', '4', '0'], 1, 'Sesuai namanya, segitiga memiliki 3 sudut.', 'Hitung dari namanya (segi-tiga).');
addQ(bab6, 'Bangun yang tidak memiliki titik sudut sama sekali adalah...', ['Lingkaran', 'Persegi', 'Segitiga', 'Layang-layang'], 0, 'Lingkaran hanya dibentuk oleh garis melengkung penuh.', 'Bentuknya bulat.');
addQ(bab6, 'Buku tulis biasanya berbentuk...', ['Lingkaran', 'Segitiga', 'Persegi panjang', 'Bintang'], 2, 'Persegi panjang memiliki sisi berhadapan sama panjang.', 'Sisi panjangnya beda dengan lebarnya.');
addQ(bab6, 'Bangun datar segi empat memiliki berapa titik sudut?', ['3', '4', '5', '6'], 1, 'Segi empat memiliki 4 sisi dan 4 titik sudut.', 'Segi-empat.');
addQ(bab6, 'Dua segitiga disatukan pada sisi yang sama bisa membentuk...', ['Lingkaran', 'Segi lima', 'Segi empat', 'Elips'], 2, 'Menggabungkan 2 segitiga dapat membentuk persegi atau layang-layang (segi empat).', 'Coba gambar dan satukan.');
addQ(bab6, 'Uang logam berbentuk...', ['Bulat', 'Lingkaran', 'Bola', 'Tabung'], 1, 'Uang logam adalah bangun datar lingkaran.', 'Bulat itu bangun ruang (bola), kalau datar lingkaran.');
addQ(bab6, 'Sisi pada persegi jumlahnya...', ['2', '3', '4', '5'], 2, 'Persegi memiliki 4 sisi yang mengelilinginya.', 'Kotak punya 4 pinggiran.');
addQ(bab6, 'Permukaan meja biasanya berbentuk bangun...', ['Ruang', 'Datar', 'Lengkung', 'Cair'], 1, 'Permukaan artinya bagian atasnya saja, yaitu bangun datar.', 'Bukan tebalnya.');
addQ(bab6, 'Roda sepeda adalah contoh penerapan bangun...', ['Persegi', 'Segitiga', 'Lingkaran', 'Tabung'], 2, 'Roda bisa berputar karena bentuknya lingkaran.', 'Bentuk yang bisa menggelinding mulus.');

// Bab 7: Pecahan Sederhana
const bab7 = "Bab 7: Pecahan Sederhana";
addQ(bab7, 'Satu buah apel dipotong menjadi 2 sama besar. Tiap bagian disebut...', ['Setengah (1/2)', 'Sepertiga (1/3)', 'Seperempat (1/4)', 'Satu'], 0, 'Dibagi 2 sama besar = 1/2.', 'Satu dibagi dua.');
addQ(bab7, 'Pecahan seperempat ditulis dengan lambang...', ['1/2', '1/3', '1/4', '4/1'], 2, 'Seperempat artinya 1 benda dibagi 4, ditulis 1/4.', 'Bawahnya angka empat.');
addQ(bab7, 'Sebuah pizza dibagi 3 sama besar. Bagian yang kamu dapat bernilai...', ['1/2', '1/3', '1/4', '3/1'], 1, 'Dibagi 3 = sepertiga = 1/3.', 'Bawahnya angka tiga.');
addQ(bab7, 'Dari gambar kotak yang dibagi 4, jika 1 kotak diarsir bernilai...', ['1/4', '2/4', '3/4', '4/4'], 0, 'Satu dari 4 bagian = 1/4.', 'Hitung yang diarsir per totalnya.');
addQ(bab7, 'Mana yang potongannya paling besar?', ['1/2', '1/3', '1/4', '1/5'], 0, 'Semakin kecil angka pembaginya, semakin besar ukurannya.', 'Dibagi ke lebih sedikit orang = dapat lebih banyak.');
addQ(bab7, 'Satu dari dua bagian disebut...', ['Sepertiga', 'Setengah', 'Seperempat', 'Sedikit'], 1, 'Satu dari dua = 1/2 = Setengah.', 'Sering disebut paruh.');
addQ(bab7, 'Ibu memotong kue jadi 4 potong sama besar. Budi makan 1 potong. Budi makan...', ['Setengah', 'Seperempat', 'Seluruhnya', 'Sepertiga'], 1, 'Makan 1 dari 4 = 1/4 (Seperempat).', 'Satu dari empat.');
addQ(bab7, 'Angka 1 pada pecahan 1/2 disebut...', ['Penyebut', 'Pembilang', 'Pembagi', 'Penjumlah'], 1, 'Angka atas = pembilang, angka bawah = penyebut.', 'Yang di atas yang dibilang.');
addQ(bab7, 'Angka 3 pada pecahan 1/3 disebut...', ['Penyebut', 'Pembilang', 'Pembagi', 'Penjumlah'], 0, 'Angka bawah = penyebut.', 'Yang di bawah nyebut.');
addQ(bab7, 'Jika kamu menyatukan dua potong setengah (1/2 + 1/2), menjadi...', ['Seperempat', 'Satu utuh', 'Sepertiga', 'Nol'], 1, 'Setengah ditambah setengah kembali jadi satu benda utuh.', 'Dua belahan disatukan.');

// Bab 8: Penyajian Data Sederhana
const bab8 = "Bab 8: Penyajian Data Sederhana";
addQ(bab8, 'Cara mencatat data dengan mudah menggunakan...', ['Tabel', 'Buku harian', 'Timbangan', 'Penggaris'], 0, 'Tabel menggunakan baris dan kolom agar data mudah dibaca.', 'Bentuknya kotak-kotak bergaris.');
addQ(bab8, 'Diagram yang menggunakan gambar untuk mewakili data disebut...', ['Piktogram', 'Diagram batang', 'Tabel', 'Grafik'], 0, 'Piktogram (picture = gambar).', 'Ada kata "gambar" (picture).');
addQ(bab8, 'Dalam piktogram, 1 gambar bintang mewakili 2 anak. Jika ada 3 bintang, artinya...', ['3 anak', '4 anak', '5 anak', '6 anak'], 3, '3 x 2 = 6 anak.', 'Kalikan jumlah gambar dengan perwakilannya.');
addQ(bab8, 'Di tabel kelas, suka Apel: 5, Mangga: 3. Buah apa yang paling disukai?', ['Apel', 'Mangga', 'Pisang', 'Sama saja'], 0, 'Angka 5 lebih besar dari 3, jadi apel paling disukai.', 'Cari angka terbesar.');
addQ(bab8, 'Di tabel: Merah(4), Biru(2), Hijau(4). Warna apa yang paling tidak disukai?', ['Merah', 'Biru', 'Hijau', 'Kuning'], 1, 'Biru memiliki jumlah terkecil (2).', 'Cari angka terkecil.');
addQ(bab8, 'Total anak yang suka Merah(4) dan Hijau(4) adalah...', ['4', '6', '8', '10'], 2, '4 + 4 = 8 anak.', 'Tambahkan keduanya.');
addQ(bab8, 'Gunanya membuat diagram adalah agar data lebih...', ['Rumit', 'Sulit', 'Mudah dibaca', 'Banyak'], 2, 'Visualisasi membuat orang lebih cepat paham.', 'Biar gak pusing.');
addQ(bab8, 'Ada 10 sapi, 5 ayam, 3 kambing. Hewan apa yang paling sedikit?', ['Sapi', 'Ayam', 'Kambing', 'Kuda'], 2, 'Kambing hanya 3.', 'Lihat angkanya.');
addQ(bab8, 'Untuk menghitung jumlah buku masuk, panitia memberi tanda garis 4 tegak dan 1 miring (tally). Itu bernilai...', ['4', '5', '6', '10'], 1, 'Tanda tally yang diikat miring berjumlah 5 (biasa disebut turus).', 'Biasa disebut turus, satu ikat penuh.');
addQ(bab8, 'Data warna kesukaan, data hewan peliharaan, biasanya disajikan dalam bentuk...', ['Tabel/Diagram', 'Puisi', 'Cerita pendek', 'Pantun'], 0, 'Tabel sangat cocok untuk meringkas data seperti itu.', 'Bukan pelajaran bahasa.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 questions for Kelas 2 Matematika!');
