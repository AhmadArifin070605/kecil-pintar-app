const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const questions = db.questionBank || [];
let idCounter = 1000; // to avoid collision just in case

function addQ(topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `matematika_sd3_${idCounter++}`,
    subject: 'MATEMATIKA',
    gradeLevel: 'SD',
    classLevel: 3,
    topic,
    questionText: qText,
    options,
    correctAnswerIndex: answerIdx,
    explanation: exp,
    hint
  });
}

// Bab 1: Bilangan Cacah sampai 1.000
const bab1 = "Bab 1: Bilangan Cacah sampai 1.000";
addQ(bab1, 'Lambang bilangan dari sembilan ratus empat puluh delapan adalah...', ['948', '984', '498', '849'], 0, '900 + 40 + 8 = 948.', 'Baca angka satu per satu.');
addQ(bab1, 'Nilai tempat angka 7 pada bilangan 735 adalah...', ['Satuan', 'Puluhan', 'Ratusan', 'Ribuan'], 2, 'Angka terdepan dari 3 digit adalah ratusan.', 'Paling depan sendiri.');
addQ(bab1, 'Bilangan yang tepat sebelum 800 adalah...', ['700', '799', '801', '798'], 1, '800 dikurangi 1 adalah 799.', 'Hitung mundur satu langkah.');
addQ(bab1, 'Manakah yang lebih kecil antara 543 dan 453?', ['543', '453', 'Keduanya sama', 'Tidak bisa dibandingkan'], 1, 'Angka ratusan 4 lebih kecil dari 5.', 'Bandingkan angka paling kiri.');
addQ(bab1, '5 ratusan + 3 puluhan + 9 satuan = ...', ['359', '935', '593', '539'], 3, 'Langsung digabungkan menjadi 539.', 'Susun berurutan.');
addQ(bab1, 'Urutkan dari yang terbesar: 420, 610, 580', ['420, 580, 610', '610, 580, 420', '610, 420, 580', '580, 610, 420'], 1, '610 lalu 580 lalu 420.', 'Cari yang kepalanya paling besar.');
addQ(bab1, 'Bilangan 602 dibaca...', ['Enam nol dua', 'Enam ratus dua', 'Enam ratus dua puluh', 'Enam dua'], 1, '600 + 2 = enam ratus dua.', 'Tidak ada puluhan.');
addQ(bab1, 'Angka puluhan pada 891 adalah...', ['8', '9', '1', '0'], 1, 'Di tengah adalah posisi puluhan, yaitu 9.', 'Posisinya di tengah.');
addQ(bab1, 'Angka manakah yang genap?', ['733', '451', '904', '199'], 2, 'Angka yang ekornya 0, 2, 4, 6, 8 adalah genap.', 'Lihat angka belakangnya.');
addQ(bab1, '299 + 1 = ...', ['200', '300', '290', '400'], 1, 'Setelah 299 adalah 300.', 'Ganti ke ratusan berikutnya.');

// Bab 2: Penjumlahan dan Pengurangan
const bab2 = "Bab 2: Penjumlahan dan Pengurangan";
addQ(bab2, '350 + 240 = ...', ['590', '500', '600', '580'], 0, '300+200=500, 50+40=90. Total 590.', 'Jumlahkan depan dengan depan, belakang dengan belakang.');
addQ(bab2, 'Berapakah 850 - 320?', ['500', '520', '530', '430'], 2, '800-300=500, 50-20=30. Hasilnya 530.', 'Pengurangan biasa tanpa meminjam.');
addQ(bab2, '215 + 185 = ...', ['300', '400', '390', '410'], 1, '15 + 85 = 100, lalu 200+100+100 = 400.', 'Ada teknik menyimpan.');
addQ(bab2, '400 - 125 = ...', ['375', '275', '325', '225'], 1, 'Gunakan teknik meminjam dari ratusan.', 'Pinjam dari angka depannya.');
addQ(bab2, 'Ibu punya uang 500 rupiah. Membeli sayur 250 rupiah. Sisa?', ['150', '200', '250', '300'], 2, '500 - 250 = 250.', 'Setengahnya.');
addQ(bab2, 'Andi memiliki 345 kelereng, lalu Budi memberinya 155 kelereng. Totalnya?', ['400', '500', '490', '510'], 1, '345 + 155 = 500.', 'Tambahkan semuanya.');
addQ(bab2, '100 + 200 - 50 = ...', ['200', '250', '300', '350'], 1, '100+200 = 300, lalu 300-50 = 250.', 'Operasi campuran, kerjakan dari kiri.');
addQ(bab2, '550 - 150 + 100 = ...', ['300', '400', '500', '600'], 2, '550-150 = 400, lalu + 100 = 500.', 'Dari kiri ke kanan.');
addQ(bab2, 'Hasil dari 128 + 22 = ...', ['140', '148', '150', '160'], 2, '128+2=130, 130+20=150.', 'Simpan sepuluhannya.');
addQ(bab2, '900 - 899 = ...', ['1', '10', '100', '0'], 0, 'Selisih angka yang berurutan adalah 1.', 'Sangat dekat.');

// Bab 3: Perkalian dan Pembagian
const bab3 = "Bab 3: Perkalian dan Pembagian";
addQ(bab3, '7 x 8 = ...', ['54', '56', '64', '72'], 1, 'Perkalian 7 dan 8 menghasilkan 56.', 'Ingat 5-6-7-8 (56 = 7x8).');
addQ(bab3, 'Ada 6 kotak, tiap kotak isi 9 donat. Total donat?', ['45', '54', '60', '63'], 1, '6 x 9 = 54.', 'Perkalian 9.');
addQ(bab3, '45 : 5 = ...', ['6', '7', '8', '9'], 3, '5 x 9 = 45, jadi 45 dibagi 5 adalah 9.', 'Hafal perkalian 5.');
addQ(bab3, 'Ibu membagikan 32 permen kepada 4 anak. Masing-masing dapat?', ['6', '7', '8', '9'], 2, '32 dibagi 4 adalah 8.', '4 dikali berapa hasilnya 32?');
addQ(bab3, '10 x 10 = ...', ['10', '100', '1000', '0'], 1, 'Sepuluh dikali sepuluh adalah seratus.', 'Nolnya jadi ada dua.');
addQ(bab3, 'Berapa 0 x 99?', ['0', '99', '1', '9'], 0, 'Bilangan berapapun dikali nol hasilnya nol.', 'Nol menghabiskan semuanya.');
addQ(bab3, '64 : 8 = ...', ['6', '7', '8', '9'], 2, 'Karena 8 x 8 = 64.', 'Angka kembarnya.');
addQ(bab3, 'Hubungan perkalian dan pembagian: jika 4x5=20, maka...', ['20+5=25', '20-5=15', '20:5=4', '5:4=20'], 2, 'Pembagian adalah kebalikan dari perkalian.', 'Diputar ke belakang.');
addQ(bab3, 'Paman membeli 3 lusin telur. 1 lusin = 12. Berapa total telur?', ['24', '30', '36', '42'], 2, '3 x 12 = 36.', 'Tambahkan 12 tiga kali.');
addQ(bab3, '21 : 7 = ...', ['3', '4', '5', '6'], 0, 'Karena 3 x 7 = 21.', 'Hafalan kali 7.');

// Bab 4: Pengukuran (Panjang, Berat, dan Waktu)
const bab4 = "Bab 4: Pengukuran (Panjang, Berat, dan Waktu)";
addQ(bab4, '1 kilometer = ... meter', ['10', '100', '1000', '10000'], 2, 'Kilo berarti seribu, jadi 1 km = 1000 meter.', 'Ingat angka ribuan.');
addQ(bab4, '3 kg = ... gram', ['30', '300', '3000', '30000'], 2, '1 kg = 1000 gram. Jadi 3 kg = 3000 gram.', 'Sama seperti meter.');
addQ(bab4, '1 ons = ... gram', ['10', '100', '1000', '1'], 1, 'Satu ons (hektogram) setara dengan 100 gram di Indonesia.', 'Ratusan.');
addQ(bab4, '1 jam = ... menit', ['30', '45', '60', '100'], 2, 'Satu jam penuh terdiri dari 60 menit.', 'Lihat jam dinding.');
addQ(bab4, 'Andi berlari 2 kilometer. Sama dengan berapa meter?', ['20 m', '200 m', '2000 m', '20000 m'], 2, '2 x 1000 = 2000 m.', 'Kalikan seribu.');
addQ(bab4, 'Jarum panjang pada jam dinding menunjuk ke angka 3. Artinya lewat berapa menit?', ['3 menit', '10 menit', '15 menit', '30 menit'], 2, 'Setiap jarak antar angka = 5 menit. 3 x 5 = 15 menit.', 'Kalikan dengan 5.');
addQ(bab4, 'Pukul setengah dua siang ditulis...', ['01:30', '13:30', '02:30', '14:30'], 1, 'Siang hari setelah jam 12 ditambah 12. Jam 1 = 13. Setengah = 30 menit.', 'Gunakan format 24 jam.');
addQ(bab4, '5 m + 200 cm = ... cm', ['205', '250', '520', '700'], 3, '5 m = 500 cm. 500 + 200 = 700 cm.', 'Samakan satuannya dulu.');
addQ(bab4, 'Ibu menimbang gula 2 kg dan tepung 500 gram. Total berat dalam gram?', ['250', '700', '2500', '502'], 2, '2 kg = 2000 gram. 2000 + 500 = 2500 gram.', 'Jadikan gram semuanya.');
addQ(bab4, 'Ikan direbus 1 jam 10 menit. Total menitnya?', ['60', '70', '110', '100'], 1, '1 jam = 60 menit. 60 + 10 = 70 menit.', 'Tambahkan saja.');

// Bab 5: Pecahan Sederhana
const bab5 = "Bab 5: Pecahan Sederhana";
addQ(bab5, 'Semangka dibagi 3, dimakan 1 bagian. Nilai yang dimakan adalah...', ['1/2', '1/3', '1/4', '3/1'], 1, '1 dari 3 = 1/3.', 'Angka pembaginya di bawah.');
addQ(bab5, 'Pecahan 2/4 sama besar dengan...', ['1/2', '1/3', '2/3', '3/4'], 0, 'Dua dari empat bagian sama dengan satu dari dua bagian (setengah).', 'Pecahan senilai, bagi 2 atas dan bawah.');
addQ(bab5, 'Mana yang lebih besar, 1/4 atau 3/4?', ['1/4', '3/4', 'Sama besar', 'Tidak tahu'], 1, 'Jika penyebut sama, pembilang besar artinya lebih besar.', 'Bawahnya sudah sama, lihat angka atas.');
addQ(bab5, 'Pecahan yang senilai dengan 1/3 adalah...', ['2/3', '2/6', '3/6', '1/6'], 1, 'Kalikan atas dan bawah dengan 2, menjadi 2/6.', 'Dikali angka yang sama.');
addQ(bab5, 'Lambang pecahan lima per delapan adalah...', ['5/8', '8/5', '5+8', '5-8'], 0, 'Lima di atas, delapan di bawah.', 'Sesuai urutan bicaranya.');
addQ(bab5, 'Pecahan 1/2, 1/3, 1/4. Manakah yang nilainya paling kecil?', ['1/2', '1/3', '1/4', 'Semua sama'], 2, 'Makin besar angka penyebut (dibagi ke lebih banyak orang), makin kecil bagiannya.', 'Potongannya paling tipis.');
addQ(bab5, '3/5 + 1/5 = ...', ['4/10', '4/5', '2/5', '3/25'], 1, 'Penyebut sudah sama (5), tinggal tambahkan pembilangnya (3+1 = 4).', 'Bawahnya tetap, atasnya ditambah.');
addQ(bab5, 'Angka 7 pada pecahan 4/7 disebut...', ['Pembilang', 'Penyebut', 'Pembagi', 'Total'], 1, 'Angka di bawah garis pecahan disebut penyebut.', 'Yang menyebutkan bagian.');
addQ(bab5, 'Jika kue dibagi 8 potong, lalu 8 potongnya dimakan semua, pecahannya...', ['8/8', '0/8', '1/8', '10/8'], 0, 'Delapan dari delapan, atau sama dengan 1 utuh.', 'Angka atas dan bawah sama.');
addQ(bab5, 'Mana yang lebih kecil, 2/5 atau 4/5?', ['2/5', '4/5', 'Sama saja', '5/5'], 0, '2 potong lebih sedikit dari 4 potong.', 'Penyebutnya sama.');

// Bab 6: Keliling dan Luas Bangun Datar
const bab6 = "Bab 6: Keliling dan Luas Bangun Datar";
addQ(bab6, 'Menghitung pinggiran sebuah lapangan sama dengan menghitung...', ['Luas', 'Keliling', 'Volume', 'Berat'], 1, 'Panjang garis batas luar disebut keliling.', 'Garis luar keliling lapangan.');
addQ(bab6, 'Keliling persegi dengan panjang sisi 5 cm adalah...', ['10 cm', '15 cm', '20 cm', '25 cm'], 2, 'K = 4 x sisi = 4 x 5 = 20.', 'Tambahkan 5 sebanyak 4 kali.');
addQ(bab6, 'Persegi panjang punya sisi panjang 6 dan lebar 4. Kelilingnya?', ['10', '20', '24', '12'], 1, '2 x (p + l) = 2 x (6 + 4) = 20.', 'Tambahkan semua sisinya: 6+4+6+4.');
addQ(bab6, 'Segitiga sama sisi berukuran 3 cm tiap sisinya. Kelilingnya?', ['6 cm', '9 cm', '12 cm', '3 cm'], 1, 'Segitiga punya 3 sisi. 3 x 3 cm = 9 cm.', '3 sisi sama panjang.');
addQ(bab6, 'Luas persegi panjang yang panjangnya 5 dan lebar 3 adalah...', ['8', '15', '16', '30'], 1, 'Luas = p x l = 5 x 3 = 15.', 'Dikali bukan ditambah.');
addQ(bab6, 'Satuan keliling menggunakan panjang (cm), satuan luas menggunakan...', ['cm', 'gram', 'cm persegi', 'liter'], 2, 'Luas (dua dimensi) menggunakan persegi (pangkat dua).', 'Ada "persegi"-nya.');
addQ(bab6, 'Keliling bangun yang diukur dengan petak satuan, maka dihitung...', ['Petak dalamnya', 'Garis pinggir luarnya', 'Semua kotaknya', 'Warna kotaknya'], 1, 'Keliling hanya fokus di batas luar.', 'Tepi tepinya saja.');
addQ(bab6, 'Luas bangun berbentuk petak, maka dihitung...', ['Jumlah kotak seluruhnya', 'Panjang tepinya', 'Ujungnya', 'Kosong'], 0, 'Luas adalah area seluruhnya, jadi hitung kotak di dalam.', 'Hitung dalamnya.');
addQ(bab6, 'Persegi sisinya 4 cm. Kelilingnya 16 cm. Luasnya...', ['8', '16', '20', '12'], 1, 'Luas = s x s = 4 x 4 = 16.', 'Kebetulan angkanya sama.');
addQ(bab6, 'Segitiga dengan sisi 5, 5, dan 8. Kelilingnya?', ['18', '25', '40', '10'], 0, 'Tinggal tambahkan: 5+5+8 = 18.', 'Jumlahkan semua sisi luar.');

// Bab 7: Unsur-Unsur Bangun Datar
const bab7 = "Bab 7: Unsur-Unsur Bangun Datar";
addQ(bab7, 'Bangun yang memiliki 4 sisi dan 4 sudut siku-siku adalah...', ['Segitiga', 'Persegi / Persegi panjang', 'Lingkaran', 'Layang-layang'], 1, 'Siku-siku adalah ciri utama persegi dan persegi panjang.', 'Bentuknya kotak tegak.');
addQ(bab7, 'Sudut siku-siku besarnya persis sebesar...', ['45 derajat', '90 derajat', '180 derajat', '0 derajat'], 1, 'Sudut tegak lurus (siku-siku) selalu 90 derajat.', 'Membentuk huruf L.');
addQ(bab7, 'Sudut yang lebih kecil dari siku-siku disebut sudut...', ['Tumpul', 'Lurus', 'Lancip', 'Kotak'], 2, 'Seperti ujung pensil yang tajam/lancip.', 'Lebih sempit.');
addQ(bab7, 'Sudut yang lebih besar dari siku-siku disebut sudut...', ['Lancip', 'Tumpul', 'Lurus', 'Bulat'], 1, 'Sudut yang lebar atau mekar disebut tumpul.', 'Kurang tajam.');
addQ(bab7, 'Segitiga yang salah satu sudutnya 90 derajat disebut...', ['Segitiga sama sisi', 'Segitiga siku-siku', 'Segitiga tumpul', 'Segitiga lancip'], 1, 'Ada sudut siku-sikunya.', 'Bentuknya seperti sudut ruangan.');
addQ(bab7, 'Ujung meja biasanya membentuk sudut...', ['Lancip', 'Siku-siku', 'Tumpul', 'Bulat'], 1, 'Meja persegi panjang memiliki sudut siku-siku di ujungnya.', 'Tegak lurus bentuk huruf L.');
addQ(bab7, 'Banyak sudut pada segi enam adalah...', ['4', '5', '6', '7'], 2, 'Segi enam beraturan memiliki 6 sisi dan 6 sudut.', 'Sesuai namanya.');
addQ(bab7, 'Lingkaran memiliki titik sudut sebanyak...', ['0', '1', '2', 'Banyak'], 0, 'Lingkaran tidak bersudut karena kurvanya melengkung penuh.', 'Tidak ada sudut yang tajam.');
addQ(bab7, 'Bangun jajar genjang memiliki sepasang sudut lancip dan sepasang sudut...', ['Siku-siku', 'Tumpul', 'Lurus', 'Kosong'], 1, 'Dua lancip dan dua tumpul berhadapan.', 'Bentuknya miring.');
addQ(bab7, 'Garis pinggir pada bangun datar disebut...', ['Titik', 'Sudut', 'Sisi', 'Pusat'], 2, 'Garis-garis yang membentuk batas bangun datar adalah sisinya.', 'Garis luarnya.');

// Bab 8: Penyajian Data
const bab8 = "Bab 8: Penyajian Data";
addQ(bab8, 'Daftar bergaris yang berisi baris dan kolom untuk mencatat data disebut...', ['Piktogram', 'Diagram Batang', 'Tabel', 'Grafik Lingkaran'], 2, 'Tabel merupakan kotak bergaris baris dan kolom.', 'Ada kotak-kotaknya.');
addQ(bab8, 'Diagram yang menyajikan data menggunakan gambar lambang disebut...', ['Piktogram', 'Tabel', 'Diagram garis', 'Diagram batang'], 0, 'Piktogram atau diagram gambar.', 'Pict=gambar.');
addQ(bab8, 'Diagram yang menggunakan balok/kotak memanjang adalah...', ['Diagram batang', 'Diagram lingkaran', 'Piktogram', 'Tabel'], 0, 'Disebut batang karena bentuknya menyerupai batang tegak/tidur.', 'Bentuknya lurus seperti tiang.');
addQ(bab8, 'Jika 1 gambar buku mewakili 5 orang, maka 4 gambar buku mewakili...', ['4 orang', '5 orang', '20 orang', '45 orang'], 2, '4 x 5 = 20.', 'Kali saja.');
addQ(bab8, 'Pada diagram batang, batang paling tinggi menunjukkan data yang...', ['Paling sedikit', 'Paling banyak', 'Tidak ada', 'Salah'], 1, 'Semakin tinggi batang, semakin banyak nilainya.', 'Seperti gedung paling tinggi.');
addQ(bab8, 'Data warna mobil: Merah (10), Biru (5), Putih (15). Mobil paling banyak berwarna...', ['Merah', 'Biru', 'Putih', 'Kuning'], 2, '15 adalah nilai terbesar.', 'Cari angka paling besar.');
addQ(bab8, 'Tujuan penyajian data adalah...', ['Agar sulit dibaca', 'Agar mudah dimengerti', 'Agar bagus dipandang', 'Agar banyak tugas'], 1, 'Data divisualisasikan agar pembaca langsung paham maksudnya.', 'Biar gampang dibaca.');
addQ(bab8, 'Mencatat data hasil pemilihan ketua kelas paling mudah menggunakan...', ['Tally / Turus', 'Diagram lingkaran', 'Meteran', 'Timbangan'], 0, 'Turus sangat efektif untuk mencatat secara langsung.', 'Garis 4 dicoret 1.');
addQ(bab8, 'Di tabel nilai: 70(5 orang), 80(10 orang), 90(2 orang). Yang dapat 80 ada berapa?', ['2', '5', '80', '10'], 3, 'Tabel menunjukkan pasangan Nilai dan Jumlah Siswa.', 'Lihat pasangannya.');
addQ(bab8, 'Total siswa di tabel tadi (5+10+2) adalah...', ['17', '15', '20', '10'], 0, '5 + 10 + 2 = 17.', 'Jumlahkan semua kolom orang.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 questions for Kelas 3 Matematika!');
