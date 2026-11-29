const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 6 just in case
db.questionBank = (db.questionBank || []).filter(q => q.classLevel !== 6);
const questions = db.questionBank;

let idCounter = 4000;

function addQ(topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `matematika_sd6_${idCounter++}`,
    subject: 'MATEMATIKA',
    gradeLevel: 'SD',
    classLevel: 6,
    topic,
    questionText: qText,
    options,
    correctAnswerIndex: answerIdx,
    explanation: exp,
    hint
  });
}

// Bab 1: Pecahan dan Desimal
const bab1 = "Bab 1: Pecahan dan Desimal";
addQ(bab1, '1/2 x 1/4 = ...', ['1/6', '2/8', '1/8', '2/6'], 2, 'Pembilang x pembilang (1x1) per penyebut x penyebut (2x4).', 'Perkalian lurus.');
addQ(bab1, '2/3 : 1/4 = ...', ['2/12', '8/3', '3/8', '1/12'], 1, 'Pembagian pecahan = dikali dengan kebalikannya. 2/3 x 4/1 = 8/3.', 'Balik pecahan kedua lalu kalikan.');
addQ(bab1, 'Urutkan dari terkecil: 0,3 ; 1/2 ; 20%', ['20% ; 0,3 ; 1/2', '0,3 ; 20% ; 1/2', '1/2 ; 0,3 ; 20%', '20% ; 1/2 ; 0,3'], 0, 'Jadikan desimal semua: 0,3 ; 0,5 ; 0,2. Urutan: 0,2 ; 0,3 ; 0,5.', 'Ubah ke desimal.');
addQ(bab1, '0,4 x 0,5 = ...', ['0,9', '2', '0,2', '0,02'], 2, '4x5=20. Dua angka belakang koma -> 0,20 = 0,2.', 'Hitung seperti biasa, letakkan koma.');
addQ(bab1, 'Pecahan campuran dari 11/4 adalah...', ['2 3/4', '3 1/4', '2 1/4', '1 7/4'], 0, '11 dibagi 4 sama dengan 2 sisa 3.', 'Berapa kali 4 yang mendekati 11?');
addQ(bab1, '3,5 : 0,5 = ...', ['7', '0,7', '70', '3'], 0, 'Sama dengan 35 dibagi 5.', 'Geser koma keduanya 1 kali ke kanan.');
addQ(bab1, '3/5 dari 100 adalah...', ['30', '60', '50', '80'], 1, '100 dibagi 5 sama dengan 20, dikali 3 sama dengan 60.', 'Bagi penyebut lalu kali pembilang.');
addQ(bab1, '25% setara dengan pecahan biasa...', ['1/4', '1/5', '1/2', '3/4'], 0, '25/100 disederhanakan dibagi 25 menjadi 1/4.', 'Bagi dengan 25.');
addQ(bab1, '1 1/2 + 2 1/4 = ...', ['3 1/6', '3 3/4', '4 1/4', '2 3/4'], 1, '1.5 + 2.25 = 3.75 (atau 3 3/4).', 'Jadikan pecahan biasa atau jumlahkan bulatnya dulu.');
addQ(bab1, '0,75 - 0,5 = ...', ['0,25', '0,7', '0,2', '1,25'], 0, 'Sama dengan 0,75 - 0,50 = 0,25.', 'Luruskan letak koma.');

// Bab 2: Rasio dan Perbandingan
const bab2 = "Bab 2: Rasio dan Perbandingan";
addQ(bab2, 'Perbandingan umur Andi 10 tahun dan Budi 15 tahun adalah...', ['1:2', '2:3', '10:1', '3:2'], 1, '10 banding 15 disederhanakan dibagi 5 menjadi 2:3.', 'Bagi dengan angka yang sama.');
addQ(bab2, 'Jika 2 buku harganya Rp10.000, maka 5 buku harganya...', ['Rp20.000', 'Rp25.000', 'Rp50.000', 'Rp15.000'], 1, '1 buku = Rp5.000. 5 buku = 5 x 5.000 = Rp25.000.', 'Cari harga 1 barang dulu.');
addQ(bab2, 'Jarak peta 5 cm, jarak sebenarnya 5 km. Skalanya?', ['1:100.000', '1:1.000', '1:5.000', '1:10.000'], 0, '5 km = 500.000 cm. Skala = 5 : 500.000 = 1 : 100.000.', 'Samakan satuannya ke cm.');
addQ(bab2, 'Perbandingan ayam dan bebek 3:4. Jika jumlah ayam 15, jumlah bebek?', ['20', '16', '12', '25'], 0, '15/3 x 4 = 20 bebek.', 'Gunakan nilai perbandingan.');
addQ(bab2, 'Skala 1:2.000, jarak peta 4 cm. Jarak sebenarnya?', ['8 km', '80 m', '8 m', '800 m'], 1, '4 x 2000 = 8000 cm = 80 meter.', 'Ubah cm ke meter.');
addQ(bab2, 'Pecahan 3/4 jika ditulis dalam rasio adalah...', ['3:4', '4:3', '1:3', '3:1'], 0, 'Pecahan merupakan bentuk lain dari rasio.', 'Pembilang dan penyebut.');
addQ(bab2, 'Rasio siswa laki-laki(12) dan perempuan(16). Bentuk sederhananya?', ['2:3', '3:4', '1:2', '4:3'], 1, '12:16, bagi 4 menjadi 3:4.', 'Bagi dengan FPB-nya.');
addQ(bab2, 'Jika 5 liter bensin untuk 50 km, butuh berapa bensin untuk 100 km?', ['10 liter', '15 liter', '5 liter', '20 liter'], 0, '1 liter = 10 km. 100/10 = 10 liter.', 'Hitung km per liter.');
addQ(bab2, 'Kue dibuat dengan rasio tepung:gula = 2:1. Jika tepung 400g, gulanya?', ['100g', '200g', '400g', '800g'], 1, 'Setengah dari tepung (2 banding 1).', 'Lihat perbandingannya.');
addQ(bab2, 'Panjang miniatur mobil 5 cm skala 1:100. Panjang asli?', ['500 cm (5 m)', '50 cm', '10 m', '1 m'], 0, '5 x 100 = 500 cm = 5 meter.', 'Kalikan dengan skalanya.');

// Bab 3: Kubus dan Balok
const bab3 = "Bab 3: Kubus dan Balok";
addQ(bab3, 'Balok memiliki rusuk sebanyak...', ['8', '6', '12', '10'], 2, 'Kubus dan balok memiliki 12 rusuk.', 'Ada garis tepi berapa?');
addQ(bab3, 'Titik sudut kubus berjumlah...', ['6', '8', '12', '4'], 1, 'Pojok-pojok pada kubus ada 8 (4 atas, 4 bawah).', 'Pojokan kamar.');
addQ(bab3, 'Volume kubus dengan rusuk 10 cm...', ['100', '1.000', '10.000', '30'], 1, '10 x 10 x 10 = 1.000 cm3.', 'Sisi pangkat tiga.');
addQ(bab3, 'Balok dengan p=5, l=4, t=2. Volumenya...', ['40', '20', '11', '10'], 0, '5 x 4 x 2 = 40 cm3.', 'Panjang x lebar x tinggi.');
addQ(bab3, 'Balok memiliki sisi/bidang sebanyak...', ['4', '6', '8', '12'], 1, 'Depan, belakang, atas, bawah, kiri, kanan (Total 6).', 'Mirip dadu.');
addQ(bab3, 'Berapa luas alas dari balok p=10, l=5, t=8?', ['80', '50', '40', '15'], 1, 'Alas balok adalah p x l = 10 x 5 = 50.', 'Hanya bagian bawah.');
addQ(bab3, 'Volume kardus 64 cm3. Kardus bentuk kubus. Panjang rusuknya?', ['4 cm', '8 cm', '6 cm', '2 cm'], 0, 'Akar pangkat 3 dari 64 adalah 4.', 'Angka apa yg dipangkat 3 hasil 64?');
addQ(bab3, 'Kubus satuan adalah kubus dengan rusuk...', ['1 meter', '1 cm / satuan', '10 cm', '1 kg'], 1, 'Kubus dengan ukuran satu satuan ukur (1x1x1).', 'Disebut satuan.');
addQ(bab3, 'Sebuah bak (balok) air p=2m, l=1m, t=1m. Volume air penuh?', ['2 meter kubik', '4 meter kubik', '2 liter', '10 liter'], 0, '2 x 1 x 1 = 2 m3.', 'Hitung volumenya biasa.');
addQ(bab3, 'Dua balok (p=5,l=2,t=2) ditumpuk. Volume total?', ['20', '40', '10', '30'], 1, 'Satu balok = 5x2x2 = 20. Dua balok = 40.', 'Hitung satu balok lalu kalikan 2.');

// Bab 4: Operasi Hitung Bilangan Bulat Negatif
const bab4 = "Bab 4: Bilangan Bulat Negatif";
addQ(bab4, '-15 + 20 = ...', ['5', '-5', '-35', '35'], 0, 'Punya utang 15, bayar 20. Sisa uang 5.', 'Hitung seperti 20 - 15.');
addQ(bab4, '10 - (-5) = ...', ['5', '15', '-15', '-5'], 1, 'Minus bertemu minus menjadi plus, 10 + 5 = 15.', 'Kurang negatif = Tambah positif.');
addQ(bab4, '-4 x -3 = ...', ['-12', '12', '-7', '7'], 1, 'Negatif kali negatif hasilnya positif (12).', 'Min kali Min.');
addQ(bab4, '25 : (-5) = ...', ['5', '-5', '20', '-20'], 1, 'Positif dibagi negatif hasilnya negatif.', 'Plus bagi min.');
addQ(bab4, '-8 - 4 = ...', ['-4', '-12', '4', '12'], 1, 'Utang 8, utang lagi 4, total utang 12.', 'Makin ke kiri di garis bilangan.');
addQ(bab4, 'Suhu 5°C di bawah 0 naik 8°C. Suhu sekarang?', ['3°C', '-3°C', '13°C', '-13°C'], 0, '-5 + 8 = 3.', 'Awalnya minus 5.');
addQ(bab4, 'Manakah yang paling kecil?', ['-10', '-2', '0', '-50'], 3, 'Pada negatif, angka lebih besar nilainya lebih kecil.', 'Paling jauh di kiri nol.');
addQ(bab4, 'Bilangan bulat di antara -2 dan 1 adalah...', ['-1 dan 0', '-3 dan -1', '0 dan 2', '-1 dan 2'], 0, 'Hanya -1 dan 0 yang terletak di tengahnya.', 'Lihat garis bilangan.');
addQ(bab4, '-2 x 3 x (-1) = ...', ['-6', '6', '5', '-5'], 1, '-2 x 3 = -6. -6 x -1 = 6.', 'Hitung berurutan.');
addQ(bab4, '-100 + 100 = ...', ['200', '0', '-200', '100'], 1, 'Utang lunas. Hasilnya nol.', 'Bilangan berlawanan jika dijumlahkan 0.');

// Bab 5: Luas dan Volume Bangun Ruang Lanjutan
const bab5 = "Bab 5: Luas dan Volume Bangun Ruang Lanjutan";
addQ(bab5, 'Rumus volume tabung adalah...', ['π x r x r x t', 'p x l x t', '1/3 x π x r² x t', 's x s x s'], 0, 'Luas alas lingkaran (π x r²) dikali tinggi.', 'Alasnya lingkaran.');
addQ(bab5, 'Volume limas segi empat rumusnya diawali dengan...', ['1/3', '1/2', '3/4', 'π'], 0, 'Semua limas/kerucut ada 1/3 di depannya.', 'Ujungnya runcing.');
addQ(bab5, 'Rumus luas permukaan kubus (rusuk=s)...', ['6 x s x s', 's x s x s', '4 x s', 's x s'], 0, 'Kubus punya 6 sisi berbentuk persegi (sxs).', 'Luas selimut luar.');
addQ(bab5, 'Volume tabung berjari 7 cm dan tinggi 10 cm (π=22/7)...', ['1.540', '154', '440', '2.200'], 0, '(22/7) x 7 x 7 x 10 = 154 x 10 = 1540.', 'Hitung pelan-pelan.');
addQ(bab5, 'Volume prisma segitiga jika luas alas 20 dan tinggi 10 adalah...', ['200', '100', '20', '300'], 0, 'Luas alas x Tinggi Prisma = 20 x 10 = 200.', 'Langsung kalikan alas dan tingginya.');
addQ(bab5, 'Bentuk alas dari bangun ruang kerucut adalah...', ['Lingkaran', 'Segitiga', 'Persegi', 'Layang-layang'], 0, 'Topi ulang tahun bawahnya lingkaran.', 'Seperti es krim cone.');
addQ(bab5, 'Mana bangun ruang yang HANYA punya 1 sisi melengkung?', ['Bola', 'Kerucut', 'Tabung', 'Balok'], 0, 'Bola hanya memiliki satu sisi berupa lengkungan tertutup.', 'Tanpa sudut.');
addQ(bab5, 'Luas permukaan balok p=5, l=2, t=1', ['34', '10', '17', '20'], 0, '2(pl+pt+lt) = 2(10+5+2) = 2(17) = 34.', 'Jumlahkan semua luas sisi.');
addQ(bab5, 'Berapa jumlah titik sudut pada bola?', ['0', '1', '2', 'Banyak'], 0, 'Bola tidak memiliki titik sudut sama sekali.', 'Mulus.');
addQ(bab5, 'Volume kerucut (L.alas=30, t=10)...', ['100', '300', '150', '200'], 0, '1/3 x L.alas x tinggi = 1/3 x 30 x 10 = 100.', 'Jangan lupa kali sepertiga.');

// Bab 6: Debit Air dan Pengukuran
const bab6 = "Bab 6: Debit Air dan Pengukuran";
addQ(bab6, 'Debit air 5 liter/detik. Waktu 10 detik. Volume?', ['50 liter', '2 liter', '5 liter', '15 liter'], 0, 'Volume = Debit x Waktu = 5 x 10 = 50.', 'Kalikan.');
addQ(bab6, 'Volume 100 liter mengalir dalam 20 detik. Debitnya?', ['5 liter/detik', '2000 liter/detik', '10 liter/detik', '2 liter/detik'], 0, 'Debit = Volume / Waktu = 100 / 20 = 5.', 'Bagi Volume dengan waktu.');
addQ(bab6, '1 liter sama dengan...', ['1 dm³', '1 cm³', '1 m³', '1 ml'], 0, 'Satuan desimeter kubik sama dengan liter.', 'Hafalkan persamaan ini.');
addQ(bab6, '1 jam sama dengan berapa detik?', ['3600', '60', '120', '24'], 0, '60 menit x 60 detik = 3600 detik.', 'Paling sering digunakan.');
addQ(bab6, 'Debit 120 liter/menit sama dengan ... liter/detik.', ['2', '12', '7200', '60'], 0, '120 liter per 60 detik. 120/60 = 2 liter/detik.', 'Ubah menit jadi 60 detik.');
addQ(bab6, 'Bak mandi 200 liter diisi dengan debit 10 liter/menit. Waktu?', ['20 menit', '2000 menit', '2 menit', '10 menit'], 0, 'Waktu = Volume / Debit = 200 / 10 = 20.', 'Bagi.');
addQ(bab6, 'Selang mengalirkan 1 m³ air. Sama dengan ... liter.', ['1000', '10', '100', '1'], 0, '1 meter kubik turun 1 anak tangga (x1000) ke dm³(liter).', 'm3 ke dm3 turun satu tangga.');
addQ(bab6, 'Satuan debit biasanya dinyatakan dalam...', ['Volume/Waktu', 'Volume/Luas', 'Panjang/Waktu', 'Massa/Volume'], 0, 'Contoh: liter per detik.', 'Air per waktu.');
addQ(bab6, 'Debit 30 ml/detik, mengalir 1 menit. Total volume?', ['1800 ml', '30 ml', '300 ml', '180 ml'], 0, '1 menit = 60 detik. 30 x 60 = 1800 ml.', 'Ubah menit ke detik.');
addQ(bab6, 'Bila waktu semakin cepat, untuk volume yang sama, berarti debitnya?', ['Semakin besar', 'Semakin kecil', 'Tetap', 'Tidak tahu'], 0, 'Waktu cepat berarti aliran sangat deras (debit besar).', 'Kran dibuka full.');

// Bab 7: Statistika (Pemusatan Data)
const bab7 = "Bab 7: Statistika (Pemusatan Data)";
addQ(bab7, 'Modus dari 2, 4, 4, 4, 5, 6 adalah...', ['4', '5', '6', '2'], 0, 'Angka 4 paling sering muncul (3 kali).', 'Modus = Paling banyak muncul.');
addQ(bab7, 'Median dari data (terurut) 10, 15, 20, 25, 30 adalah...', ['20', '15', '25', '30'], 0, 'Nilai yang ada di tengah-tengah 5 angka adalah urutan ke-3 (20).', 'Cari posisi tengah.');
addQ(bab7, 'Mean (rata-rata) dari 6, 7, 8 adalah...', ['7', '6', '8', '21'], 0, '(6+7+8)/3 = 21/3 = 7.', 'Total bagi jumlah.');
addQ(bab7, 'Data nilai siswa: 80, 90, 80, 70, 100. Berapa Modusnya?', ['80', '90', '70', '100'], 0, 'Nilai 80 muncul 2 kali, lainnya 1 kali.', 'Hitung kemunculan.');
addQ(bab7, 'Data genap: 4, 6, 8, 10. Mediannya adalah...', ['7', '6', '8', '6 dan 8'], 0, 'Ambil dua di tengah (6 dan 8), lalu bagi dua (14/2 = 7).', 'Rata-rata 2 angka di tengah.');
addQ(bab7, 'Rata-rata 4 anak adalah 10 thn. Umur total 4 anak?', ['40 thn', '10 thn', '14 thn', '4 thn'], 0, 'Total = Rata-rata x Banyak Anak = 10 x 4 = 40.', 'Kalikan rata-rata.');
addQ(bab7, 'Siswa terbanyak lahir di bulan Mei. Mei disebut...', ['Modus', 'Median', 'Mean', 'Bulan genap'], 0, 'Nilai kategori paling banyak adalah modus.', 'Sering muncul.');
addQ(bab7, 'Tinggi (cm): 140, 145, 145, 150. Rata-ratanya?', ['145', '140', '150', '147.5'], 0, '(140+145+145+150)/4 = 580/4 = 145.', 'Jumlahkan semua.');
addQ(bab7, 'Menyajikan data paling mudah untuk melihat tren harian dengan...', ['Diagram garis', 'Diagram lingkaran', 'Tabel', 'Modus'], 0, 'Garis sangat cocok untuk memantau perubahan antar hari.', 'Naik turun grafik.');
addQ(bab7, 'Data berat bayi: 3kg, 3kg, 4kg, 2kg, 3kg. Modusnya?', ['3', '2', '4', '5'], 0, 'Angka 3 paling sering muncul.', 'Mana yg terbanyak?');

// Bab 8: Koordinat Kartesius & Penguatan
const bab8 = "Bab 8: Koordinat Kartesius & Penguatan";
addQ(bab8, 'Sumbu mendatar pada koordinat kartesius disebut...', ['Sumbu-X', 'Sumbu-Y', 'Sumbu diagonal', 'Ordinat'], 0, 'Sumbu-X (Absis) adalah yang mendatar (horizontal).', 'Horizontal.');
addQ(bab8, 'Titik asal (Pusat Koordinat) dilambangkan dengan...', ['(0, 0)', '(1, 1)', '(X, Y)', '(0, Y)'], 0, 'Pertemuan sumbu-X dan sumbu-Y di titik 0.', 'Titik potong.');
addQ(bab8, 'Titik A(3, 4). Angka 3 menunjukan nilai pada sumbu...', ['X', 'Y', 'Z', 'Nol'], 0, 'Penulisan koordinat adalah (X, Y).', 'Selalu X duluan.');
addQ(bab8, 'Sumbu-Y pada koordinat kartesius bentuknya...', ['Tegak lurus (Vertikal)', 'Mendatar (Horizontal)', 'Melengkung', 'Miring'], 0, 'Sumbu-Y adalah sumbu tegak.', 'Berdiri.');
addQ(bab8, 'Titik (-2, 5) berada di sebelah ... sumbu-Y.', ['Kiri', 'Kanan', 'Atas', 'Bawah'], 0, 'X negatif posisinya di kiri dari pusat 0.', 'Min X = Kiri.');
addQ(bab8, 'Berapa luas alas kubus jika volumenya 1000 cm3?', ['100', '10', '1000', '50'], 0, 'Sisi kubusnya 10. Luas alas persegi = 10x10 = 100.', 'Cari rusuk, lalu luas alas.');
addQ(bab8, 'Sifat 0 dikali berapapun hasilnya...', ['0', '1', 'Angka itu sendiri', 'Tak hingga'], 0, 'Sifat perkalian nol selalu menghasilkan 0.', 'Habis.');
addQ(bab8, 'Jika titik P(4,-3), P berada di sebelah ... sumbu X.', ['Bawah', 'Atas', 'Kiri', 'Kanan'], 0, 'Y bernilai negatif (-3), berarti posisinya di bawah sumbu-X.', 'Y-min ada di bawah.');
addQ(bab8, 'Perkalian pecahan 1/2 x 2/5 = ...', ['2/10 (1/5)', '3/7', '2/5', '1/2'], 0, 'Atas kali atas, bawah kali bawah = 2/10. Disederhanakan jadi 1/5.', 'Latihan dasar.');
addQ(bab8, 'Urutan pengerjaan operasi hitung campuran yang benar adalah...', ['Kurung, Kali/Bagi, Tambah/Kurang', 'Tambah/Kurang, Kali/Bagi, Kurung', 'Dari kanan ke kiri saja', 'Sembarang'], 0, 'Operasi dalam kurung paling kuat (pertama dikerjakan).', 'KUKATAKU (Kurung, Kali/Bagi, Tambah/Kurang).');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 questions for Kelas 6 Matematika!');
