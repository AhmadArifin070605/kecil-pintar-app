const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const questions = db.questionBank || [];
let idCounter = 2000; // to avoid collision just in case

function addQ(topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `matematika_sd4_${idCounter++}`,
    subject: 'MATEMATIKA',
    gradeLevel: 'SD',
    classLevel: 4,
    topic,
    questionText: qText,
    options,
    correctAnswerIndex: answerIdx,
    explanation: exp,
    hint
  });
}

// Bab 1: Bilangan Cacah sampai 10.000
const bab1 = "Bab 1: Bilangan Cacah sampai 10.000";
addQ(bab1, 'Lambang bilangan delapan ribu tiga ratus dua belas adalah...', ['8312', '80312', '8132', '8231'], 0, '8000 + 300 + 12 = 8312.', 'Perhatikan ribuannya.');
addQ(bab1, 'Nilai tempat angka 5 pada bilangan 6.540 adalah...', ['Ribuan', 'Ratusan', 'Puluhan', 'Satuan'], 1, 'Angka ke-2 dari depan adalah ratusan.', 'Letaknya setelah ribuan.');
addQ(bab1, '4.250 ... 4.520. Tanda yang tepat adalah...', ['>', '<', '=', '+'], 1, '4.250 lebih kecil dari 4.520.', 'Bandingkan ratusannya.');
addQ(bab1, '7.000 + 300 + 50 + 9 = ...', ['7359', '7539', '7935', '70359'], 0, 'Tinggal digabungkan berurutan 7359.', 'Ribuan, ratusan, puluhan, satuan.');
addQ(bab1, 'Urutkan dari terkecil: 2.100, 1.950, 2.050!', ['1.950, 2.050, 2.100', '2.100, 2.050, 1.950', '1.950, 2.100, 2.050', '2.050, 1.950, 2.100'], 0, '1.950 adalah yang terkecil, disusul 2.050.', 'Cari ribuan terkecil dulu.');
addQ(bab1, 'Angka ribuan pada 9.045 adalah...', ['9', '0', '4', '5'], 0, 'Angka terdepan adalah ribuan, yaitu 9.', 'Paling kiri.');
addQ(bab1, 'Bilangan antara 3.499 dan 3.501 adalah...', ['3.498', '3.500', '3.502', '3.590'], 1, 'Sesudah 3.499 adalah 3.500.', 'Ditambah 1.');
addQ(bab1, 'Dua ribu empat ditulis...', ['2400', '2040', '2004', '20004'], 2, '2 ribu dan 4 satuan, puluhannya 0 dan ratusannya 0.', 'Jangan tertukar dengan 2400.');
addQ(bab1, '6.000 - 1 = ...', ['5.999', '5.000', '5.900', '6.001'], 0, 'Satu angka sebelum 6.000 adalah 5.999.', 'Mundur satu langkah.');
addQ(bab1, '4.500 dibaca...', ['Empat ribu lima', 'Empat ratus lima puluh', 'Empat ribu lima ratus', 'Empat lima nol nol'], 2, '4000 (empat ribu) dan 500 (lima ratus).', 'Tidak ada puluhan dan satuan.');

// Bab 2: KPK dan FPB
const bab2 = "Bab 2: KPK dan FPB";
addQ(bab2, 'Kelipatan dari 4 adalah...', ['2,4,6,8', '4,8,12,16', '1,2,4', '4,5,6,7'], 1, 'Kelipatan didapat dari perkalian: 4x1=4, 4x2=8, dst.', 'Tabel perkalian 4.');
addQ(bab2, 'Faktor dari bilangan 10 adalah...', ['10, 20, 30', '1, 2, 5, 10', '2, 5', '1, 10'], 1, '10 bisa dibagi habis oleh 1, 2, 5, dan 10.', 'Angka yang bisa membagi 10 sampai habis.');
addQ(bab2, 'FPB dari 8 dan 12 adalah...', ['4', '2', '24', '8'], 0, 'Faktor persekutuan terbesar yang bisa membagi 8 dan 12 adalah 4.', 'Cari pembagi bersama terbesar.');
addQ(bab2, 'KPK dari 3 dan 4 adalah...', ['7', '1', '12', '24'], 2, 'Kelipatan terkecil yang sama adalah 12.', 'Cari perkalian 3 dan 4 yang hasilnya sama.');
addQ(bab2, 'Budi berenang tiap 2 hari, Andi tiap 3 hari. Mereka berenang bersama tiap ... hari sekali.', ['5', '6', '2', '3'], 1, 'Cari KPK dari 2 dan 3, yaitu 6.', 'Cari KPK-nya.');
addQ(bab2, 'FPB dari 15 dan 20 adalah...', ['5', '10', '60', '3'], 0, 'Angka terbesar yang bisa membagi 15 dan 20 adalah 5.', 'Berakhiran 5 atau 0.');
addQ(bab2, 'Lampu merah menyala tiap 4 detik, hijau tiap 6 detik. Menyala bersama tiap ... detik.', ['10', '2', '12', '24'], 2, 'KPK dari 4 dan 6 adalah 12.', 'Kelipatan terkecil.');
addQ(bab2, 'Bilangan prima pertama adalah...', ['1', '2', '3', '4'], 1, 'Bilangan prima dimulai dari 2, 3, 5, 7...', 'Angka 1 bukan bilangan prima.');
addQ(bab2, 'Faktorisasi prima dari 12 adalah...', ['2 x 6', '4 x 3', '2 x 2 x 3', '2 x 3'], 2, '12 dibagi 2 jadi 6, dibagi 2 jadi 3.', 'Semua faktornya harus prima.');
addQ(bab2, 'KPK dari 10 dan 15 adalah...', ['5', '30', '150', '25'], 1, 'Kelipatan 10: 10,20,30. Kelipatan 15: 15,30. KPK=30.', 'Mana yang sama pertama kali?');

// Bab 3: Pecahan
const bab3 = "Bab 3: Pecahan";
addQ(bab3, 'Pecahan yang senilai dengan 1/2 adalah...', ['1/4', '2/4', '3/4', '2/3'], 1, '1/2 jika dikali 2 atas bawah menjadi 2/4.', 'Bagi 2 bagian jadi 4 bagian.');
addQ(bab3, 'Bentuk paling sederhana dari 4/8 adalah...', ['1/2', '2/4', '1/4', '1/8'], 0, 'Bagi pembilang dan penyebut dengan 4 (FPB-nya).', 'Bagi sampai tidak bisa dibagi lagi.');
addQ(bab3, '2/5 + 1/5 = ...', ['3/10', '3/5', '2/25', '3/25'], 1, 'Penyebut sama, tinggal tambahkan pembilang (2+1 = 3).', 'Bawahnya tetap sama.');
addQ(bab3, '4/7 - 2/7 = ...', ['2/0', '2/7', '6/7', '2/14'], 1, 'Penyebut sama, tinggal kurangi pembilang (4-2 = 2).', 'Bawahnya tetap sama.');
addQ(bab3, 'Mana yang lebih besar, 3/8 atau 5/8?', ['3/8', '5/8', 'Sama besar', 'Tidak tahu'], 1, 'Penyebut sama, angka pembilang yang besar bernilai lebih besar.', 'Lihat angka atas.');
addQ(bab3, 'Pecahan desimal dari 1/10 adalah...', ['0,1', '0,01', '1,0', '1,1'], 0, 'Satu dibagi sepuluh adalah 0,1.', 'Satu angka di belakang koma.');
addQ(bab3, 'Bentuk persen dari 50/100 adalah...', ['5%', '50%', '500%', '0,5%'], 1, 'Persen artinya per seratus. Jadi 50/100 = 50%.', 'Sama angkanya.');
addQ(bab3, '0,5 sama nilainya dengan pecahan...', ['1/5', '1/2', '1/10', '5/1'], 1, '0,5 = 5/10, disederhanakan menjadi 1/2.', 'Setengah.');
addQ(bab3, 'Ibu punya 1 kue dibagi 4. Adik makan 1, sisa pecahan kuenya?', ['1/4', '2/4', '3/4', '4/4'], 2, '4/4 dikurangi 1/4 = 3/4.', 'Empat kurangi satu.');
addQ(bab3, 'Pecahan senilai untuk 2/3 adalah...', ['4/6', '3/4', '1/3', '4/5'], 0, 'Dikali 2 atas bawah = 4/6.', 'Kali angka yang sama.');

// Bab 4: Pengukuran Luas dan Volume
const bab4 = "Bab 4: Pengukuran Luas dan Volume";
addQ(bab4, 'Untuk menutupi seluruh permukaan meja, kita sedang menghitung...', ['Keliling', 'Luas', 'Volume', 'Berat'], 1, 'Area permukaan disebut luas.', 'Bukan panjang garis luarnya.');
addQ(bab4, 'Luas persegi panjang yang panjangnya 8 cm dan lebar 5 cm adalah...', ['13', '26', '40', '3'], 2, 'L = p x l = 8 x 5 = 40 cm persegi.', 'Kalikan panjang dan lebar.');
addQ(bab4, 'Luas persegi dengan sisi 6 cm adalah...', ['12', '24', '36', '6'], 2, 'L = s x s = 6 x 6 = 36.', 'Kalikan angkanya sendiri.');
addQ(bab4, 'Banyak kubus satuan yang menyusun sebuah ruang disebut...', ['Keliling', 'Luas', 'Volume', 'Panjang'], 2, 'Ruang/isi dihitung sebagai volume.', 'Isinya bangun ruang.');
addQ(bab4, 'Jika sebuah kotak diisi dengan 12 kubus kecil hingga penuh, volumenya adalah...', ['12 kubus satuan', '6 kubus satuan', '24 kubus satuan', '4 kubus satuan'], 0, 'Jumlah kubus yang mengisi penuh = volume.', 'Hitung jumlah isinya.');
addQ(bab4, 'Satuan luas biasanya ditandai dengan angka kecil di atas huruf (persegi), yaitu angka...', ['1', '2', '3', '0'], 1, 'Contoh cm^2 (cm persegi).', 'Pangkat dua.');
addQ(bab4, 'Satuan volume ditandai dengan kata kubik (pangkat...)', ['2', '3', '4', '1'], 1, 'Volume punya 3 dimensi, jadi dipangkatkan 3 (kubik).', 'Pangkat tiga.');
addQ(bab4, 'Kamar berukuran 3 m x 3 m. Luas kamarnya...', ['6 m persegi', '9 m persegi', '12 m persegi', '3 m persegi'], 1, '3 x 3 = 9.', 'Kalikan ukurannya.');
addQ(bab4, 'Kotak susu panjangnya 4, lebar 2, tinggi 3. Volume?', ['9', '14', '24', '12'], 2, 'Volume balok = p x l x t = 4 x 2 x 3 = 24.', 'Kalikan ketiganya.');
addQ(bab4, 'Luas buku 150 cm persegi. Sampul harus berukuran ...', ['100 cm persegi', 'Minimal 150 cm persegi', '50 cm persegi', '0'], 1, 'Supaya menutupi, luas sampul minimal harus sama besar.', 'Biar muat.');

// Bab 5: Bangun Datar
const bab5 = "Bab 5: Bangun Datar";
addQ(bab5, 'Segi banyak beraturan memiliki sifat...', ['Sisinya beda-beda', 'Sisi sama panjang, sudut sama besar', 'Tidak punya sudut', 'Berbentuk lengkung'], 1, 'Beraturan artinya semua serba sama (sisi dan sudut).', 'Serba sama.');
addQ(bab5, 'Mana yang BUKAN segi banyak?', ['Segitiga', 'Persegi', 'Lingkaran', 'Jajar genjang'], 2, 'Lingkaran tidak memiliki sisi lurus, segi banyak butuh sisi lurus.', 'Bentuknya melengkung penuh.');
addQ(bab5, 'Segitiga sama sisi termasuk bangun segi banyak...', ['Tidak beraturan', 'Beraturan', 'Bebas', 'Melengkung'], 1, 'Karena ketiga sisinya sama panjang.', 'Sama panjang sisinya.');
addQ(bab5, 'Trapesium siku-siku memiliki sudut...', ['90 derajat', 'Lebih 90 derajat', 'Kurang 90 derajat', 'Semua sama'], 0, 'Trapesium siku-siku punya ciri sudut 90 derajat.', 'Membentuk huruf L.');
addQ(bab5, 'Bangun datar yang memiliki 5 sisi disebut...', ['Segitiga', 'Segi empat', 'Segi lima (Pentagon)', 'Segi enam'], 2, 'Disebut segi lima.', 'Pentagon.');
addQ(bab5, 'Keliling persegi panjang rumusnya...', ['p x l', '2 x (p + l)', '4 x sisi', 'p - l'], 1, 'Tambahkan semua sisinya.', 'Panjang ada dua, lebar ada dua.');
addQ(bab5, 'Dua segitiga siku-siku yang sama persis jika disatukan membentuk...', ['Persegi panjang', 'Lingkaran', 'Tabung', 'Bola'], 0, 'Disatukan pada sisi miringnya akan menjadi persegi panjang.', 'Tutup menjadi kotak.');
addQ(bab5, 'Luas gabungan = Luas persegi + Luas ...', ['Segitiga', 'Lingkaran', 'Bangun datar lainnya', 'Semua benar'], 3, 'Tergantung bangun pembentuknya.', 'Sesuai gambarnya.');
addQ(bab5, 'Bangun datar gabungan dihitung kelilingnya dengan cara menjumlahkan...', ['Sisi bagian dalam', 'Semua sisi terluarnya', 'Seluruh sudutnya', 'Setengah sisinya'], 1, 'Keliling hanya menghitung pagar luarnya saja.', 'Batas terluarnya saja.');
addQ(bab5, 'Layang-layang memiliki dua pasang sisi yang...', ['Semua sama panjang', 'Sama panjang yang berdekatan', 'Sama panjang yang berhadapan', 'Beda semua'], 1, 'Layang-layang sisi atas dan atas sama, sisi bawah dan bawah sama panjang.', 'Pernah main layangan?');

// Bab 6: Piktogram dan Diagram Batang
const bab6 = "Bab 6: Piktogram dan Diagram Batang";
addQ(bab6, 'Satu lambang matahari mewakili 10 buku. Jika ada 4 lambang, artinya...', ['4', '14', '40', '400'], 2, '4 x 10 = 40 buku.', 'Kalikan jumlahnya.');
addQ(bab6, 'Diagram batang vertikal, bentuk batangnya tegak lurus ke...', ['Samping', 'Atas', 'Bawah', 'Melingkar'], 1, 'Vertikal berarti naik ke atas.', 'Berdiri.');
addQ(bab6, 'Sumbu mendatar pada diagram batang biasanya berisi...', ['Jumlah / Angka', 'Kategori / Nama benda', 'Judul', 'Simbol'], 1, 'Sumbu mendatar (X) untuk jenis, sumbu tegak (Y) untuk angka/jumlah.', 'Jenis datanya.');
addQ(bab6, 'Kegiatan memisahkan data berdasar kelompok disebut...', ['Menggambar', 'Menyortir', 'Menyimpan', 'Membuang'], 1, 'Menyortir (mengelompokkan) data.', 'Seperti memisahkan surat.');
addQ(bab6, 'Di diagram: Budi 5, Ani 8, Cici 3. Siapa yang punya data tertinggi?', ['Budi', 'Ani', 'Cici', 'Tidak tahu'], 1, 'Ani mendapat angka paling besar (8).', 'Cari tiang tertinggi.');
addQ(bab6, 'Berapa total nilai ketiganya? (Budi 5, Ani 8, Cici 3)', ['13', '15', '16', '18'], 2, '5 + 8 + 3 = 16.', 'Tambahkan ketiganya.');
addQ(bab6, 'Selisih data Ani (8) dan Cici (3) adalah...', ['3', '5', '8', '11'], 1, '8 - 3 = 5.', 'Kurangkan nilai mereka.');
addQ(bab6, 'Jika 1/2 gambar senyum = 1 orang. Maka 1 gambar utuh = ...', ['1', '2', '3', '0.5'], 1, 'Setengahnya bernilai 1, maka utuhnya bernilai 2.', 'Utuh adalah dua kali setengah.');
addQ(bab6, 'Piktogram sering disebut juga...', ['Diagram Gambar', 'Diagram Batang', 'Diagram Lingkaran', 'Tabel'], 0, 'Pikto berasal dari kata picture yang artinya gambar.', 'Sesuai namanya.');
addQ(bab6, 'Agar mudah dibaca, setiap jarak angka pada sumbu tegak harus...', ['Berbeda-beda', 'Sama besar', 'Tidak ada', 'Miring'], 1, 'Skala jarak pada diagram harus konsisten/sama rata.', 'Biar tidak menipu.');

// Bab 7: Bilangan Bulat
const bab7 = "Bab 7: Bilangan Bulat";
addQ(bab7, 'Bilangan yang lebih kecil dari 0 disebut bilangan bulat...', ['Positif', 'Negatif', 'Cacah', 'Asli'], 1, 'Bilangan dengan tanda minus (-) disebut negatif.', 'Di bawah nol.');
addQ(bab7, 'Lawan dari bilangan 5 adalah...', ['-5', '1/5', '0', '50'], 0, 'Lawan dari positif adalah negatif dengan angka yang sama.', 'Beda tandanya saja.');
addQ(bab7, 'Suhu 5 derajat di bawah nol ditulis...', ['+5', '0.5', '-5', '50'], 2, 'Di bawah nol ditulis menggunakan tanda negatif (-).', 'Sangat dingin.');
addQ(bab7, 'Mana yang lebih besar, -3 atau 2?', ['-3', '2', 'Sama besar', 'Tidak tahu'], 1, 'Bilangan positif (2) selalu lebih besar dari bilangan negatif (-3).', 'Positif pasti lebih besar.');
addQ(bab7, 'Pada garis bilangan, angka semakin ke kanan semakin...', ['Kecil', 'Besar', 'Sama', 'Hilang'], 1, 'Kanan = besar, Kiri = kecil.', 'Ingat arah tangan kanan.');
addQ(bab7, 'Urutkan dari terkecil: -2, 1, -5, 0', ['-5, -2, 0, 1', '-2, -5, 0, 1', '1, 0, -2, -5', '0, 1, -2, -5'], 0, 'Negatif terbesar (-5) nilainya paling kecil, diikuti -2, 0, 1.', 'Makin ke kiri, makin kecil.');
addQ(bab7, '-10 ... -5. Tanda yang tepat adalah...', ['>', '<', '=', '+'], 1, '-10 lebih kecil (lebih ke kiri) dari -5.', 'Hutang lebih banyak.');
addQ(bab7, '3 langkah ke kiri dari titik 0 berakhir di angka...', ['3', '-1', '-3', '0'], 2, 'Ke kiri berarti negatif, jatuh di -3.', 'Mundur 3.');
addQ(bab7, 'Ikan menyelam sedalam 10 meter. Posisi ikan bisa ditulis...', ['+10', '-10', '0', '1/10'], 1, 'Di bawah permukaan (sedalam) dianggap negatif.', 'Bawah laut.');
addQ(bab7, 'Lawan dari arah kanan pada garis bilangan adalah...', ['Atas', 'Bawah', 'Kiri', 'Samping'], 2, 'Kanan berlawanan dengan Kiri.', 'Lawan arah.');

// Bab 8: Posisi dan Denah (Peta Sederhana)
const bab8 = "Bab 8: Posisi dan Denah (Peta Sederhana)";
addQ(bab8, 'Mata angin yang menunjuk ke atas pada peta biasanya adalah...', ['Selatan', 'Barat', 'Timur', 'Utara'], 3, 'Huruf U (Utara) diletakkan di atas peta.', 'Selalu di puncak kompas.');
addQ(bab8, 'Matahari terbit dari arah...', ['Utara', 'Selatan', 'Timur', 'Barat'], 2, 'Matahari terbit di Timur dan tenggelam di Barat.', 'Ingat lagu pagi.');
addQ(bab8, 'Lawan arah dari Utara adalah...', ['Selatan', 'Barat', 'Timur', 'Timur Laut'], 0, 'Utara berlawanan dengan Selatan.', 'Atas vs Bawah.');
addQ(bab8, 'Jika kita menghadap Utara, maka tangan kanan menunjuk arah...', ['Selatan', 'Barat', 'Timur', 'Utara'], 2, 'Tangan kanan ke arah Timur.', 'Tangan kiri ke Barat.');
addQ(bab8, 'Denah berguna untuk...', ['Menggambar pemandangan', 'Mencari letak suatu tempat', 'Mewarnai buku', 'Menulis cerita'], 1, 'Denah adalah peta sederhana penunjuk jalan/tempat.', 'Biar tidak tersesat.');
addQ(bab8, 'Antara Utara dan Timur terdapat arah...', ['Barat Daya', 'Tenggara', 'Timur Laut', 'Barat Laut'], 2, 'Timur Laut (TL).', 'Gabungan nama Timur dan Laut.');
addQ(bab8, 'Jika sekolah di utara pasar, maka pasar di ... sekolah.', ['Utara', 'Selatan', 'Timur', 'Barat'], 1, 'Berarti pasar di sebaliknya (Selatan).', 'Kebalikannya.');
addQ(bab8, 'Gambar peta sangat sederhana dari atas ruangan/lingkungan disebut...', ['Sketsa', 'Denah', 'Lukisan', 'Foto'], 1, 'Denah biasa dipakai untuk ruangan atau komplek rumah.', 'Seperti denah rumah.');
addQ(bab8, 'Budi jalan ke Timur lalu belok kanan. Sekarang ia menghadap...', ['Utara', 'Selatan', 'Barat', 'Timur Laut'], 1, 'Timur ke arah kanan peta, belok kanannya sendiri berarti ke arah bawah (Selatan).', 'Coba praktikkan putar badan.');
addQ(bab8, 'Arah mata angin utama ada sebanyak...', ['2', '4', '6', '8'], 1, 'Mata angin utama: U, S, B, T (4 buah).', 'Walaupun ada pecahannya 8.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 questions for Kelas 4 Matematika!');
