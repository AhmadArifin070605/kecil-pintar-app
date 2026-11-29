const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old class 5 just in case
db.questionBank = (db.questionBank || []).filter(q => q.classLevel !== 5);
const questions = db.questionBank;

let idCounter = 3000;

function addQ(topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `matematika_sd5_${idCounter++}`,
    subject: 'MATEMATIKA',
    gradeLevel: 'SD',
    classLevel: 5,
    topic,
    questionText: qText,
    options,
    correctAnswerIndex: answerIdx,
    explanation: exp,
    hint
  });
}

// Bab 1: Bilangan Cacah Sampai 100.000
const bab1 = "Bab 1: Bilangan Cacah Sampai 100.000";
addQ(bab1, 'Lambang bilangan delapan puluh lima ribu dua ratus empat adalah...', ['85.204', '85.240', '80.524', '85.402'], 0, '80.000 + 5.000 + 200 + 4 = 85.204.', 'Perhatikan angka puluhannya yang kosong (nol).');
addQ(bab1, 'Nilai tempat angka 6 pada bilangan 76.540 adalah...', ['Puluhan ribu', 'Ribuan', 'Ratusan', 'Puluhan'], 1, 'Angka ke-2 dari depan adalah ribuan (6.000).', 'Di sebelah puluhan ribu.');
addQ(bab1, 'Urutkan dari terbesar: 45.200, 42.500, 45.020!', ['45.200, 45.020, 42.500', '42.500, 45.020, 45.200', '45.020, 45.200, 42.500', '45.200, 42.500, 45.020'], 0, 'Bandingkan nilai ribuan lalu ratusannya.', 'Lihat angka ratusan pada 45.xxx.');
addQ(bab1, '10.000 + 5.000 + 20 = ...', ['15.200', '15.020', '10.520', '15.002'], 1, 'Tidak ada ratusan, jadi ratusannya 0.', 'Puluhannya adalah 20.');
addQ(bab1, '23.450 + 12.100 = ...', ['35.550', '34.550', '35.450', '36.000'], 0, 'Tambahkan ribuan dengan ribuan, ratusan dengan ratusan.', 'Penjumlahan tanpa menyimpan.');
addQ(bab1, '60.000 - 1 = ...', ['50.000', '59.999', '59.000', '60.001'], 1, 'Kurangi satu dari bilangan bulat menghasilkan sembilan semua di belakangnya.', 'Satu angka sebelumnya.');
addQ(bab1, 'Pecahan uang Rp 50.000 dan Rp 20.000. Jumlahnya?', ['70.000', '52.000', '25.000', '10.000'], 0, '50 + 20 = 70.', 'Sangat mudah.');
addQ(bab1, 'Nilai tempat 9 pada 98.000 adalah...', ['Puluhan ribu', 'Ribuan', 'Ratusan', 'Jutaan'], 0, '90.000 menempati puluhan ribu.', 'Paling depan.');
addQ(bab1, 'Hasil dari 4.000 x 5 adalah...', ['20.000', '2.000', '200.000', '24.000'], 0, '4 x 5 = 20, lalu tambah tiga nol menjadi 20.000.', 'Simpan nolnya dulu.');
addQ(bab1, '100.000 dibagi 10 = ...', ['1.000', '10.000', '100', '0'], 1, 'Coret satu angka nol pada bagian belakang.', 'Hilangkan satu nol.');

// Bab 2: KPK dan FPB
const bab2 = "Bab 2: KPK dan FPB";
addQ(bab2, 'Yang BUKAN merupakan bilangan prima adalah...', ['2', '3', '9', '11'], 2, '9 bisa dibagi 3, sehingga bukan bilangan prima.', 'Bilangan ganjil belum tentu prima.');
addQ(bab2, 'Faktorisasi prima dari 20 adalah...', ['2 x 10', '4 x 5', '2 x 2 x 5', '2 x 2 x 2 x 5'], 2, '20 dibagi 2 = 10, dibagi 2 = 5.', 'Faktornya harus angka prima semua.');
addQ(bab2, 'KPK dari 6 dan 8 adalah...', ['14', '24', '48', '2'], 1, 'Kelipatan terkecil yang sama dari 6 dan 8 adalah 24.', 'Cari kelipatan 8 yang bisa dibagi 6.');
addQ(bab2, 'FPB dari 12 dan 18 adalah...', ['6', '2', '3', '36'], 0, 'Angka terbesar yang bisa membagi habis 12 dan 18 adalah 6.', 'Berada di perkalian 6.');
addQ(bab2, 'Lampu A menyala tiap 5 menit, B tiap 10 menit. Menyala bersama tiap...', ['5 menit', '10 menit', '15 menit', '50 menit'], 1, 'KPK 5 dan 10 adalah 10.', '10 kelipatan 5.');
addQ(bab2, 'Ibu membagi 24 apel dan 16 jeruk dalam kantong plastik sama banyak. Plastik terbanyak?', ['4', '6', '8', '12'], 2, 'FPB dari 24 dan 16 adalah 8.', 'Cari FPB-nya.');
addQ(bab2, 'Bilangan prima terkecil adalah...', ['0', '1', '2', '3'], 2, 'Angka prima dimulai dari 2.', 'Satu-satunya genap.');
addQ(bab2, 'KPK dari 4 dan 5 adalah...', ['9', '1', '20', '40'], 2, '4 x 5 = 20.', 'Mereka saling prima.');
addQ(bab2, 'FPB dari 10 dan 25 adalah...', ['5', '10', '2', '50'], 0, 'Bisa membagi 10 dan 25.', 'Berakhiran 5 atau 0.');
addQ(bab2, 'KPK dari 15 dan 30 adalah...', ['15', '30', '45', '60'], 1, '30 bisa dibagi 15, jadi KPK-nya 30.', 'Ambil angka terbesarnya langsung.');

// Bab 3: Bilangan Pecahan
const bab3 = "Bab 3: Bilangan Pecahan";
addQ(bab3, 'Pecahan campuran dari 7/3 adalah...', ['2 1/3', '3 1/3', '1 4/3', '2 2/3'], 0, '7 dibagi 3 sama dengan 2, sisa 1. Jadi 2 1/3.', 'Bagi seperti biasa, cari sisa.');
addQ(bab3, '1/2 + 1/4 = ...', ['2/6', '3/4', '1/6', '2/4'], 1, 'Samakan penyebut jadi 4. 2/4 + 1/4 = 3/4.', 'Ubah setengah jadi dua perempat.');
addQ(bab3, '0,25 jika diubah ke pecahan biasa menjadi...', ['1/2', '1/3', '1/4', '1/5'], 2, '0,25 = 25/100 = 1/4.', 'Sama dengan seperempat.');
addQ(bab3, 'Bentuk persen dari 1/2 adalah...', ['12%', '50%', '20%', '100%'], 1, '1/2 x 100% = 50%.', 'Setengahnya.');
addQ(bab3, 'Urutkan dari terkecil: 0.5, 1/4, 80%', ['1/4, 0.5, 80%', '0.5, 1/4, 80%', '80%, 0.5, 1/4', '1/4, 80%, 0.5'], 0, '1/4 = 0.25. 0.5 = 50%. 80% = 0.8. Urutan: 0.25, 0.5, 0.8.', 'Jadikan bentuk desimal semua.');
addQ(bab3, '3/4 - 1/2 = ...', ['1/4', '2/2', '2/4', '1/2'], 0, '3/4 - 2/4 = 1/4.', 'Samakan penyebut dulu.');
addQ(bab3, 'Hasil dari 1/2 x 1/3 adalah...', ['1/6', '2/5', '1/5', '3/6'], 0, 'Atas dikali atas (1x1), Bawah dikali bawah (2x3).', 'Perkalian langsung lurus.');
addQ(bab3, '1 dibagi 1/2 sama dengan...', ['1', '0.5', '2', '4'], 2, '1 dibagi setengah menghasilkan 2 potong.', 'Sama dengan 1 dikali 2/1.');
addQ(bab3, '50% + 20% = ...', ['30%', '52%', '70%', '100%'], 2, 'Penjumlahan persen biasa, 50 + 20 = 70.', 'Jumlahkan saja.');
addQ(bab3, 'Bentuk desimal dari 3/4 adalah...', ['0,34', '3,4', '0,75', '4,3'], 2, '3 dibagi 4 adalah 0,75.', 'Tiga perempat.');

// Bab 4: Keliling Bangun Datar
const bab4 = "Bab 4: Keliling Bangun Datar";
addQ(bab4, 'Keliling persegi dengan sisi 12 cm adalah...', ['48', '144', '24', '60'], 0, '4 x 12 = 48.', 'Kalikan dengan 4 sisi.');
addQ(bab4, 'Keliling persegi panjang, panjang 10 dan lebar 5 adalah...', ['15', '30', '50', '20'], 1, '2 x (10 + 5) = 30.', 'Keliling pagar pinggirnya.');
addQ(bab4, 'Segitiga sama sisi, tiap sisinya 7 cm. Keliling?', ['14', '21', '28', '49'], 1, '3 x 7 = 21.', 'Segitiga punya 3 sisi.');
addQ(bab4, 'Rumus keliling lingkaran adalah...', ['π x r x r', 'π x d', 's x s x s', 'p x l x t'], 1, '2 x π x r atau π x d.', 'Menggunakan diameter.');
addQ(bab4, 'Belah ketupat sisinya 8 cm. Kelilingnya?', ['16', '32', '64', '8'], 1, 'Sama seperti persegi, 4 x 8 = 32.', 'Semua sisinya sama panjang.');
addQ(bab4, 'Jajar genjang punya sisi sejajar 10 cm dan 6 cm. Keliling?', ['16', '60', '32', '100'], 2, '2 x (10 + 6) = 32.', 'Jumlahkan lalu kali 2.');
addQ(bab4, 'Keliling layang-layang dengan sisi panjang 12 dan pendek 5.', ['17', '60', '34', '24'], 2, '2 x (12 + 5) = 34.', 'Ada dua pasang sisi sama.');
addQ(bab4, 'Keliling lingkaran dengan diameter 14 cm (π=22/7)...', ['22', '44', '88', '154'], 1, '22/7 x 14 = 44.', 'π x d.');
addQ(bab4, 'Trapesium sama kaki: sisi sejajar 10 dan 20, kaki 5. Keliling?', ['35', '40', '50', '30'], 1, '10 + 20 + 5 + 5 = 40.', 'Tambahkan semua luar.');
addQ(bab4, 'Satuan keliling adalah...', ['cm persegi', 'cm kubik', 'cm', 'liter'], 2, 'Keliling hanya panjang garis, jadi cm/m biasa.', 'Tidak ada pangkat.');

// Bab 5: Luas Bangun Datar
const bab5 = "Bab 5: Luas Bangun Datar";
addQ(bab5, 'Luas segitiga rumusnya...', ['a x t', '1/2 x a x t', 'p x l', 's x s'], 1, 'Setengah kali alas kali tinggi.', 'Bagi dua.');
addQ(bab5, 'Segitiga alas 8 cm, tinggi 5 cm. Luasnya...', ['40', '20', '13', '26'], 1, '1/2 x 8 x 5 = 20.', 'Jangan lupa bagi 2.');
addQ(bab5, 'Luas jajar genjang alas 10, tinggi 6.', ['60', '30', '16', '32'], 0, 'Alas x Tinggi = 60.', 'Mirip persegi panjang.');
addQ(bab5, 'Luas layang-layang (d1=8, d2=6) adalah...', ['48', '24', '14', '28'], 1, '1/2 x 8 x 6 = 24.', 'Perkalian diagonal bagi 2.');
addQ(bab5, 'Luas belah ketupat mirip rumusnya dengan...', ['Persegi panjang', 'Segitiga', 'Layang-layang', 'Lingkaran'], 2, 'Rumus belah ketupat dan layang-layang sama (1/2 x d1 x d2).', 'Keduanya pakai diagonal.');
addQ(bab5, 'Luas trapesium rumusnya...', ['1/2 x (a+b) x t', 'a x t', 'π x r x r', 's x s'], 0, 'Jumlah sisi sejajar dibagi 2 kali tinggi.', 'Gabungan sisi.');
addQ(bab5, 'Trapesium sisi sejajar 6 dan 4, tinggi 5. Luas?', ['50', '25', '15', '20'], 1, '1/2 x (6+4) x 5 = 25.', 'Tambahkan sejajarnya dulu jadi 10.');
addQ(bab5, 'Luas lingkaran dengan jari-jari (r) 7 cm...', ['44', '154', '49', '22'], 1, '22/7 x 7 x 7 = 154.', 'Gunakan pi = 22/7.');
addQ(bab5, 'Satuan luas adalah...', ['m', 'm persegi (m²)', 'm kubik (m³)', 'kg'], 1, 'Luas dua dimensi, dipangkat dua.', 'Ada perseginya.');
addQ(bab5, 'Persegi sisinya 9 cm. Luasnya...', ['36', '18', '81', '90'], 2, '9 x 9 = 81.', 's x s.');

// Bab 6: Volume Bangun Ruang
const bab6 = "Bab 6: Volume Bangun Ruang";
addQ(bab6, 'Volume kubus dengan sisi 5 cm adalah...', ['15', '25', '125', '150'], 2, '5 x 5 x 5 = 125.', 's x s x s.');
addQ(bab6, 'Rumus volume balok...', ['s x s', 'p x l', 'p x l x t', '1/2 x a x t'], 2, 'Panjang kali lebar kali tinggi.', 'Tiga dimensi.');
addQ(bab6, 'Balok ukuran p=10, l=4, t=3. Volume?', ['17', '120', '60', '43'], 1, '10 x 4 x 3 = 120.', 'Kalikan semuanya.');
addQ(bab6, 'Jaring-jaring kubus terdiri dari berapa buah persegi?', ['4', '5', '6', '8'], 2, 'Sisi kubus ada 6 buah (atas, bawah, kiri, kanan, depan, belakang).', 'Sebanyak sisi dadu.');
addQ(bab6, 'Kubus yang sisinya 10 cm akan diisi air sampai penuh. Volumenya... liter?', ['1000', '1', '10', '100'], 1, '1000 cm kubik = 1 liter.', 'Ubah ke liter.');
addQ(bab6, 'Satuan baku volume benda cair biasa menggunakan...', ['Meter', 'Liter', 'Gram', 'Celcius'], 1, 'Liter sama dengan dm kubik.', 'Beli air minum.');
addQ(bab6, 'Sebuah kardus bentuk kubus volumenya 27 cm³. Panjang sisinya?', ['3 cm', '9 cm', '4 cm', '27 cm'], 0, 'Akar pangkat tiga dari 27 adalah 3 (3x3x3=27).', 'Berapa pangkat 3 hasilnya 27?');
addQ(bab6, 'Jaring-jaring balok bentuk sisinya adalah...', ['Segitiga', 'Persegi panjang', 'Lingkaran', 'Layang-layang'], 1, 'Tersusun atas 6 persegi panjang (atau campuran persegi).', 'Seperti kotak sepatu.');
addQ(bab6, 'Volume dua kubus (sisi 2cm) disatukan...', ['8', '16', '4', '12'], 1, '1 kubus = 2x2x2 = 8. Dua kubus = 16.', 'Hitung satu lalu kali 2.');
addQ(bab6, 'Akuarium alasnya 20x10. Tinggi air 5. Volume air?', ['1000', '200', '500', '2000'], 0, '20 x 10 x 5 = 1000.', 'Alas x Tinggi.');

// Bab 7: Bilangan Desimal dan Bilangan Bulat
const bab7 = "Bab 7: Bilangan Desimal dan Bilangan Bulat";
addQ(bab7, '0,5 x 2 = ...', ['0,1', '1,0', '10', '0,25'], 1, 'Setengah dikali dua sama dengan satu utuh.', 'Dua kali setengah.');
addQ(bab7, 'Suhu es batu mencapai 4 derajat di bawah nol, ditulis...', ['+4', '-4', '40', '0,4'], 1, 'Di bawah nol memakai tanda minus.', 'Sangat dingin.');
addQ(bab7, '-8 + 5 = ...', ['3', '-3', '-13', '13'], 1, 'Punya utang 8, bayar 5, masih utang 3.', 'Minus 3.');
addQ(bab7, '1,2 x 10 = ...', ['0,12', '12', '120', '1,20'], 1, 'Koma mundur 1 langkah ke kanan.', 'Kalikan sepuluh.');
addQ(bab7, '0,8 dibagi 2 = ...', ['0,4', '4', '0,16', '16'], 0, '8 bagi 2 = 4, jadi 0,8 bagi 2 = 0,4.', 'Bagi angkanya.');
addQ(bab7, '5 - (-2) = ...', ['3', '7', '-3', '-7'], 1, 'Minus bertemu minus menjadi plus, 5 + 2 = 7.', 'Tanda kurung jadi positif.');
addQ(bab7, '0.3 x 0.3 = ...', ['0.9', '0.09', '9', '0.06'], 1, '3x3=9, 2 angka di belakang koma, jadi 0.09.', 'Hitung letak komanya.');
addQ(bab7, '-10 dibagi 2 = ...', ['5', '-5', '20', '-20'], 1, 'Min bagi plus sama dengan min.', 'Hasil negatif.');
addQ(bab7, 'Ikan menyelam -15 meter, lalu naik 5 meter. Posisi?', ['-10', '-20', '10', '20'], 0, '-15 + 5 = -10.', 'Mendekati permukaan laut.');
addQ(bab7, 'Berapa 100 x 0,01?', ['100', '10', '1', '0'], 2, 'Koma bergeser kanan dua kali jadi 1.', 'Satu.');

// Bab 8: Pengumpulan dan Penyajian Data
const bab8 = "Bab 8: Pengumpulan dan Penyajian Data";
addQ(bab8, 'Nilai yang paling sering muncul disebut...', ['Mean', 'Median', 'Modus', 'Rentang'], 2, 'Modus adalah frekuensi tertinggi/terbanyak.', 'MO-dus.');
addQ(bab8, 'Nilai tengah dari data terurut disebut...', ['Modus', 'Median', 'Mean', 'Tengah'], 1, 'Median = nilai di tengah.', 'MED-ian.');
addQ(bab8, 'Rata-rata (mean) dari data 4, 6, 8 adalah...', ['6', '5', '7', '18'], 0, '(4+6+8) / 3 = 18 / 3 = 6.', 'Jumlahkan lalu bagi banyak data.');
addQ(bab8, 'Diagram yang menggunakan garis naik-turun disebut...', ['Diagram batang', 'Diagram garis', 'Piktogram', 'Tabel'], 1, 'Sesuai namanya, diagram garis.', 'Titik-titik dihubungkan garis.');
addQ(bab8, 'Data: 7, 7, 8, 9, 9, 9, 10. Modusnya?', ['7', '8', '9', '10'], 2, '9 muncul paling sering (3 kali).', 'Cari yang terbanyak.');
addQ(bab8, 'Median dari data 3, 5, 7, 9, 11 adalah...', ['5', '7', '9', '11'], 1, 'Angka yang persis di tengah adalah 7.', 'Coret kiri-kanan.');
addQ(bab8, 'Cara terbaik mengumpulkan data tinggi badan adalah...', ['Menebak', 'Mengukur langsung', 'Bermain', 'Tidur'], 1, 'Harus pakai alat ukur dan observasi langsung.', 'Paling akurat.');
addQ(bab8, 'Total nilai kelas 500 dari 10 siswa. Mean-nya?', ['50', '5', '500', '5000'], 0, '500 dibagi 10 = 50.', 'Bagi jumlah anak.');
addQ(bab8, 'Piktogram menggunakan ... untuk mewakili jumlah.', ['Garis', 'Gambar/Lambang', 'Kotak', 'Batang'], 1, 'Pikto=gambar.', 'Simbol benda.');
addQ(bab8, 'Diagram garis sangat cocok untuk data yang...', ['Tetap', 'Berubah setiap waktu', 'Hanya satu macam', 'Tidak berupa angka'], 1, 'Misalnya suhu atau pertumbuhan berat badan dari bulan ke bulan.', 'Melihat tren naik turun.');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 80 questions for Kelas 5 Matematika!');
