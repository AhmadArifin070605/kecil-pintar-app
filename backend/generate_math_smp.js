const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old SMP MATEMATIKA just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'MATEMATIKA' && q.gradeLevel === 'SMP'));
const questions = db.questionBank;

let idCounter = 18000;

function addQ(cLevel, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `math_smp${cLevel}_${idCounter++}`,
    subject: 'MATEMATIKA',
    gradeLevel: 'SMP',
    classLevel: cLevel,
    topic,
    questionText: qText,
    options,
    correctAnswerIndex: answerIdx,
    explanation: exp,
    hint
  });
}

// =================== KELAS 7 ===================
const k7c1 = "Bab 1: Bilangan Bulat";
addQ(7, k7c1, 'Hasil dari -15 + 8 adalah...', ['-23', '-7', '7', '23'], 1, '-15 + 8 = -7. Ibarat utang 15 dibayar 8, masih utang 7.', 'Punya utang 15 dibayar 8.');
addQ(7, k7c1, 'Hasil dari 12 - (-5) adalah...', ['7', '-7', '17', '-17'], 2, 'Pengurangan dengan bilangan negatif sama dengan penjumlahan. 12 + 5 = 17.', 'Minus bertemu minus jadi plus.');
addQ(7, k7c1, 'Hasil dari (-6) x (-4) adalah...', ['-24', '-10', '10', '24'], 3, 'Negatif dikali negatif hasilnya positif. 6 x 4 = 24.', 'Negatif x Negatif = Positif.');
addQ(7, k7c1, 'Suhu di kota A pada siang hari adalah 5°C. Pada malam hari suhu turun 8°C. Suhu kota A pada malam hari adalah...', ['3°C', '-3°C', '13°C', '-13°C'], 1, '5 - 8 = -3. Suhu menjadi minus 3 derajat.', '5 dikurangi 8.');
addQ(7, k7c1, 'Hasil dari 30 : (-5) adalah...', ['6', '-6', '25', '-35'], 1, 'Positif dibagi negatif hasilnya negatif. 30 : 5 = 6, jadi -6.', 'Positif : Negatif = Negatif.');
addQ(7, k7c1, 'Pernyataan berikut yang BENGAR mengenai perbandingan bilangan bulat adalah...', ['-8 > -3', '-5 < -10', '-2 > -7', '0 < -4'], 2, 'Pada garis bilangan, -2 letaknya di kanan -7. Semakin ke kanan nilainya makin besar.', 'Makin ke kanan makin besar nilainya.');
addQ(7, k7c1, 'Dalam suatu lomba, jawaban benar diberi skor 4, salah diberi skor -1, dan tidak dijawab skor 0. Budi menjawab benar 15 soal dan salah 5 soal. Skor Budi adalah...', ['60', '55', '50', '65'], 1, 'Benar: 15 x 4 = 60. Salah: 5 x (-1) = -5. Total = 60 - 5 = 55.', 'Hitung benar lalu kurangi salah.');
addQ(7, k7c1, 'Hitunglah -10 + ( -4 x 3 )...', ['-42', '22', '-22', '-2'], 2, 'Kerjakan perkalian dulu: -4 x 3 = -12. Lalu -10 + (-12) = -22.', 'Dahulukan perkalian.');
addQ(7, k7c1, 'Seekor burung terbang 15 meter di atas permukaan laut. Seekor ikan berenang 5 meter di bawah permukaan laut. Jarak burung dan ikan adalah...', ['10 meter', '20 meter', '5 meter', '-10 meter'], 1, 'Jarak = Ketinggian burung - Ketinggian ikan = 15 - (-5) = 20 meter.', 'Jarak total 15 ditambah 5.');
addQ(7, k7c1, 'Hasil dari (-2)^3 adalah...', ['-6', '8', '-8', '6'], 2, '(-2) x (-2) x (-2) = -8.', 'Negatif dipangkatkan ganjil hasilnya negatif.');

const k7c2 = "Bab 2: Aljabar";
addQ(7, k7c2, 'Dalam bentuk aljabar 3x + 5y - 7, yang merupakan variabel adalah...', ['3 dan 5', 'x dan y', '-7', '3, 5, dan -7'], 1, 'Variabel adalah huruf/simbol yang mewakili suatu bilangan (x dan y).', 'Huruf abjadnya.');
addQ(7, k7c2, 'Koefisien dari variabel y pada bentuk 4x - 2y + 9 adalah...', ['4', '2', '-2', '9'], 2, 'Koefisien adalah angka yang menempel di depan variabel beserta tandanya.', 'Angka di depan y.');
addQ(7, k7c2, 'Suku-suku sejenis dari bentuk aljabar 3a + 2b - 5a + 4b adalah...', ['3a dan 2b', '3a dan -5a', '2b dan -5a', 'Semua sejenis'], 1, 'Suku sejenis memiliki variabel yang sama persis (3a dan -5a).', 'Punya huruf yang sama.');
addQ(7, k7c2, 'Hasil penjumlahan dari (2x + 3) + (4x - 5) adalah...', ['6x + 8', '6x - 2', '8x - 2', '6x - 8'], 1, '(2x + 4x) + (3 - 5) = 6x - 2.', 'Gabungkan x dengan x, angka dengan angka.');
addQ(7, k7c2, 'Hasil pengurangan (5a - 2b) oleh (3a + 4b) adalah...', ['2a + 2b', '2a - 6b', '8a + 2b', '2a + 6b'], 1, '(5a - 2b) - (3a + 4b) = 5a - 2b - 3a - 4b = 2a - 6b.', 'Jangan lupa kalikan minus ke dalam kurung kedua.');
addQ(7, k7c2, 'Jika x = 3 dan y = 2, maka nilai dari 2x + 3y adalah...', ['12', '13', '10', '5'], 0, '2(3) + 3(2) = 6 + 6 = 12.', 'Masukkan nilai x dan y.');
addQ(7, k7c2, 'Bentuk sederhana dari 3(2a + 4) adalah...', ['6a + 4', '6a + 12', '5a + 12', '6a - 12'], 1, 'Kalikan pelangi: 3x2a = 6a, dan 3x4 = 12.', 'Kalikan 3 ke semua yang ada di kurung.');
addQ(7, k7c2, 'Hasil perkalian (x + 2)(x + 3) adalah...', ['x^2 + 6', 'x^2 + 5x + 6', '2x + 5', 'x^2 + x + 6'], 1, 'Gunakan kali pelangi (FOIL): x^2 + 3x + 2x + 6 = x^2 + 5x + 6.', 'Kali silang (pelangi).');
addQ(7, k7c2, 'Bentuk 5m^2 - 3m + 7 terdiri atas berapa suku?', ['1', '2', '3', '4'], 2, 'Suku dipisahkan oleh tanda + atau -. Ada tiga suku: 5m^2, -3m, dan 7.', 'Hitung kelompoknya.');
addQ(7, k7c2, 'Andi membeli 3 buku dan 2 pensil. Jika harga buku = x dan pensil = y, bentuk aljabarnya adalah...', ['3x + 2y', '2x + 3y', '5xy', '6xy'], 0, 'Buku (x) berjumlah 3 jadi 3x, pensil (y) berjumlah 2 jadi 2y.', '3 dikali x, 2 dikali y.');

const k7c3 = "Bab 3: Persamaan Linear Satu Variabel (PLSV)";
addQ(7, k7c3, 'Manakah yang merupakan Persamaan Linear Satu Variabel?', ['2x + 3 = 7', 'x + y = 5', 'x^2 - 4 = 0', '2x > 6'], 0, 'Punya 1 variabel (x), pangkat 1, dan tanda sama dengan (=).', 'Cari yang hurufnya cuma 1 dan tanda "=".');
addQ(7, k7c3, 'Nilai x yang memenuhi persamaan x + 5 = 12 adalah...', ['5', '7', '17', '-7'], 1, 'x = 12 - 5 = 7.', '12 dikurangi 5.');
addQ(7, k7c3, 'Penyelesaian dari persamaan 3x - 4 = 11 adalah...', ['x = 4', 'x = 5', 'x = 15', 'x = -5'], 1, '3x = 11 + 4 -> 3x = 15 -> x = 5.', 'Pindah -4 jadi +4.');
addQ(7, k7c3, 'Penyelesaian dari persamaan 2x + 5 = x + 9 adalah...', ['x = 4', 'x = 14', 'x = -4', 'x = 2'], 0, 'Kumpulkan x di kiri: 2x - x = 9 - 5 -> x = 4.', 'Pindahkan huruf ke kiri, angka ke kanan.');
addQ(7, k7c3, 'Jika 4(m - 2) = 12, maka nilai m adalah...', ['m = 3', 'm = 5', 'm = 1', 'm = -1'], 1, '4m - 8 = 12 -> 4m = 20 -> m = 5.', 'Kalikan 4 ke dalam kurung dulu.');
addQ(7, k7c3, 'Umur Ayah 3 kali umur Budi. Jika selisih umur mereka 30 tahun, maka umur Budi adalah... (Misal Budi = x)', ['10 tahun', '15 tahun', '20 tahun', '30 tahun'], 1, 'Ayah = 3x. Selisih: 3x - x = 30 -> 2x = 30 -> x = 15.', '3x dikurang x sama dengan 30.');
addQ(7, k7c3, 'Suatu bilangan jika dikalikan 2 kemudian dikurangi 5 hasilnya adalah 15. Model matematikanya adalah...', ['2x - 5 = 15', 'x/2 - 5 = 15', '2(x - 5) = 15', 'x - 5 = 15'], 0, 'Bilangan (x) dikali 2 (2x), dikurangi 5 (-5), sama dengan (= 15).', 'Terjemahkan perlahan kata per kata.');
addQ(7, k7c3, 'Nilai p dari persamaan 5p - 2 = 3p + 10 adalah...', ['p = 4', 'p = 6', 'p = 8', 'p = -6'], 1, '5p - 3p = 10 + 2 -> 2p = 12 -> p = 6.', 'Gabungkan 3p ke kiri, -2 ke kanan.');
addQ(7, k7c3, 'Jika luas persegi panjang dengan panjang (x+3) dan lebar 5 adalah 40. Berapa nilai x?', ['x = 8', 'x = 5', 'x = 3', 'x = 11'], 1, 'Luas = p x l -> (x+3) x 5 = 40 -> 5x + 15 = 40 -> 5x = 25 -> x = 5.', '40 dibagi 5 dulu.');
addQ(7, k7c3, 'Sisi-sisi sebuah segitiga sama sisi adalah (2x - 1) cm. Jika kelilingnya 21 cm, nilai x adalah...', ['4', '5', '3', '6'], 0, 'Keliling = 3 x sisi -> 3(2x - 1) = 21 -> 6x - 3 = 21 -> 6x = 24 -> x = 4.', 'Bagi 21 dengan 3 dulu.');

const k7c4 = "Bab 4: Perbandingan";
addQ(7, k7c4, 'Bentuk paling sederhana dari perbandingan 20 : 25 adalah...', ['2 : 5', '4 : 5', '5 : 4', '10 : 15'], 1, 'Kedua ruas dibagi 5. 20/5 = 4, 25/5 = 5.', 'Bagi dengan 5.');
addQ(7, k7c4, 'Bentuk sederhana dari 1,5 meter : 30 cm adalah...', ['1 : 20', '15 : 3', '5 : 1', '1 : 5'], 2, 'Samakan satuan ke cm. 1,5 m = 150 cm. 150 : 30 = 5 : 1.', 'Jadikan cm semua (1 meter = 100 cm).');
addQ(7, k7c4, 'Harga 3 buah buku adalah Rp15.000. Harga 5 buah buku yang sama adalah...', ['Rp20.000', 'Rp25.000', 'Rp30.000', 'Rp35.000'], 1, 'Ini perbandingan senilai. 1 buku = 5.000. 5 buku = 5 x 5.000 = 25.000.', 'Cari harga 1 buku dulu.');
addQ(7, k7c4, 'Sebuah mobil memerlukan 4 liter bensin untuk menempuh jarak 48 km. Berapa jarak yang ditempuh jika berisi 10 liter bensin?', ['100 km', '110 km', '120 km', '140 km'], 2, '1 liter = 48/4 = 12 km. 10 liter = 10 x 12 = 120 km.', 'Cari jarak untuk 1 liter bensin.');
addQ(7, k7c4, 'Jarak pada peta adalah 5 cm. Jika skala peta 1 : 100.000, maka jarak sebenarnya adalah...', ['500 meter', '5 km', '50 km', '500 km'], 1, 'Jarak sbnarnya = 5 x 100.000 = 500.000 cm = 5 km.', '1 km = 100.000 cm.');
addQ(7, k7c4, 'Suatu pekerjaan dapat diselesaikan oleh 12 orang dalam 20 hari. Jika dikerjakan oleh 15 orang, berapa hari selesainya?', ['16 hari', '18 hari', '25 hari', '30 hari'], 0, 'Perbandingan berbalik nilai! (Orang banyak, hari cepat). 12 x 20 = 15 x H -> 240 = 15H -> H = 16.', 'Makin banyak orang makin cepat (berbalik nilai).');
addQ(7, k7c4, 'Makanan ayam di peternakan cukup untuk 30 ekor ayam selama 15 hari. Jika ayam bertambah 15 ekor, makanan akan habis dalam...', ['10 hari', '15 hari', '20 hari', '22,5 hari'], 0, 'Total ayam jadi 45. (30 x 15) = 45 x H -> 450 = 45H -> H = 10 hari.', 'Ayamnya jadi 45 ekor (berbalik nilai).');
addQ(7, k7c4, 'Perbandingan umur Ali dan Budi adalah 3 : 4. Jika jumlah umur mereka 21 tahun, umur Ali adalah...', ['9 tahun', '12 tahun', '15 tahun', '28 tahun'], 0, 'Ali = 3 / (3+4) x 21 = 3/7 x 21 = 9 tahun.', 'Pecahan (3/Total Perbandingan) x 21.');
addQ(7, k7c4, 'Uang Tina : Uang Toni = 5 : 7. Selisih uang mereka Rp10.000. Jumlah uang mereka berdua adalah...', ['Rp30.000', 'Rp50.000', 'Rp60.000', 'Rp70.000'], 2, 'Selisih rasio = 2 (senilai 10.000). Jumlah rasio = 12. Total = (12/2) x 10.000 = 60.000.', '(Jumlah perbandingan / Selisih perbandingan) x Selisih Uang.');
addQ(7, k7c4, 'Dalam 1 jam, pabrik memproduksi 120 kue. Berapa kue yang diproduksi dalam 45 menit?', ['80 kue', '90 kue', '100 kue', '150 kue'], 1, '1 jam = 60 menit. Kue/menit = 120/60 = 2. Untuk 45 menit = 45 x 2 = 90.', 'Cari kue per 1 menit.');

const k7c5 = "Bab 5: Garis dan Sudut";
addQ(7, k7c5, 'Besar sudut siku-siku dan sudut lurus secara berturut-turut adalah...', ['90° dan 180°', '180° dan 90°', '90° dan 360°', '45° dan 180°'], 0, 'Siku-siku (L) = 90°, Lurus = 180°.', 'Siku = tegak lurus.');
addQ(7, k7c5, 'Sudut yang besarnya antara 90° dan 180° disebut sudut...', ['Lancip', 'Siku-siku', 'Tumpul', 'Refleks'], 2, 'Tumpul karena mekar melebihi tegak lurus.', 'Lebih besar dari siku-siku.');
addQ(7, k7c5, 'Dua sudut dikatakan saling BEROPEYIKU (Komplemen) jika dijumlahkan besarnya...', ['90°', '180°', '270°', '360°'], 0, 'Penyiku (Siku-siku) = 90 derajat.', 'Membentuk sudut siku-siku.');
addQ(7, k7c5, 'Dua sudut dikatakan saling BERPELURUS (Suplemen) jika dijumlahkan besarnya...', ['90°', '180°', '270°', '360°'], 1, 'Pelurus (Lurus) = 180 derajat.', 'Membentuk garis lurus.');
addQ(7, k7c5, 'Jika sudut A dan B saling berpelurus, dan sudut A = 110°, maka besar sudut B adalah...', ['90°', '80°', '70°', '60°'], 2, 'Berpelurus = 180°. 180 - 110 = 70°.', '180 dikurangi 110.');
addQ(7, k7c5, 'Sudut A dan sudut B saling berpenyiku. Jika sudut A = 35°, besar sudut B adalah...', ['55°', '65°', '145°', '155°'], 0, 'Berpenyiku = 90°. 90 - 35 = 55°.', '90 dikurangi 35.');
addQ(7, k7c5, 'Jika dua garis sejajar dipotong oleh sebuah garis melintang, maka pasangan SUDUT SEHADAP (menghadap arah yang sama) memiliki sifat...', ['Sama besar', 'Berjumlah 180°', 'Berjumlah 90°', 'Saling memotong'], 0, 'Sudut sehadap, berseberangan dalam, berseberangan luar besarnya SAMA.', 'Kembar ukurannya.');
addQ(7, k7c5, 'Sudut-sudut yang saling BERTOLAK BELAKANG besarnya adalah...', ['Berjumlah 180°', 'Berbeda', 'Sama besar', 'Berjumlah 90°'], 2, 'Misal huruf X, sudut atas dan sudut bawah besarnya sama persis.', 'Ukurannya sama persis.');
addQ(7, k7c5, 'Pukul 03.00, jarum panjang dan jarum pendek jam membentuk sudut terkecil sebesar...', ['30°', '60°', '90°', '180°'], 2, 'Tiap 1 angka di jam = 30° (360/12). 3 angka = 3 x 30 = 90°.', 'Bentuk huruf L.');
addQ(7, k7c5, 'Besar sudut putaran penuh adalah...', ['90°', '180°', '270°', '360°'], 3, 'Satu lingkaran penuh.', 'Satu putaran penuh.');

const k7c6 = "Bab 6: Bangun Datar";
addQ(7, k7c6, 'Rumus Luas Jajar Genjang adalah...', ['1/2 x alas x tinggi', 'alas x tinggi', 'panjang x lebar', '1/2 x d1 x d2'], 1, 'Jajar genjang tidak dibagi 2. Luas = a x t.', 'Mirip persegi panjang tapi miring.');
addQ(7, k7c6, 'Rumus Luas Belah Ketupat dan Layang-layang adalah sama, yaitu...', ['a x t', 's x s', '1/2 x panjang x lebar', '1/2 x d1 x d2'], 3, 'Menggunakan panjang diagonal-diagonalnya (d1 dan d2).', 'Setengah kali diagonal 1 kali diagonal 2.');
addQ(7, k7c6, 'Rumus Luas Trapesium adalah...', ['1/2 x (jumlah sisi sejajar) x tinggi', 'alas x tinggi', '1/2 x alas x tinggi', 'panjang x lebar x tinggi'], 0, 'Luas = 1/2 x (a+b) x t.', 'Sisi sejajar dijumlah lalu dikali tinggi dibagi 2.');
addQ(7, k7c6, 'Sebuah segitiga memiliki alas 12 cm dan tinggi 8 cm. Luas segitiga tersebut adalah...', ['96 cm2', '48 cm2', '24 cm2', '40 cm2'], 1, 'Luas = 1/2 x 12 x 8 = 48 cm2.', 'Dikali lalu dibagi dua.');
addQ(7, k7c6, 'Keliling sebuah persegi adalah 36 cm. Luas persegi tersebut adalah...', ['36 cm2', '18 cm2', '81 cm2', '72 cm2'], 2, 'Keliling = 4s = 36 -> s = 9 cm. Luas = s x s = 9 x 9 = 81 cm2.', 'Cari sisinya dulu dengan membagi 4.');
addQ(7, k7c6, 'Sebuah layang-layang memiliki diagonal 1 = 10 cm dan diagonal 2 = 16 cm. Luas layang-layang adalah...', ['80 cm2', '160 cm2', '26 cm2', '320 cm2'], 0, 'Luas = 1/2 x 10 x 16 = 80 cm2.', 'Dikali lalu dibagi 2.');
addQ(7, k7c6, 'Bangun datar segi empat yang keempat sisinya SAMA PANJANG, namun sudut-sudutnya TIDAK siku-siku adalah...', ['Persegi panjang', 'Belah ketupat', 'Jajar genjang', 'Trapesium'], 1, 'Belah ketupat adalah persegi yang ditekan miring (sisi sama, sudut bukan 90).', 'Bentuk ketupat lebaran.');
addQ(7, k7c6, 'Luas jajar genjang dengan alas 15 cm dan tinggi 6 cm adalah...', ['90 cm2', '45 cm2', '21 cm2', '60 cm2'], 0, 'Luas = a x t = 15 x 6 = 90 cm2.', 'Langsung dikalikan.');
addQ(7, k7c6, 'Sebuah trapesium siku-siku memiliki sisi sejajar 10 cm dan 14 cm, serta tingginya 5 cm. Luas trapesium adalah...', ['240 cm2', '120 cm2', '60 cm2', '70 cm2'], 2, 'Luas = 1/2 x (10+14) x 5 = 1/2 x 24 x 5 = 60 cm2.', 'Jumlahkan dulu yang sejajar.');
addQ(7, k7c6, 'Berapakah keliling bangun segitiga siku-siku dengan sisi-sisi penyikunya 3 cm dan 4 cm (sisi miring 5 cm)?', ['6 cm', '7 cm', '12 cm', '15 cm'], 2, 'Keliling = Jumlah semua sisi luar = 3 + 4 + 5 = 12 cm.', 'Tambahkan semua sisinya.');

const k7c7 = "Bab 7: Statistika (Analisis Data)";
addQ(7, k7c7, 'Ukuran pemusatan data yang berarti "Nilai Rata-rata" disebut...', ['Modus', 'Median', 'Mean', 'Kuartil'], 2, 'Mean = Rata-rata (Jumlah data dibagi banyak data).', 'M-e-a-n.');
addQ(7, k7c7, 'Ukuran pemusatan data yang berarti "Nilai Tengah" (setelah data diurutkan) disebut...', ['Modus', 'Median', 'Mean', 'Jangkauan'], 1, 'Median = Tengah-tengah.', 'M-e-d-i-a-n.');
addQ(7, k7c7, 'Ukuran pemusatan data yang berarti "Data yang Paling Sering Muncul" disebut...', ['Modus', 'Median', 'Mean', 'Frekuensi'], 0, 'Modus adalah nilai dengan frekuensi tertinggi.', 'M-o-d-u-s.');
addQ(7, k7c7, 'Rata-rata (Mean) dari data: 6, 8, 7, 9, 5 adalah...', ['6', '7', '8', '9'], 1, 'Mean = (6+8+7+9+5) / 5 = 35 / 5 = 7.', 'Jumlahkan semua lalu bagi 5.');
addQ(7, k7c7, 'Modus dari data: 4, 5, 5, 6, 7, 8, 5, 9 adalah...', ['4', '5', '6', '7'], 1, 'Angka 5 muncul paling banyak (3 kali).', 'Yang paling banyak muncul.');
addQ(7, k7c7, 'Median dari data (belum urut): 8, 5, 9, 4, 7 adalah...', ['9', '7', '8', '5'], 1, 'Urutkan dulu: 4, 5, 7, 8, 9. Tengahnya = 7.', 'URUTKAN dulu dari kecil ke besar!');
addQ(7, k7c7, 'Median dari data GENAP terurut: 5, 6, 7, 8, 9, 10 adalah...', ['7', '7,5', '8', '8,5'], 1, 'Tengahnya ada dua angka (7 dan 8). Median = (7+8) / 2 = 7,5.', 'Jumlahkan dua angka tengah, lalu bagi 2.');
addQ(7, k7c7, 'Nilai ulangan Andi: 80, 90, 70, 80, x. Jika rata-rata nilainya adalah 80, berapakah x?', ['70', '80', '90', '100'], 1, 'Total = 5 x 80 = 400. Jumlah yang ada = 80+90+70+80 = 320. x = 400 - 320 = 80.', 'Total nilai harus 400 (5 dikali 80).');
addQ(7, k7c7, 'Bentuk penyajian data menggunakan gambar potongan "Kue" berdasar persentase/derajat disebut...', ['Diagram Lingkaran (Pie Chart)', 'Diagram Batang', 'Diagram Garis', 'Piktogram'], 0, 'Bentuknya bulat seperti kue pai.', 'Diagram Lingkaran.');
addQ(7, k7c7, 'Selisih antara data terbesar dengan data terkecil disebut...', ['Rata-rata', 'Median', 'Jangkauan (Range)', 'Modus'], 2, 'Range (Jangkauan) sebaran data.', 'Range (Jangkauan).');


// =================== KELAS 8 ===================
const k8c1 = "Bab 1: Bilangan Berpangkat (Eksponen)";
addQ(8, k8c1, 'Bentuk sederhana dari 2^3 x 2^4 adalah...', ['2^12', '2^7', '4^7', '4^12'], 1, 'Sifat perkalian pangkat: Pangkatnya dijumlah (3+4 = 7). Basis tetap.', 'Jika dikali, pangkat DITAMBAH.');
addQ(8, k8c1, 'Bentuk sederhana dari 5^8 : 5^5 adalah...', ['5^13', '5^40', '5^3', '1^3'], 2, 'Sifat pembagian pangkat: Pangkatnya dikurang (8-5 = 3).', 'Jika dibagi, pangkat DIKURANG.');
addQ(8, k8c1, 'Hasil dari (3^2)^3 adalah...', ['3^5', '3^6', '3^8', '9^3'], 1, 'Pangkat dipangkatkan lagi, maka pangkatnya DIKALI (2x3 = 6).', 'Pangkatnya dikalikan.');
addQ(8, k8c1, 'Nilai dari 10^0 adalah...', ['10', '0', '1', '-10'], 2, 'Setiap bilangan (selain 0) jika dipangkatkan 0 hasilnya SELALU 1.', 'Sifat unik: Hasilnya 1.');
addQ(8, k8c1, 'Bilangan berpangkat negatif 2^-3 sama nilainya dengan pecahan...', ['1/6', '-8', '1/8', '-6'], 2, '2^-3 = 1 / (2^3) = 1 / 8.', 'Berubah jadi 1 per (positif).');
addQ(8, k8c1, 'Bentuk akar √48 bisa disederhanakan menjadi...', ['4√3', '16√3', '6√8', '3√4'], 0, '√48 = √(16 x 3) = 4√3.', 'Pecah jadi 16 dikali 3.');
addQ(8, k8c1, 'Hasil dari penjumlahan akar 3√5 + 4√5 adalah...', ['7√10', '7√5', '12√5', '7√25'], 1, 'Jika akarnya sudah sama, tinggal jumlahkan angka di luarnya.', 'Seperti 3x + 4x.');
addQ(8, k8c1, 'Hasil perkalian √2 x √8 adalah...', ['√10', '4', '16', '√6'], 1, '√2 x √8 = √16. Akar dari 16 adalah 4.', 'Kalikan dulu yang di dalam akar.');
addQ(8, k8c1, 'Cara merasionalkan penyebut dari 6 / √3 adalah dengan...', ['Membagi 6 dengan 3', 'Mengalikan pembilang dan penyebut dengan √3', 'Mengkuadratkan keduanya', 'Mengurangi akar'], 1, 'Penyebut berbentuk akar harus dikalikan dengan akar itu sendiri.', 'Kalikan dengan √3 per √3.');
addQ(8, k8c1, 'Bentuk rasional dari 10 / √5 adalah...', ['5√10', '2√5', '10√5', '50'], 1, '(10 / √5) x (√5 / √5) = (10√5) / 5 = 2√5.', 'Penyebutnya nanti jadi angka 5.');

const k8c2 = "Bab 2: Teorema Pythagoras";
addQ(8, k8c2, 'Teorema Pythagoras BANYA berlaku pada segitiga...', ['Sama Sisi', 'Sama Kaki', 'Siku-siku', 'Sembarang'], 2, 'Syarat wajib hukum pythagoras.', 'Segitiga siku-siku.');
addQ(8, k8c2, 'Rumus Teorema Pythagoras untuk segitiga siku-siku dengan sisi miring c, sisi siku a dan b adalah...', ['a + b = c', 'a^2 + b^2 = c^2', 'a^2 - b^2 = c^2', 'a x b = c'], 1, 'Kuadrat sisi miring = jumlah kuadrat sisi penyikunya.', 'Ada kuadratnya (a^2+b^2).');
addQ(8, k8c2, 'Sebuah segitiga siku-siku memiliki sisi tegak 6 cm dan 8 cm. Panjang sisi miringnya (hipotenusa) adalah...', ['10 cm', '14 cm', '12 cm', '100 cm'], 0, 'c^2 = 6^2 + 8^2 = 36 + 64 = 100. c = √100 = 10.', 'Akar dari 100.');
addQ(8, k8c2, 'Tripel Pythagoras yang sangat populer dari bilangan dasar adalah...', ['2, 3, 4', '3, 4, 5', '4, 5, 6', '5, 6, 7'], 1, '3^2 + 4^2 = 5^2 (9 + 16 = 25).', 'Angka urut (3,4,5).');
addQ(8, k8c2, 'Panjang tangga yang disandarkan ke dinding adalah 13 m. Jarak ujung bawah tangga ke dinding adalah 5 m. Tinggi dinding yang dicapai tangga adalah...', ['12 m', '10 m', '8 m', '14 m'], 0, 'Mencari sisi tegak. t^2 = 13^2 - 5^2 = 169 - 25 = 144. t = 12 m.', '169 dikurangi 25 lalu diakar.');
addQ(8, k8c2, 'Apakah segitiga dengan panjang sisi 5, 12, dan 13 merupakan segitiga siku-siku?', ['Bukan', 'Ya', 'Segitiga tumpul', 'Segitiga lancip'], 1, 'Karena 5^2 + 12^2 = 25 + 144 = 169 (sama dengan 13^2). Berlaku tripel pythagoras.', 'Uji rumus pythagoras (Ya).');
addQ(8, k8c2, 'Sebuah kapal berlayar ke arah Timur sejauh 8 km, lalu berbelok ke arah Utara sejauh 15 km. Jarak terpendek kapal dari titik awal adalah...', ['23 km', '17 km', '12 km', '20 km'], 1, 'Jarak miring. c^2 = 8^2 + 15^2 = 64 + 225 = 289. Akar dari 289 = 17.', 'Akar dari 289.');
addQ(8, k8c2, 'Sisi terpanjang pada sebuah segitiga siku-siku disebut...', ['Sisi Miring / Hipotenusa', 'Alas', 'Tinggi', 'Garis Berat'], 0, 'Terletak selalu tepat di seberang/depan sudut 90 derajat.', 'Hipotenusa.');
addQ(8, k8c2, 'Luas persegi yang terbentuk pada sisi miring sama dengan JUMLAH luas persegi yang terbentuk pada sisi tegak dan mendatarnya. Ini adalah pengertian dari teori...', ['Pascal', 'Newton', 'Pythagoras', 'Thales'], 2, 'Bukti geometris pythagoras.', 'Teorema Pythagoras.');
addQ(8, k8c2, 'Jika suatu segitiga memiliki sisi a, b, c (dimana c terpanjang) dan a^2 + b^2 < c^2, maka segitiga tersebut adalah segitiga...', ['Lancip', 'Siku-siku', 'Tumpul', 'Sembarang'], 2, 'Jika kuadrat sisi miring LEBIH BESAR, berarti dia terlalu merekah (Tumpul).', 'Sudutnya sangat lebar (Tumpul).');

const k8c3 = "Bab 3: Persamaan Garis Lurus";
addQ(8, k8c3, 'Kemiringan atau tingkat kecondongan suatu garis lurus pada bidang Kartesius disebut...', ['Konstanta', 'Variabel', 'Gradien', 'Fungsi'], 2, 'Gradien disimbolkan dengan huruf (m).', 'Gradien.');
addQ(8, k8c3, 'Rumus umum mencari gradien (m) dari persamaan y = mx + c adalah melihat angka di depan huruf...', ['y', 'x', 'c', 'Tidak ada'], 1, 'Koefisien (angka pengali) dari x adalah gradien.', 'Angka yang nempel di x.');
addQ(8, k8c3, 'Gradien dari persamaan garis y = 3x - 5 adalah...', ['-5', 'x', '3', '8'], 2, 'Bentuk y = mx + c. m = 3.', 'Angka di depan x.');
addQ(8, k8c3, 'Gradien dari persamaan garis 2y = 8x + 6 adalah...', ['8', '6', '4', '2'], 2, 'Ubah dulu ke bentuk y =... (Bagi semua dengan 2). y = 4x + 3. m = 4.', 'Bagi 8 dengan 2 terlebih dahulu.');
addQ(8, k8c3, 'Garis yang sejajar sumbu-X (mendatar / horizontal) memiliki gradien bernilai...', ['Tak Terhingga', '1', 'Nol (0)', '-1'], 2, 'Karena tidak ada kemiringan sama sekali (datar).', 'Angka nol (0).');
addQ(8, k8c3, 'Garis yang sejajar dengan garis y = 4x - 2, harus memiliki gradien yang...', ['Berlawanan', 'Berkebalikan', 'Sama (yaitu 4)', 'Tegak lurus'], 2, 'Syarat dua garis sejajar adalah gradiennya harus SAMA (m1 = m2).', 'Harus SAMA.');
addQ(8, k8c3, 'Syarat dua garis saling TEGAK LURUS (memotong 90 derajat) adalah hasil kali kedua gradiennya (m1 x m2) sama dengan...', ['1', '0', '-1', 'Tak terhingga'], 2, 'm2 = -1 / m1 (berlawanan tanda dan dibalik).', 'Minus Satu (-1).');
addQ(8, k8c3, 'Gradien garis yang melalui dua titik A(x1, y1) dan B(x2, y2) dirumuskan dengan...', ['(x2 - x1) / (y2 - y1)', '(y2 - y1) / (x2 - x1)', '(x1 + x2) / (y1 + y2)', 'x1 . y1'], 1, 'Perubahan vertikal (y) dibagi perubahan horizontal (x).', 'Atasnya y, bawahnya x.');
addQ(8, k8c3, 'Persamaan garis lurus yang memiliki gradien m=2 dan memotong sumbu Y di titik (0, 5) adalah...', ['y = 5x + 2', 'y = 2x - 5', 'y = 2x + 5', 'x = 2y + 5'], 2, 'Masukkan ke rumus y = mx + c. m=2, c=5 (titik potong sumbu Y).', 'y = 2x + 5.');
addQ(8, k8c3, 'Bentuk persamaan 3x + y = 9 dapat diubah ke bentuk baku y = mx + c menjadi...', ['y = 3x + 9', 'y = -3x + 9', 'y = 3x - 9', 'y = -3x - 9'], 1, 'Pindah ruas 3x ke kanan jadi negatif.', 'Pindah 3x jadi minus.');

const k8c4 = "Bab 4: Sistem Persamaan Linear Dua Variabel (SPLDV)";
addQ(8, k8c4, 'Manakah yang merupakan bentuk SPLDV (Sistem Persamaan Linear Dua Variabel)?', ['x^2 + y = 5', 'x + y = 10 dan 2x - y = 4', '3x = 12', 'y = x^3'], 1, 'Terdiri dari dua buah PLDV yang disatukan membentuk sistem.', 'Ada dua persamaan, masing-masing punya variabel x dan y.');
addQ(8, k8c4, 'Metode penyelesaian SPLDV dengan cara MENGGANTI salah satu variabel dengan persamaan variabel lain disebut metode...', ['Grafik', 'Eliminasi', 'Substitusi', 'Campuran'], 2, 'Substitusi = Memasukkan / Menggantikan.', 'Substitusi.');
addQ(8, k8c4, 'Metode penyelesaian SPLDV dengan cara MENGHILANGKAN (menjumlahkan/mengurangkan) salah satu variabel disebut metode...', ['Grafik', 'Substitusi', 'Eliminasi', 'Pythagoras'], 2, 'Eliminasi = Menghilangkan / Mencoret.', 'Eliminasi.');
addQ(8, k8c4, 'Tentukan nilai x dan y dari x + y = 10 dan x - y = 4...', ['x=6, y=4', 'x=7, y=3', 'x=5, y=5', 'x=8, y=2'], 1, 'Eliminasi jumlahan: 2x = 14 -> x = 7. y = 3.', 'Cari 2 angka yang jumlahnya 10, selisihnya 4.');
addQ(8, k8c4, 'Diketahui harga 2 buku dan 1 pensil = Rp15.000. Harga 1 buku dan 1 pensil = Rp10.000. Berapa harga 1 BUKU?', ['Rp10.000', 'Rp5.000', 'Rp2.000', 'Rp3.000'], 1, '(2b + p = 15) dikurangkan (b + p = 10) menghasilkan b = 5.000.', 'Kurangkan persamaan pertama dengan yang kedua.');
addQ(8, k8c4, 'Andi memiliki ayam dan kambing. Jumlah HEWAN adalah 10 ekor. Jumlah KAKI hewan adalah 26. (Ayam=2 kaki, Kambing=4 kaki). Berapa ekor jumlah kambing?', ['3 ekor', '7 ekor', '4 ekor', '5 ekor'], 0, 'A + K = 10. 2A + 4K = 26. Jika dikali 2 atas: 2A + 2K = 20. Kurangkan: 2K = 6 -> K = 3 ekor.', 'Coba tebak: 3 kambing (12 kaki) + 7 ayam (14 kaki) = 26 kaki.');
addQ(8, k8c4, 'Di tempat parkir terdapat motor (roda 2) dan mobil (roda 4). Total kendaraan 20 unit. Model matematikanya jika motor=x dan mobil=y adalah...', ['x + y = 20', '2x + 4y = 20', 'x - y = 20', 'xy = 20'], 0, 'Jumlah unit kendaraan saja.', 'x tambah y sama dengan 20.');
addQ(8, k8c4, 'Jika 3x + y = 13 dan x = 2, berapakah nilai y?', ['7', '6', '8', '5'], 0, 'Substitusi x=2. 3(2) + y = 13 -> 6 + y = 13 -> y = 7.', '3 dikali 2, lalu ditambah berapa biar jadi 13?');
addQ(8, k8c4, 'Umur kakak 5 tahun lebih tua dari adik (K = A + 5). Jika umur mereka dijumlahkan adalah 25 (K + A = 25). Umur adik adalah...', ['15 tahun', '10 tahun', '12 tahun', '5 tahun'], 1, '(A + 5) + A = 25 -> 2A = 20 -> A = 10 tahun.', 'Cari 2 angka beda 5 yang jumlahnya 25.');
addQ(8, k8c4, 'Bentuk penyelesaian SPLDV pada metode Grafik adalah berupa...', ['Sebuah lingkaran', 'Titik potong (pertemuan) antara dua buah garis lurus', 'Garis sejajar', 'Kurva parabola'], 1, 'Koordinat (x,y) titik potong tersebut adalah himpunan penyelesaiannya.', 'Titik pertemuan dua garis.');

const k8c5 = "Bab 5: Relasi dan Fungsi";
addQ(8, k8c5, 'Hubungan (pemasangan) antara elemen dari satu himpunan ke himpunan lainnya disebut...', ['Fungsi', 'Gradien', 'Relasi', 'Eksponen'], 2, 'Relasi adalah hubungan umum (tanpa syarat ketat).', 'Relasi (Hubungan).');
addQ(8, k8c5, 'Relasi KHUSUS yang memasangkan SETIAP anggota daerah asal (Domain) TEPAT DENGAN SATU anggota daerah kawan (Kodomain) disebut...', ['Fungsi (Pemetaan)', 'Aljabar', 'Himpunan Kosong', 'SPLDV'], 0, 'Syarat fungsi: Domain tidak boleh jomblo, tidak boleh selingkuh (cabang).', 'Fungsi (Pemetaan).');
addQ(8, k8c5, 'Himpunan daerah ASAL dalam sebuah fungsi disebut...', ['Kodomain', 'Domain', 'Range', 'Bayangan'], 1, 'Domain adalah daerah asal/input.', 'Domain.');
addQ(8, k8c5, 'Himpunan daerah KAWAN dalam fungsi disebut...', ['Domain', 'Kodomain', 'Range', 'Substitusi'], 1, 'Kodomain adalah tempat hasil berada.', 'Kodomain.');
addQ(8, k8c5, 'Himpunan anggota kodomain yang BENAR-BENAR TERKENA PANAH / memiliki pasangan dari domain disebut daerah hasil atau...', ['Domain', 'Kodomain', 'Range', 'Invers'], 2, 'Range adalah hasil aktual fungsi.', 'Range.');
addQ(8, k8c5, 'Diketahui fungsi f(x) = 2x + 5. Jika x = 3, maka nilai f(3) adalah...', ['11', '10', '15', '8'], 0, 'f(3) = 2(3) + 5 = 6 + 5 = 11.', 'Ganti x dengan 3.');
addQ(8, k8c5, 'Diketahui fungsi f(x) = 5x - 2. Jika nilai f(a) = 18, berapakah nilai a?', ['3', '4', '5', '6'], 1, '5a - 2 = 18 -> 5a = 20 -> a = 4.', '5 dikali berapa kurangi 2 jadi 18?');
addQ(8, k8c5, 'Himpunan pasangan berurutan berikut yang merupakan FUNGSI adalah... (ingat ciri fungsi pada koordinat, nilai x tidak boleh berulang)', ['{(1,2), (1,3), (1,4)}', '{(1,2), (2,3), (3,4)}', '{(2,2), (2,5), (3,7)}', '{(4,1), (4,2)}'], 1, 'Nilai x (angka depan) harus unik, tidak boleh bercabang.', 'Pilih yang angka di kiri tidak kembar.');
addQ(8, k8c5, 'Jika himpunan A memiliki 3 anggota dan B memiliki 2 anggota, banyaknya PEMETAAN / Fungsi yang mungkin dari A ke B adalah...', ['6', '5', '8', '9'], 2, 'Rumus pemetaan A ke B = n(B) ^ n(A) = 2^3 = 8.', '2 pangkat 3.');
addQ(8, k8c5, 'Korespondensi satu-satu (pemetaan timbal balik sempurna) terjadi JIKA DAN HANYA JIKA...', ['Jumlah anggota domain = anggota kodomain', 'Jumlah anggota domain lebih banyak', 'Jumlah anggota kodomain lebih banyak', 'Tidak ada aturan'], 0, 'Saling pasang satu lawan satu tanpa sisa.', 'Anggotanya sama banyak.');

const k8c6 = "Bab 6: Statistika Lanjutan";
addQ(8, k8c6, 'Kuartil adalah nilai yang membagi data terurut menjadi... bagian yang sama banyak.', ['2', '3', '4', '10'], 2, 'Kuartil berasal dari kata Quarter (seperempat / 4 bagian).', 'Empat bagian.');
addQ(8, k8c6, 'Kuartil Tengah (Q2) letaknya dan nilainya SAMA dengan...', ['Mean', 'Modus', 'Median', 'Jangkauan'], 2, 'Membagi data jadi 2 bagian (sama dengan Median).', 'Sama dengan nilai tengah.');
addQ(8, k8c6, 'Selisih antara Kuartil Atas (Q3) dikurangi Kuartil Bawah (Q1) disebut...', ['Jangkauan (Range)', 'Jangkauan Interkuartil (Hamparan)', 'Simpangan Rata-rata', 'Median'], 1, 'Interkuartil (Antarkuartil) = Q3 - Q1.', 'Hamparan / Interkuartil.');
addQ(8, k8c6, 'Data: 2, 3, 4, 5, 6, 7, 8. Median (Q2) dari data tersebut adalah...', ['4', '5', '6', '7'], 1, 'Angka yang persis di tengah adalah 5.', 'Tengah-tengah.');
addQ(8, k8c6, 'Nilai yang sering sangat jauh / melenceng jauh dari rata-rata sekelompok data (misal data 5,6,7,8, lalu ada 100) disebut...', ['Kuartil', 'Pencilan (Outlier)', 'Modus', 'Rata-rata tertimbang'], 1, 'Outlier membuat rata-rata menjadi tidak akurat/rusak.', 'Pencilan (Outlier).');
addQ(8, k8c6, 'Pada diagram kotak garis (Box-Plot), ujung kotak sebelah KIRI menunjukkan...', ['Nilai Minimum', 'Kuartil Bawah (Q1)', 'Median (Q2)', 'Kuartil Atas (Q3)'], 1, 'Kotak menunjukkan batas dari Q1 hingga Q3.', 'Kuartil Bawah (Q1).');
addQ(8, k8c6, 'Jika suatu data genap (contoh 10 data), letak kuartil tengah (Median) dicari dengan cara...', ['Ambil data ke-5', 'Ambil data ke-6', 'Rata-rata dari data ke-5 dan ke-6', 'Tidak punya median'], 2, 'Median data genap adalah rata-rata 2 angka di tengah.', 'Rata-rata dua angka tengah.');
addQ(8, k8c6, 'Kuartil Bawah (Q1) adalah nilai tengah dari...', ['Seluruh data', 'Setengah data bagian BAWAH/KIRI', 'Setengah data bagian ATAS/KANAN', 'Modus data'], 1, 'Membelah data paruh bawah menjadi dua.', 'Data yang kecil-kecil.');
addQ(8, k8c6, 'Jangkauan (Range) dari data 10, 15, 20, 25, 30 adalah...', ['10', '15', '20', '30'], 2, 'Range = Nilai terbesar - nilai terkecil = 30 - 10 = 20.', '30 kurangi 10.');
addQ(8, k8c6, 'Jika semua data pada sekumpulan data DITAMBAH 2, maka nilai Mean (Rata-rata) akan...', ['Tetap', 'Berkurang 2', 'Bertambah 2', 'Dikali 2'], 2, 'Jika semua data ditambah x, rata-rata juga bertambah x.', 'Ikut bertambah 2.');

const k8c7 = "Bab 7: Peluang";
addQ(8, k8c7, 'Himpunan dari semua HASIL YANG MUNGKIN terjadi pada suatu percobaan (misal pelemparan dadu {1,2,3,4,5,6}) disebut...', ['Titik Sampel', 'Ruang Sampel', 'Kejadian', 'Frekuensi Harapan'], 1, 'Tempat berkumpulnya semua kemungkinan ruang.', 'Ruang Sampel.');
addQ(8, k8c7, 'Satu anggota dari ruang sampel (contoh: munculnya angka 3 pada dadu) disebut...', ['Ruang Sampel', 'Titik Sampel', 'Peluang', 'Modus'], 1, 'Hanya satu titik kejadian tertentu.', 'Titik sampel.');
addQ(8, k8c7, 'Banyaknya anggota ruang sampel n(S) pada pelemparan SEBUAH DADU adalah...', ['2', '6', '12', '36'], 1, 'Dadu standar punya 6 sisi.', 'Angka 6.');
addQ(8, k8c7, 'Banyaknya anggota ruang sampel pada pelemparan SEBUAH UANG KOIN adalah...', ['1', '2', '4', '6'], 1, 'Hanya ada Angka (A) dan Gambar (G).', 'Angka dan Gambar (2).');
addQ(8, k8c7, 'Berapa peluang (P) munculnya angka GENAP pada pelemparan satu buah dadu?', ['1/6', '2/6', '3/6 (atau 1/2)', '4/6'], 2, 'Angka genap: {2, 4, 6} = 3 kejadian. Peluang = 3/6 = 1/2.', 'Tiga dari enam (setengah).');
addQ(8, k8c7, 'Jika kita melempar DUA buah koin uang logam, berapa banyak ruang sampel yang terjadi?', ['2', '4', '6', '8'], 1, 'Koin 1 (2 sisi) x Koin 2 (2 sisi) = 4 kemungkinan (AA, AG, GA, GG).', '2 dikali 2.');
addQ(8, k8c7, 'Peluang munculnya Gambar dan Gambar (GG) pada pelemparan 2 koin adalah...', ['1/4', '1/2', '3/4', '1'], 0, 'Hanya ada 1 kejadian GG dari total 4 ruang sampel.', 'Satu per empat.');
addQ(8, k8c7, 'Nilai dari sebuah Peluang Kejadian pasti berkisar antara...', ['0 sampai 1', '1 sampai 10', '0 sampai 100', 'Minus 1 sampai 1'], 0, '0 = Mustahil terjadi, 1 = Pasti terjadi.', '0 (mustahil) sampai 1 (pasti).');
addQ(8, k8c7, 'Berapa peluang manusia bisa hidup bernapas dalam lumpur/tanah tanpa alat? (Kejadian Mustahil)', ['1', '0', '0,5', 'Tak terhingga'], 1, 'Kejadian mustahil nilai peluangnya nol.', 'Nol.');
addQ(8, k8c7, 'Jika peluang hari ini turun hujan adalah 0,2. Maka peluang hari ini TIDAK HUJAN adalah...', ['0,2', '1,2', '0,8', '0,5'], 2, 'Total peluang (pasti) = 1. Komplemen (tidak hujan) = 1 - 0,2 = 0,8.', '1 dikurangi 0,2.');


// =================== KELAS 9 ===================
const k9c1 = "Bab 1: Perpangkatan dan Bentuk Akar (Penguatan)";
addQ(9, k9c1, 'Bentuk bilangan berpangkat rasional/pecahan (a^(1/2)) senilai dengan...', ['a pangkat 2', 'Akar pangkat dua dari a (√a)', 'a dikali setengah', 'Minus a'], 1, 'Pangkat pecahan 1/n sama dengan akar pangkat n.', 'Akar pangkat 2.');
addQ(9, k9c1, 'Nilai dari 9^(1/2) adalah...', ['4,5', '3', '81', '1/9'], 1, 'Sama dengan √9.', 'Akar dari 9.');
addQ(9, k9c1, 'Bentuk baku (Notasi Ilmiah) digunakan untuk menulis bilangan yang sangat besar atau kecil dengan format...', ['a x 10^n (dengan 1 ≤ a < 10)', 'a + 10^n', 'a x 100^n', 'a / 10^n'], 0, 'Angka depan (a) harus satuan, mulai dari 1 sampai 9,99.', 'a dikali 10 pangkat n.');
addQ(9, k9c1, 'Tuliskan bentuk baku (notasi ilmiah) dari angka 300.000.000 (Cepat rambat cahaya)!', ['30 x 10^7', '3 x 10^8', '0,3 x 10^9', '3 x 10^6'], 1, 'Nolnya ada 8. Geser koma ke kiri 8 kali.', '3 dikali 10 pangkat 8.');
addQ(9, k9c1, 'Bentuk baku dari bilangan desimal sangat kecil 0,00045 adalah...', ['45 x 10^-5', '4,5 x 10^-4', '4,5 x 10^4', '0,45 x 10^-3'], 1, 'Geser koma ke KANAN sebanyak 4 kali sampai melewati angka 4, pangkat jadi -4.', 'Pangkat negatif 4.');
addQ(9, k9c1, 'Hasil dari 2^-2 + 2^-3 adalah... (Ubah ke pecahan dulu)', ['2^-5', '3/8', '1/12', '1/32'], 1, '1/4 + 1/8 = 2/8 + 1/8 = 3/8.', '1/4 ditambah 1/8.');
addQ(9, k9c1, 'Bentuk √a x √b sama dengan...', ['√(a+b)', '√(axb)', 'a x b', '√(a/b)'], 1, 'Dalam perkalian, yang di dalam akar bisa disatukan.', 'Akar dari a kali b.');
addQ(9, k9c1, 'Sederhanakan pecahan bentuk akar: 2 / √2 ...', ['2√2', '√2', '1', '1/2'], 1, 'Dikali (√2 / √2) menjadi (2√2)/2 = √2.', 'Sisa √2 saja.');
addQ(9, k9c1, 'Nilai dari (8)^(1/3) adalah...', ['2', '4', '8', '24'], 0, 'Akar pangkat 3 dari 8 (Berapa kali berapa kali berapa hasilnya 8?).', 'Angka 2.');
addQ(9, k9c1, 'Jika massa bumi adalah 5,97 x 10^24 kg, ini adalah contoh penulisan...', ['Bentuk Akar', 'Bentuk Logaritma', 'Bentuk Baku (Notasi Ilmiah)', 'Bentuk Desimal'], 2, 'Untuk memudahkan menulis angka nol yang ada 24 buah.', 'Bentuk Notasi Ilmiah.');

const k9c2 = "Bab 2: Persamaan dan Fungsi Kuadrat";
addQ(9, k9c2, 'Bentuk umum persamaan kuadrat (pangkat tertingginya 2) adalah...', ['ax + b = 0', 'ax^2 + bx + c = 0', 'y = mx + c', 'a^2 + b^2 = c^2'], 1, 'A tidak boleh nol, dan variabel utama berpangkat dua.', 'ax kuadrat + bx + c = 0.');
addQ(9, k9c2, 'Akar-akar dari persamaan kuadrat x^2 - 4 = 0 adalah...', ['x = 4 dan x = -4', 'x = 2 dan x = -2', 'x = 2 saja', 'x = 0'], 1, 'x^2 = 4 -> x = √4 -> x = 2 atau x = -2.', 'Bisa positif 2 dan negatif 2.');
addQ(9, k9c2, 'Untuk memfaktorkan persamaan x^2 + 5x + 6 = 0, kita mencari dua angka yang jika DIKALI hasilnya 6 dan jika DITAMBAH hasilnya...', ['-5', '5', '6', '1'], 1, 'Angka tersebut adalah 2 dan 3. (x+2)(x+3)=0.', 'Angka tengahnya, yaitu 5.');
addQ(9, k9c2, 'Akar-akar (nilai x) dari pemfaktoran (x - 3)(x + 5) = 0 adalah...', ['3 dan 5', '-3 dan 5', '3 dan -5', '-3 dan -5'], 2, 'x - 3 = 0 -> x = 3. x + 5 = 0 -> x = -5.', 'Dibalik tandanya.');
addQ(9, k9c2, 'Rumus ABC (Rumus Kuadratik) untuk mencari akar-akar secara langsung adalah...', ['x = (-b ± √(b^2 - 4ac)) / 2a', 'x = -b / 2a', 'x = (a+b+c) / 2', 'x = b^2 - 4ac'], 0, 'Digunakan jika persamaan sulit difaktorkan.', 'Ada plus minus akar b kuadrat min 4ac.');
addQ(9, k9c2, 'Nilai yang menentukan sifat-sifat akar persamaan kuadrat (kembar, nyata, atau imajiner) disebut Diskriminan (D). Rumus D adalah...', ['-b / 2a', 'b^2 - 4ac', '2a', 'b - 4ac'], 1, 'Bagian yang berada di dalam akar rumus ABC.', 'b kuadrat min 4ac.');
addQ(9, k9c2, 'Grafik dari fungsi kuadrat y = ax^2 + bx + c berbentuk...', ['Garis Lurus', 'Kurva Parabola (melengkung huruf U / n)', 'Lingkaran', 'Zigzag'], 1, 'Membentuk kurva simetris parabola.', 'Kurva Parabola.');
addQ(9, k9c2, 'Jika nilai koefisien a pada grafik fungsi kuadrat y = ax^2 bernilai POSITIF (a > 0), maka bentuk grafik parabola akan...', ['Terbuka ke BAWAH (cemberut)', 'Terbuka ke ATAS (tersenyum U)', 'Menjadi garis lurus', 'Tidak berpotongan'], 1, 'Positif itu bahagia (tersenyum / terbuka ke atas).', 'Tersenyum (Buka ke atas).');
addQ(9, k9c2, 'Rumus untuk mencari Sumbu Simetri (Garis tengah) dari grafik parabola adalah...', ['x = b / a', 'x = -b / 2a', 'y = b^2 - 4ac', 'x = a+b'], 1, 'Letaknya tepat di tengah kurva.', 'x sama dengan min b per 2a.');
addQ(9, k9c2, 'Titik terendah (minimum) atau titik tertinggi (maksimum) pada kurva parabola disebut...', ['Titik potong', 'Titik Puncak (Titik Balik)', 'Titik Asal', 'Diskriminan'], 1, 'Di titik inilah kurva berbelok arah.', 'Titik Puncak.');

const k9c3 = "Bab 3: Transformasi Geometri";
addQ(9, k9c3, 'Transformasi geometri yang berarti PERGESERAN posisi titik/bangun tanpa mengubah bentuk dan ukurannya disebut...', ['Rotasi', 'Refleksi', 'Translasi', 'Dilatasi'], 2, 'Titik hanya dipindahkan arah x (kanan-kiri) dan y (atas-bawah).', 'Translasi (Geser).');
addQ(9, k9c3, 'Titik A(2, 3) ditranslasikan (digeser) oleh T(4, 1). Koordinat bayangan A\' (A aksen) adalah...', ['(6, 4)', '(8, 3)', '(-2, 2)', '(2, 4)'], 0, 'Tinggal dijumlahkan: x=2+4=6, y=3+1=4.', '2+4 dan 3+1.');
addQ(9, k9c3, 'Transformasi berupa PENCERMINAN (seperti becermin pada kaca) disebut...', ['Translasi', 'Rotasi', 'Dilatasi', 'Refleksi'], 3, 'Refleksi membalik gambar secara simetris.', 'Refleksi.');
addQ(9, k9c3, 'Titik B(5, 7) direfleksikan / dicerminkan terhadap Sumbu-X. Koordinat bayangannya adalah...', ['(-5, 7)', '(5, -7)', '(-5, -7)', '(7, 5)'], 1, 'Cermin Sumbu X: nilai x tetap, tanda y berubah (jadi negatif/positif).', 'Yang berubah tanda hanya angka Y (jadi -7).');
addQ(9, k9c3, 'Transformasi PERPUTARAN bangun pada suatu pusat putar dengan sudut tertentu disebut...', ['Rotasi', 'Refleksi', 'Translasi', 'Dilatasi'], 0, 'Berputar seperti jarum jam.', 'Rotasi.');
addQ(9, k9c3, 'Sebuah titik diputar (rotasi) sejauh 90° berlawanan arah jarum jam. Berarti perputarannya bernilai...', ['-90°', '+90° (Positif)', '180°', '360°'], 1, 'Dalam matematika, berlawanan jarum jam bernilai POSITIF.', 'Positif (+).');
addQ(9, k9c3, 'Transformasi geometri yang MENGUBAH UKURAN (memperbesar atau memperkecil) suatu bangun disebut...', ['Translasi', 'Rotasi', 'Refleksi', 'Dilatasi'], 3, 'Biasa menggunakan titik pusat dan "Faktor Skala (k)".', 'Dilatasi.');
addQ(9, k9c3, 'Titik C(2, 4) didilatasikan dengan pusat (0,0) dan Faktor Skala (k) = 3. Maka titik bayangannya adalah...', ['(6, 12)', '(5, 7)', '(-1, 1)', '(2/3, 4/3)'], 0, 'Tinggal kalikan koordinat dengan faktor k: (2x3, 4x3) = (6, 12).', 'Kalikan 2 dan 4 dengan angka 3.');
addQ(9, k9c3, 'Jika faktor skala dilatasi k = 1/2 (pecahan kurang dari 1), maka benda tersebut akan mengalami...', ['Pergeseran', 'Perbesaran', 'Pengecilan', 'Pencerminan'], 2, 'Pecahan membuat angka jadi mengecil.', 'Ukurannya mengecil.');
addQ(9, k9c3, 'Satu-satunya jenis transformasi yang MENGUBAH LUAS / UKURAN sebuah benda aslinya adalah...', ['Translasi', 'Refleksi', 'Rotasi', 'Dilatasi'], 3, 'Translasi, rotasi, refleksi adalah isometri (ukuran tetap). Hanya dilatasi yang mengubah.', 'D-i-l-a-t-a-s-i.');

const k9c4 = "Bab 4: Kesebangunan dan Kekongruenan";
addQ(9, k9c4, 'Dua bangun datar dikatakan KONGRUEN (Sama dan sebangun) apabila memenuhi syarat...', ['Bentuknya sama tapi ukurannya beda', 'Bentuk dan ukurannya SAMA PERSIS (panjang sisi dan sudut sama)', 'Luasnya sama walau bentuknya beda', 'Warnanya sama'], 1, 'Kongruen ibarat fotokopian dengan ukuran 100% sama.', 'Sama Persis bentuk dan ukurannya.');
addQ(9, k9c4, 'Dua bangun datar dikatakan SEBANGUN apabila memenuhi syarat...', ['Ukurannya sama persis', 'Bentuknya sama, sudutnya sama, tetapi panjang sisinya BERBEDA namum SEBANDING (Proporsional)', 'Sama sekali tidak mirip', 'Kelilingnya sama'], 1, 'Sebangun ibarat pasfoto ukuran 2x3 cm dan 4x6 cm.', 'Mirip tapi beda ukuran (Proporsional).');
addQ(9, k9c4, 'Apakah dua buah persegi panjang pasti sebangun?', ['Ya, pasti', 'Belum tentu, harus dicek apakah perbandingan panjang dan lebarnya sama', 'Tidak mungkin sebangun', 'Pasti kongruen'], 1, 'Persegi panjang 2x4 (rasio 1:2) tidak sebangun dengan 5x6 (rasio 5:6).', 'Belum tentu.');
addQ(9, k9c4, 'Apakah dua buah LINGKARAN pasti sebangun?', ['Belum tentu', 'Tidak mungkin', 'Ya, SEMUA lingkaran pasti sebangun satu sama lain', 'Ya, pasti kongruen'], 2, 'Lingkaran memiliki bentuk mutlak yang sama (bundar 360 derajat), hanya beda jari-jarinya saja.', 'Ya, pasti.');
addQ(9, k9c4, 'Sebuah foto berukuran 4 cm x 6 cm diperbesar sehingga panjangnya menjadi 12 cm. Lebar foto yang baru agar tetap sebangun adalah...', ['8 cm', '10 cm', '12 cm', '18 cm'], 0, 'Skala perbesaran = 12 / 6 = 2 kali lipat. Maka lebar = 4 x 2 = 8 cm.', 'Dikali 2 semuanya.');
addQ(9, k9c4, 'Syarat minimal DUA SEGITIGA dikatakan kongruen adalah memenuhi postulat...', ['Sisi-Sisi-Sisi (SSS) atau Sisi-Sudut-Sisi (SAS)', 'Sudut-Sudut-Sudut', 'Luas dan Keliling', 'Bentuk dan Warna'], 0, 'Sudut-sudut-sudut HANYA syarat sebangun, bukan kongruen (bisa beda ukuran).', 'Sisi-Sisi-Sisi.');
addQ(9, k9c4, 'Jika segitiga ABC sebangun dengan PQR, maka perbandingan sisi-sisinya adalah...', ['a/p = b/q = c/r', 'a=p, b=q, c=r', 'a+p = b+q', 'a.p = b.q'], 0, 'Sebanding (mempunyai rasio perbandingan skala pecahan yang konstan).', 'Dibagi menghasilkan pecahan yang sama.');
addQ(9, k9c4, 'Tinggi sebuah tiang bendera pada foto berskala 1:50 adalah 10 cm. Tinggi tiang sebenarnya adalah...', ['5 meter', '10 meter', '50 meter', '100 meter'], 0, '10 cm x 50 = 500 cm = 5 meter.', 'Jadikan ke meter (500 cm).');
addQ(9, k9c4, 'Pada sebuah tiang, panjang bayangannya 3 meter. Jika tinggi tiang 6 meter (rasio 1:2). Sebuah pohon di sebelahnya memiliki bayangan 5 meter. Tinggi pohon itu adalah...', ['8 meter', '10 meter', '15 meter', '12 meter'], 1, 'Rasio Bayangan : Tinggi = 1 : 2. Pohon bayangan 5, tinggi = 5 x 2 = 10 m.', 'Bayangan dikali 2.');
addQ(9, k9c4, 'Model mobil (mainan) memiliki panjang 15 cm. Jika rasio model terhadap aslinya adalah 1:30. Berapa panjang mobil asli?', ['300 cm', '450 cm (4,5 meter)', '500 cm', '150 cm'], 1, '15 cm x 30 = 450 cm.', '15 dikali 30.');

const k9c5 = "Bab 5: Bangun Ruang Sisi Lengkung";
addQ(9, k9c5, 'Bangun ruang sisi lengkung yang memiliki 3 sisi (2 sisi lingkaran identik atas-bawah, dan 1 selimut persegi panjang melengkung) disebut...', ['Bola', 'Kerucut', 'Tabung (Silinder)', 'Prisma'], 2, 'Contoh nyatanya: kaleng susu, drum.', 'Tabung.');
addQ(9, k9c5, 'Rumus Volume Tabung adalah...', ['1/3 x π x r^2 x t', 'π x r^2 x t (Luas Alas Lingkaran x Tinggi)', '4/3 x π x r^3', '2 x π x r x t'], 1, 'Karena alasnya lingkaran, Luas alas x tinggi = π r^2 t.', 'Pi r kuadrat t.');
addQ(9, k9c5, 'Bangun ruang yang bentuknya seperti topi ulang tahun atau contong es krim, dengan 1 alas lingkaran dan 1 titik puncak adalah...', ['Tabung', 'Prisma Segitiga', 'Kerucut', 'Bola'], 2, 'Kerucut hanya memiliki 1 rusuk melingkar di bawah.', 'Kerucut.');
addQ(9, k9c5, 'Volume KERUCUT besarnya adalah ... dari volume tabung yang memiliki alas dan tinggi yang sama.', ['Setengah (1/2)', 'Sepertiga (1/3)', 'Seperempat (1/4)', 'Sama besar'], 1, 'Rumus vol kerucut: 1/3 x π x r^2 x t.', 'Sepertiga kalinya.');
addQ(9, k9c5, 'Garis pelukis (s) pada kerucut merupakan sisi miring pelindung kerucut. Untuk mencarinya kita menggunakan rumus...', ['Luas Lingkaran', 'Teorema Pythagoras (s^2 = r^2 + t^2)', 'Rumus ABC', 'Keliling Lingkaran'], 1, 'Membentuk segitiga siku-siku antara jari-jari, tinggi, dan garis pelukis.', 'Pythagoras.');
addQ(9, k9c5, 'Bangun ruang sisi lengkung yang TIDAK MEMILIKI rusuk dan sudut (berupa permukaan melengkung sempurna) adalah...', ['Tabung', 'Kerucut', 'Balok', 'Bola'], 3, 'Bola dibentuk dari putaran penuh 360 lingkaran.', 'Bola.');
addQ(9, k9c5, 'Rumus Volume BOLA adalah...', ['π x r^2 x t', '1/3 x π x r^2 x t', '4/3 x π x r^3', '4 x π x r^2'], 2, 'Ingat angka 4/3 dan pangkat 3.', 'Empat per tiga pi r pangkat tiga.');
addQ(9, k9c5, 'Rumus LUAS PERMUKAAN (kulit luar) Bola adalah...', ['4 x π x r^2', '2 x π x r', 'π x r^2 x t', '4/3 x π x r^3'], 0, 'Setara dengan 4 kali luas lingkaran (4 x π r^2).', 'Empat kali pi r kuadrat.');
addQ(9, k9c5, 'Nilai Phi (π) pada rumus lingkaran adalah pendekatan dari angka...', ['3,14 atau 22/7', '3,5 atau 22/5', '1,5', '0'], 0, 'Tergantung jari-jarinya kelipatan 7 atau bukan.', 'Tiga koma satu empat.');
addQ(9, k9c5, 'Sebuah tabung memiliki jari-jari alas 7 cm dan tinggi 10 cm. Volume tabung adalah... (Gunakan π = 22/7)', ['154 cm3', '1540 cm3', '220 cm3', '70 cm3'], 1, 'V = 22/7 x 7 x 7 x 10 = 154 x 10 = 1540.', '154 dikalikan 10.');

const k9c6 = "Bab 6: Pengantar Trigonometri & Pemantapan Ujian";
addQ(9, k9c6, '(Trigonometri Dasar) Pada segitiga siku-siku, perbandingan antara "Sisi Depan Sudut" dibagi "Sisi Miring (Hipotenusa)" disebut nilai...', ['Cosinus (Cos)', 'Sinus (Sin)', 'Tangen (Tan)', 'Pythagoras'], 1, 'Rumus hafalan: SIN = DE-MI (Depan / Miring).', 'SINus.');
addQ(9, k9c6, '(Trigonometri Dasar) Perbandingan antara "Sisi Samping Sudut" dibagi "Sisi Miring" disebut...', ['Sinus (Sin)', 'Tangen (Tan)', 'Cosinus (Cos)', 'Secan'], 2, 'Rumus hafalan: COS = SA-MI (Samping / Miring).', 'COS (Samping Miring).');
addQ(9, k9c6, '(Trigonometri Dasar) Perbandingan antara "Sisi Depan Sudut" dibagi "Sisi Samping" (tanpa melibatkan sisi miring) disebut...', ['Sinus (Sin)', 'Cosinus (Cos)', 'Tangen (Tan)', 'Cotangen'], 2, 'Rumus hafalan: TAN = DE-SA (Depan / Samping).', 'TANgen.');
addQ(9, k9c6, '(Pemantapan Aljabar) Pemfaktoran dari selisih dua kuadrat: x^2 - 16 = 0 adalah...', ['(x-4)(x-4)', '(x+4)(x+4)', '(x - 4)(x + 4)', '(x - 8)(x + 2)'], 2, 'Rumus a^2 - b^2 = (a-b)(a+b). Akar dari 16 adalah 4.', '(x-4)(x+4).');
addQ(9, k9c6, '(Pemantapan Bangun Ruang) Luas permukaan sebuah kubus yang memiliki panjang rusuk 5 cm adalah...', ['125 cm2', '150 cm2', '25 cm2', '100 cm2'], 1, 'Kubus punya 6 sisi persegi. Luas total = 6 x (5x5) = 6 x 25 = 150 cm2.', 'Ada 6 sisi (6 dikali 25).');
addQ(9, k9c6, '(Pemantapan Aritmatika Sosial) Budi menabung Rp100.000 dengan bunga tunggal 10% setahun. Uang Budi setelah 1 tahun adalah...', ['Rp10.000', 'Rp90.000', 'Rp110.000', 'Rp200.000'], 2, 'Bunga = 10% x 100rb = 10rb. Total = 100rb + 10rb = 110rb.', 'Tambah 10% (10 ribu).');
addQ(9, k9c6, '(Pemantapan Peluang) Sebuah mata uang dan sebuah dadu dilempar bersamaan. Banyaknya anggota ruang sampel (titik yang mungkin muncul) adalah...', ['8', '12', '36', '6'], 1, 'Koin (2 sisi) x Dadu (6 sisi) = 2 x 6 = 12.', '2 dikali 6.');
addQ(9, k9c6, '(Pemantapan Statistika) Dalam sebuah kelas, rata-rata ulangan 10 siswa pria = 75. Rata-rata 10 siswa wanita = 85. Rata-rata kelas secara keseluruhan (gabungan) adalah...', ['70', '80', '90', '160'], 1, 'Karena jumlah pria dan wanita sama persis (masing-masing 10), rata-ratanya tepat di tengah: (75+85)/2 = 80.', 'Tengah-tengah antara 75 dan 85.');
addQ(9, k9c6, '(Pemantapan PLSV) Penyelesaian dari 2(x + 3) = 4x - 2 adalah...', ['x = 4', 'x = 3', 'x = -4', 'x = -3'], 0, '2x + 6 = 4x - 2 -> 6 + 2 = 4x - 2x -> 8 = 2x -> x = 4.', '2x + 6, pindah ruas.');
addQ(9, k9c6, '(Pemantapan Sudut) Besar sudut dalam sepihak pada dua garis sejajar yang dipotong garis lain berjumlah...', ['90 derajat', '360 derajat', '180 derajat', '0 derajat'], 2, 'Sudut dalam/luar sepihak bersifat suplementer (menambah jadi 180).', 'Garis Lurus (180).');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 200 questions for MATEMATIKA SMP (Kelas 7, 8, 9)!');
