const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
let questions = [];
let idCounter = 1;

function addQ(subject, grade, classLvl, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `${subject.toLowerCase()}_${classLvl}_${idCounter++}`,
    subject, gradeLevel: grade, classLevel: classLvl,
    topic, questionText: qText, options, correctAnswerIndex: answerIdx, explanation: exp, hint
  });
}

function randomInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function shuffleOptions(correctOption, wrong1, wrong2, wrong3) {
  let opts = [
    { text: correctOption, isCorrect: true },
    { text: wrong1, isCorrect: false },
    { text: wrong2, isCorrect: false },
    { text: wrong3, isCorrect: false }
  ];
  opts.sort(() => Math.random() - 0.5);
  let correctIdx = opts.findIndex(o => o.isCorrect);
  return { options: opts.map(o => o.text), correctIdx };
}

// ======================== MATEMATIKA ========================
function genMath(classLvl) {
  const grade = classLvl <= 6 ? 'SD' : 'SMP';
  for (let i = 1; i <= 10; i++) {
    if (classLvl === 2) {
      let a = randomInt(10, 40), b = randomInt(10, 40);
      let ans = a + b;
      let opts = shuffleOptions(`${ans}`, `${ans+2}`, `${ans-2}`, `${ans+10}`);
      addQ('MATEMATIKA', grade, classLvl, 'Penjumlahan & Pengurangan', `Berapakah hasil dari ${a} + ${b}?`, opts.options, opts.correctIdx, `Hasil penjumlahan bersusun ${a} + ${b} adalah ${ans}.`, 'Hitung dari satuan terlebih dahulu.');
    } else if (classLvl === 3) {
      let a = randomInt(5, 9), b = randomInt(3, 9);
      let ans = a * b;
      let opts = shuffleOptions(`${ans}`, `${ans+a}`, `${ans-b}`, `${ans+2}`);
      addQ('MATEMATIKA', grade, classLvl, 'Perkalian Dasar', `Berapakah hasil dari ${a} x ${b}?`, opts.options, opts.correctIdx, `${a} dikali ${b} sama dengan penjumlahan berulang ${a} sebanyak ${b} kali, yaitu ${ans}.`, 'Ingat tabel perkalian.');
    } else if (classLvl === 4) {
      let s = randomInt(5, 12);
      let ans = 4 * s;
      let opts = shuffleOptions(`${ans} cm`, `${ans+4} cm`, `${s*s} cm`, `${ans-4} cm`);
      addQ('MATEMATIKA', grade, classLvl, 'Keliling Bangun Datar', `Sebuah persegi panjang sisinya ${s} cm. Kelilingnya adalah...`, opts.options, opts.correctIdx, `Keliling persegi = 4 x sisi = 4 x ${s} = ${ans} cm.`, 'Keliling adalah jumlah seluruh sisi.');
    } else if (classLvl === 5) {
      let v = randomInt(4, 8) * 10; // kecepatan
      let t = randomInt(2, 4); // waktu
      let s = v * t;
      let opts = shuffleOptions(`${s} km`, `${s+20} km`, `${s-10} km`, `${v+t} km`);
      addQ('MATEMATIKA', grade, classLvl, 'Jarak & Kecepatan', `Sebuah mobil melaju dengan kecepatan ${v} km/jam selama ${t} jam. Jarak yang ditempuh adalah...`, opts.options, opts.correctIdx, `Jarak = Kecepatan x Waktu = ${v} x ${t} = ${s} km.`, 'Rumus: J = K x W');
    } else if (classLvl === 6) {
      let r = 7;
      let ans = 22/7 * r * r;
      let opts = shuffleOptions(`${ans} cm²`, `44 cm²`, `100 cm²`, `314 cm²`);
      addQ('MATEMATIKA', grade, classLvl, 'Luas Bangun Datar', `Luas lingkaran dengan jari-jari ${r} cm adalah... (π = 22/7)`, opts.options, opts.correctIdx, `Luas = π x r² = 22/7 x 7 x 7 = ${ans} cm².`, 'Rumus luas lingkaran = π x r x r');
    } else if (classLvl === 7) {
      let a = randomInt(-15, -5), b = randomInt(5, 15);
      let ans = a + b;
      let opts = shuffleOptions(`${ans}`, `${ans-2}`, `${a-b}`, `${-ans}`);
      addQ('MATEMATIKA', grade, classLvl, 'Bilangan Bulat', `Hasil operasi ${a} + ${b} adalah...`, opts.options, opts.correctIdx, `Punya hutang ${Math.abs(a)} dibayar ${b}, maka sisanya ${ans}.`, 'Perhatikan tanda positif dan negatif.');
    } else if (classLvl === 8) {
      let a = 3, b = 4, c = 5; // Triple Pythagoras
      let k = randomInt(2, 4);
      a*=k; b*=k; c*=k;
      let opts = shuffleOptions(`${c} cm`, `${c-1} cm`, `${c+2} cm`, `${a+b} cm`);
      addQ('MATEMATIKA', grade, classLvl, 'Teorema Pythagoras', `Segitiga siku-siku memiliki sisi tegak ${a} cm dan sisi mendatar ${b} cm. Panjang sisi miringnya adalah...`, opts.options, opts.correctIdx, `c = √(a² + b²) = √(${a*a} + ${b*b}) = ${c}.`, 'Gunakan rumus a² + b² = c²');
    } else if (classLvl === 9) {
      let a = 1, b = randomInt(2, 5), c = randomInt(1, 4);
      let p = b, q = c; // Akar-akarnya -p dan -q
      let B = p + q, C = p * q;
      let ansText = `-${p} dan -${q}`;
      let opts = shuffleOptions(ansText, `${p} dan ${q}`, `-${p} dan ${q}`, `${p} dan -${q}`);
      addQ('MATEMATIKA', grade, classLvl, 'Persamaan Kuadrat', `Akar-akar dari persamaan x² + ${B}x + ${C} = 0 adalah...`, opts.options, opts.correctIdx, `Difaktorkan menjadi (x+${p})(x+${q})=0, maka x=-${p} atau x=-${q}.`, 'Cari dua angka yang dijumlahkan hasilnya B dan dikalikan hasilnya C.');
    }
  }
}

// ======================== HARDCODED FACTS ========================
// Untuk IPA, PPKn, Bahasa Inggris kita menggunakan bank fakta (10 fakta per kelas).
const dataBanks = {
  IPA: {
    2: [
      ["Bagian Tumbuhan", "Bagian tumbuhan yang menyerap air adalah...", "Akar", "Daun", "Batang", "Bunga"],
      ["Hewan", "Hewan yang bergerak dengan melompat adalah...", "Katak", "Ular", "Ikan", "Burung"],
      ["Benda", "Benda cair bentuknya selalu mengikuti...", "Wadahnya", "Warnanya", "Ukurannya", "Suhunya"],
      ["Hewan", "Kucing bernapas dengan...", "Paru-paru", "Insang", "Kulit", "Trakea"],
      ["Tumbuhan", "Bunga mawar melindungi diri dengan...", "Duri", "Bisa", "Bau busuk", "Getah"],
      ["Benda", "Contoh benda gas adalah...", "Udara", "Air", "Batu", "Kaca"],
      ["Pancaindera", "Mata digunakan untuk...", "Melihat", "Mendengar", "Mengecap", "Meraba"],
      ["Pancaindera", "Hidung berfungsi mencium...", "Bau", "Rasa", "Suara", "Cahaya"],
      ["Tumbuhan", "Buah pisang yang matang berwarna...", "Kuning", "Hitam", "Biru", "Putih"],
      ["Pertumbuhan", "Anak ayam menetas dari...", "Telur", "Kepompong", "Air", "Batu"]
    ],
    3: [
      ["Cuaca", "Awan mendung biasanya pertanda akan turun...", "Hujan", "Salju", "Angin", "Pelangi"],
      ["Makhluk Hidup", "Ciri makhluk hidup adalah...", "Bernapas", "Diam", "Tidak makan", "Tidak tumbuh"],
      ["Lingkungan", "Lingkungan bersih membuat kita terhindar dari...", "Penyakit", "Kesehatan", "Kekayaan", "Keamanan"],
      ["Hewan", "Hewan pemakan daging disebut...", "Karnivora", "Herbivora", "Omnivora", "Insektivora"],
      ["Tumbuhan", "Tempat fotosintesis pada tumbuhan adalah...", "Daun", "Akar", "Batang", "Bunga"],
      ["Benda", "Es yang mencair berubah menjadi benda...", "Cair", "Padat", "Gas", "Keras"],
      ["Energi", "Sumber energi panas bumi disebut...", "Geotermal", "Matahari", "Fosil", "Angin"],
      ["Cuaca", "Alat pengukur suhu disebut...", "Termometer", "Barometer", "Anemometer", "Spidometer"],
      ["Kesehatan", "Makan sayur penting karena mengandung banyak...", "Vitamin", "Gula", "Lemak", "Kolesterol"],
      ["Hewan", "Sapi dan kambing berkembang biak dengan cara...", "Melahirkan", "Bertelur", "Membelah diri", "Tunas"]
    ],
    4: [
      ["Bunyi", "Bunyi dihasilkan dari benda yang...", "Bergetar", "Diam", "Bercahaya", "Panas"],
      ["Gaya", "Gaya yang terjadi saat kita mengerem sepeda adalah gaya...", "Gesek", "Magnet", "Gravitasi", "Pegas"],
      ["Cahaya", "Cahaya dapat menembus benda...", "Bening", "Gelap", "Padat", "Tebal"],
      ["Energi", "Kincir angin memanfaatkan energi...", "Angin", "Air", "Matahari", "Listrik"],
      ["Sumber Daya", "Minyak bumi termasuk sumber daya alam yang...", "Tidak dapat diperbarui", "Dapat diperbarui", "Bisa ditanam", "Tidak terbatas"],
      ["Ekosistem", "Peran tumbuhan hijau dalam ekosistem adalah sebagai...", "Produsen", "Konsumen", "Pengurai", "Predator"],
      ["Gaya", "Magnet dapat menarik benda yang terbuat dari...", "Besi", "Plastik", "Karet", "Kayu"],
      ["Perubahan", "Air dipanaskan akan berubah menjadi uap. Proses ini disebut...", "Menguap", "Membeku", "Menyublim", "Mencair"],
      ["Energi", "Panel surya mengubah energi matahari menjadi energi...", "Listrik", "Gerak", "Bunyi", "Kimia"],
      ["Tumbuhan", "Akar gantung pada pohon beringin berfungsi untuk...", "Bernapas", "Menyerap makanan", "Menopang batang", "Menyimpan air"]
    ],
    5: [
      ["Pencernaan", "Pencernaan mekanis di mulut dibantu oleh...", "Gigi", "Kerongkongan", "Lambung", "Usus"],
      ["Pernapasan", "Tempat pertukaran oksigen dan karbon dioksida di paru-paru adalah...", "Alveolus", "Bronkus", "Trakea", "Hidung"],
      ["Ekosistem", "Hubungan lebah dan bunga termasuk simbiosis...", "Mutualisme", "Komensalisme", "Parasitisme", "Predasi"],
      ["Siklus Air", "Proses penguapan air laut disebut...", "Evaporasi", "Kondensasi", "Presipitasi", "Infiltrasi"],
      ["Organ Tubuh", "Jantung manusia terdiri dari ... ruang.", "Empat", "Tiga", "Dua", "Satu"],
      ["Sistem Peredaran", "Pembuluh darah yang membawa darah kaya oksigen dari jantung adalah...", "Arteri", "Vena", "Kapiler", "Aorta"],
      ["Tumbuhan", "Zat hijau daun disebut...", "Klorofil", "Kambium", "Stomata", "Floem"],
      ["Tulang", "Tulang rusuk berfungsi melindungi organ...", "Jantung dan Paru-paru", "Otak", "Ginjal", "Lambung"],
      ["Hewan", "Hewan ruminansia memiliki lambung sebanyak...", "Empat", "Satu", "Dua", "Tiga"],
      ["Cahaya", "Pembiasan cahaya menyebabkan pensil di dalam gelas berisi air tampak...", "Patah", "Lurus", "Lebih panjang", "Lebih kecil"]
    ],
    6: [
      ["Ciri Khusus", "Unta menyimpan cadangan makanan (lemak) di bagian...", "Punak", "Perut", "Leher", "Kaki"],
      ["Tata Surya", "Planet terbesar dalam tata surya kita adalah...", "Yupiter", "Bumi", "Mars", "Saturnus"],
      ["Magnet", "Cara membuat magnet dengan menggosok harus dilakukan secara...", "Searah", "Bolak-balik", "Bebas", "Memutar"],
      ["Listrik", "Rangkaian listrik yang disusun bercabang disebut...", "Paralel", "Seri", "Campuran", "Terbuka"],
      ["Perkembangbiakan", "Perkembangbiakan tanpa melalui perkawinan disebut...", "Vegetatif", "Generatif", "Fertilisasi", "Ovipar"],
      ["Gerhana", "Gerhana bulan terjadi ketika posisi...", "Bumi di antara Matahari dan Bulan", "Bulan di antara Matahari dan Bumi", "Matahari di antara Bumi dan Bulan", "Sejajar lurus"],
      ["Pubertas", "Ciri pubertas sekunder pada laki-laki ditandai dengan...", "Tumbuh jakun", "Suara melengking", "Pinggul membesar", "Rambut panjang"],
      ["Bumi", "Rotasi bumi mengakibatkan terjadinya...", "Siang dan malam", "Pergantian musim", "Pasang surut air laut", "Gerhana"],
      ["Planet", "Planet yang dijuluki Planet Merah adalah...", "Mars", "Venus", "Merkurius", "Uranus"],
      ["Hewan", "Kelelawar memiliki kemampuan navigasi yang disebut...", "Ekolokasi", "Mimikri", "Autotomi", "Kamuflase"]
    ],
    7: [
      ["Klasifikasi", "Urutan takson terkecil dalam klasifikasi biologi adalah...", "Spesies", "Genus", "Familia", "Ordo"],
      ["Suhu & Kalor", "Perpindahan kalor yang disertai perpindahan partikel zat disebut...", "Konveksi", "Konduksi", "Radiasi", "Isolasi"],
      ["Sel", "Organel sel yang berfungsi menghasilkan energi (respirasi sel) adalah...", "Mitokondria", "Nukleus", "Ribosom", "Badan Golgi"],
      ["Besaran & Satuan", "Satuan Internasional (SI) untuk Suhu adalah...", "Kelvin", "Celcius", "Fahrenheit", "Reamur"],
      ["Asam Basa", "Kertas lakmus biru jika dicelupkan ke larutan asam akan berubah menjadi warna...", "Merah", "Biru tetap", "Kuning", "Hijau"],
      ["Zat", "Perubahan wujud dari gas menjadi padat disebut...", "Mengkristal", "Menyublim", "Menguap", "Mengembun"],
      ["Ekosistem", "Tingkat trofik pertama dalam rantai makanan selalu ditempati oleh...", "Produsen", "Konsumen I", "Predator puncak", "Dekomposer"],
      ["Organisasi Kehidupan", "Kumpulan sel yang memiliki bentuk dan fungsi yang sama disebut...", "Jaringan", "Organ", "Sistem Organ", "Organisme"],
      ["Zat", "Zat campuran homogen sering disebut juga...", "Larutan", "Koloid", "Suspensi", "Senyawa"],
      ["Pencemaran", "Gas penyebab utama efek rumah kaca adalah...", "Karbon dioksida", "Oksigen", "Nitrogen", "Helium"]
    ],
    8: [
      ["Sistem Gerak", "Sendi yang memungkinkan gerakan ke satu arah (seperti siku) disebut...", "Sendi Engsel", "Sendi Peluru", "Sendi Putar", "Sendi Pelana"],
      ["Pesawat Sederhana", "Bidang miring bertujuan untuk memperkecil...", "Gaya (Kuasa)", "Jarak", "Usaha", "Kecepatan"],
      ["Tekanan", "Hukum Archimedes berhubungan erat dengan gaya...", "Apung ke atas", "Gravitasi", "Gesek", "Tarik ke bawah"],
      ["Pernapasan", "Kapasitas vital paru-paru adalah volume udara maksimum yang...", "Dapat dihembuskan setelah inspirasi maksimal", "Sisa di paru-paru", "Dihirup biasa", "Dihembuskan biasa"],
      ["Cahaya & Optik", "Cacat mata rabun jauh (Miopi) dapat dibantu dengan lensa...", "Cekung (Negatif)", "Cembung (Positif)", "Silinder", "Bifokal"],
      ["Pencernaan", "Enzim pepsin yang memecah protein berada di...", "Lambung", "Mulut", "Usus Halus", "Hati"],
      ["Getaran & Gelombang", "Banyaknya getaran yang terjadi dalam satu detik disebut...", "Frekuensi", "Periode", "Amplitudo", "Panjang Gelombang"],
      ["Bunyi", "Resonansi adalah ikut bergetarnya suatu benda karena...", "Frekuensi alaminya sama", "Suhunya sama", "Bentuknya sama", "Massanya sama"],
      ["Ekskresi", "Organ tubuh yang berfungsi menyaring darah dan menghasilkan urin adalah...", "Ginjal", "Hati", "Paru-paru", "Kulit"],
      ["Darah", "Sel darah yang berfungsi untuk pembekuan darah jika terluka adalah...", "Trombosit", "Eritrosit", "Leukosit", "Plasma"]
    ],
    9: [
      ["Pewarisan Sifat", "Bapak Genetika yang menemukan hukum pewarisan sifat menggunakan kacang kapri adalah...", "Gregor Mendel", "Charles Darwin", "Louis Pasteur", "Isaac Newton"],
      ["Listrik Statis", "Kaca digosok dengan kain sutra akan bermuatan...", "Positif", "Negatif", "Netral", "Ganda"],
      ["Listrik Dinamis", "Alat ukur kuat arus listrik disebut...", "Amperemeter", "Voltmeter", "Ohmmeter", "Wattmeter"],
      ["Kemagnetan", "Gaya Lorentz terjadi ketika kawat berarus berada dalam...", "Medan Magnet", "Medan Listrik", "Medan Gravitasi", "Ruang Hampa"],
      ["Bioteknologi", "Bakteri yang berperan dalam pembuatan yoghurt adalah...", "Lactobacillus bulgaricus", "Acetobacter xylinum", "Rhizopus oligosporus", "Escherichia coli"],
      ["Sistem Reproduksi", "Pembelahan sel yang menghasilkan sel gamet haploid disebut...", "Meiosis", "Mitosis", "Amitosis", "Biner"],
      ["Bioteknologi", "Kloning dan rekayasa genetika termasuk dalam bioteknologi...", "Modern", "Konvensional", "Tradisional", "Alami"],
      ["Atom", "Isotop adalah atom-atom yang memiliki kesamaan jumlah...", "Proton", "Neutron", "Massa", "Elektron terluar"],
      ["Magnet", "Benda yang ditarik lemah oleh magnet disebut...", "Paramagnetik", "Feromagnetik", "Diamagnetik", "Elektromagnetik"],
      ["Listrik Dinamis", "Rumus Hukum Ohm adalah...", "V = I x R", "V = I / R", "I = V x R", "R = V x I"]
    ]
  },
  PPKN: {
    2: [
      ["Kerukunan", "Bila ada teman yang berkelahi, kita sebaiknya...", "Melerai", "Menonton", "Menyoraki", "Meninggalkan"],
      ["Aturan", "Aturan di rumah harus ditaati oleh...", "Semua anggota keluarga", "Anak saja", "Ayah saja", "Tamu"],
      ["Tolong Menolong", "Saat teman sakit, kita sebaiknya...", "Menjenguknya", "Mengejeknya", "Membiarkannya", "Menjauhinya"],
      ["Gotong Royong", "Membersihkan kelas bersama-sama disebut...", "Piket", "Bermain", "Belajar", "Jajan"],
      ["Pancasila", "Simbol sila pertama Pancasila adalah...", "Bintang", "Rantai", "Pohon Beringin", "Kepala Banteng"],
      ["Musyawarah", "Masalah bersama harus diselesaikan secara...", "Musyawarah", "Bertengkar", "Egois", "Sendiri"],
      ["Aturan Sekolah", "Memakai seragam yang rapi adalah aturan di...", "Sekolah", "Rumah", "Pasar", "Jalan raya"],
      ["Sikap", "Jika berbuat salah, kita harus...", "Meminta maaf", "Lari", "Sembunyi", "Marah"],
      ["Kerukunan", "Kerukunan membuat hidup menjadi...", "Damai", "Kacau", "Berisik", "Menakutkan"],
      ["Agama", "Kita harus menghormati teman yang sedang...", "Beribadah", "Tidur", "Berlari", "Menangis"]
    ],
    3: [
      ["Sumpah Pemuda", "Sumpah Pemuda diperingati setiap tanggal...", "28 Oktober", "17 Agustus", "21 April", "10 November"],
      ["Pancasila", "Kepala Banteng adalah simbol Pancasila sila ke...", "Empat", "Satu", "Dua", "Tiga"],
      ["Hak dan Kewajiban", "Belajar dengan rajin adalah ... seorang siswa.", "Kewajiban", "Hak", "Hadiah", "Beban"],
      ["Keberagaman", "Semboyan bangsa Indonesia adalah...", "Bhinneka Tunggal Ika", "Pancasila", "UUD 1945", "Garuda"],
      ["Lingkungan", "Menjaga kebersihan selokan adalah kewajiban...", "Semua warga", "Petugas kebersihan saja", "Ketua RT", "Anak-anak"],
      ["Pancasila", "Berdoa sebelum belajar sesuai dengan pengamalan sila...", "Pertama", "Kedua", "Ketiga", "Keempat"],
      ["Pahlawan", "Pahlawan pendidikan Indonesia adalah...", "Ki Hajar Dewantara", "Pangeran Diponegoro", "Cut Nyak Dien", "Bung Tomo"],
      ["Lingkungan Sekolah", "Jika melihat sampah di halaman, sebaiknya...", "Dibuang ke tempat sampah", "Dibiarkan", "Ditendang", "Diinjak"],
      ["Keberagaman", "Walaupun berbeda agama, kita harus saling...", "Menghormati", "Mengejek", "Menjauhi", "Membenci"],
      ["Keluarga", "Hak anak di rumah contohnya adalah...", "Mendapat kasih sayang", "Bekerja mencari uang", "Memarahi orang tua", "Tidur seharian"]
    ],
    4: [
      ["Pemerintahan", "Wilayah desa dipimpin oleh seorang...", "Kepala Desa", "Camat", "Bupati", "Gubernur"],
      ["Budaya", "Rumah adat Honai berasal dari daerah...", "Papua", "Sumatera Barat", "Sulawesi Selatan", "Jawa Tengah"],
      ["Koperasi", "Bapak Koperasi Indonesia adalah...", "Moh. Hatta", "Soekarno", "Ki Hajar Dewantara", "Sudirman"],
      ["Pemerintahan", "Kecamatan merupakan gabungan dari beberapa...", "Desa / Kelurahan", "Kabupaten", "Provinsi", "Negara"],
      ["Pahlawan", "Sikap kepahlawanan yang patut ditiru adalah...", "Rela berkorban", "Mudah menyerah", "Egois", "Penakut"],
      ["Globalisasi", "Menyukai produk dalam negeri adalah contoh sikap...", "Cinta tanah air", "Kuno", "Ketinggalan zaman", "Sombong"],
      ["Organisasi", "Organisasi siswa di tingkat SMP/SMA disebut...", "OSIS", "Pramuka", "UKS", "PMR"],
      ["Hukum", "Menaati rambu lalu lintas adalah kewajiban sebagai...", "Warga negara", "Polisi", "Supir saja", "Pejalan kaki"],
      ["Pancasila", "Menghargai pendapat orang lain adalah pengamalan sila ke...", "Empat", "Satu", "Dua", "Lima"],
      ["Budaya", "Tari Saman berasal dari provinsi...", "Aceh", "Bali", "Jawa Timur", "Kalimantan"]
    ],
    5: [
      ["Pancasila", "Keadilan sosial bagi seluruh rakyat Indonesia adalah sila ke...", "Lima", "Empat", "Tiga", "Dua"],
      ["NKRI", "Batas wilayah Indonesia bagian barat adalah...", "Samudra Hindia", "Papua Nugini", "Malaysia", "Samudra Pasifik"],
      ["Peraturan", "Peraturan Daerah (Perda) dibuat oleh...", "DPRD dan Kepala Daerah", "Presiden", "MPR", "Polisi"],
      ["Pajak", "Membayar pajak tepat waktu berguna untuk...", "Pembangunan negara", "Kekayaan pejabat", "Membeli senjata", "Tabungan pribadi"],
      ["Hak Asasi", "Kebebasan memeluk agama diatur dalam UUD 1945 pasal...", "29", "27", "30", "31"],
      ["Sikap", "Membantu korban bencana alam merupakan pengamalan sila...", "Kedua", "Pertama", "Keempat", "Kelima"],
      ["Bela Negara", "Sikap menjaga keutuhan NKRI di sekolah contohnya...", "Melerai teman yang bertengkar", "Tawuran", "Bolos", "Mencotek"],
      ["Keberagaman", "Alat musik Angklung terbuat dari...", "Bambu", "Besi", "Plastik", "Kayu jati"],
      ["Wilayah", "Negara yang berbatasan darat langsung dengan Papua adalah...", "Papua Nugini", "Australia", "Timor Leste", "Malaysia"],
      ["Pemerintahan", "Presiden dan Wakil Presiden dipilih melalui...", "Pemilu", "Tunjuk langsung", "Undian", "Keturunan"]
    ],
    6: [
      ["ASEAN", "Salah satu negara pendiri ASEAN adalah...", "Indonesia", "Jepang", "Australia", "India"],
      ["Perumusan Pancasila", "Badan Penyelidik Usaha Persiapan Kemerdekaan Indonesia disingkat...", "BPUPKI", "PPKI", "KNIP", "Budi Utomo"],
      ["Pemerintahan", "Lembaga negara yang bertugas mengadili adalah lembaga...", "Yudikatif", "Eksekutif", "Legislatif", "Eksaminatif"],
      ["Demokrasi", "Kekuasaan tertinggi di negara Indonesia berada di tangan...", "Rakyat", "Presiden", "MPR", "Militer"],
      ["ASEAN", "Gedung Sekretariat ASEAN terletak di kota...", "Jakarta", "Bangkok", "Kuala Lumpur", "Singapura"],
      ["Pahlawan", "Tokoh yang mengetik teks proklamasi adalah...", "Sayuti Melik", "Soekarno", "Ahmad Subarjo", "Fatmawati"],
      ["Pancasila", "Pancasila disahkan pada tanggal...", "18 Agustus 1945", "17 Agustus 1945", "1 Juni 1945", "1 Oktober 1945"],
      ["Globalisasi", "Dampak positif globalisasi di bidang komunikasi adalah...", "Informasi cepat didapat", "Budaya lokal luntur", "Sifat konsumtif", "Polusi"],
      ["Pemilu", "Asas pemilu di Indonesia adalah LUBER JURDIL. LUBER artinya...", "Langsung Umum Bebas Rahasia", "Lancar Umum Baik Rahasia", "Langsung Untuk Bersama Rahasia", "Luas Umum Bebas Rapi"],
      ["Hubungan Internasional", "Politik luar negeri Indonesia bersifat...", "Bebas Aktif", "Tertutup", "Memihak", "Agresif"]
    ],
    7: [
      ["Perumusan Pancasila", "Sidang BPUPKI I membahas tentang...", "Dasar Negara", "Rancangan UUD", "Pemilihan Presiden", "Batas Negara"],
      ["Norma", "Norma yang sanksinya berupa penyesalan batin adalah norma...", "Kesusilaan", "Hukum", "Kesopanan", "Agama"],
      ["Konstitusi", "UUD 1945 disahkan oleh lembaga yang bernama...", "PPKI", "BPUPKI", "KNIP", "DPR"],
      ["Otonomi Daerah", "Pelimpahan wewenang dari pemerintah pusat ke daerah disebut...", "Desentralisasi", "Sentralisasi", "Dekonsentrasi", "Tugas pembantuan"],
      ["Sejarah", "Panitia Sembilan menghasilkan dokumen historis yang disebut...", "Piagam Jakarta", "Sumpah Pemuda", "Dekrit Presiden", "Supersemar"],
      ["Norma", "Sanksi yang tegas dan nyata dijatuhkan bagi pelanggar norma...", "Hukum", "Agama", "Adat", "Kesusilaan"],
      ["Demokrasi", "Pancasila mengandung nilai musyawarah pada sila ke...", "Empat", "Satu", "Dua", "Tiga"],
      ["Konstitusi", "Bagian UUD 1945 yang tidak boleh diubah (diamandemen) adalah...", "Pembukaan", "Batang Tubuh", "Pasal-pasal", "Aturan Peralihan"],
      ["Keadilan", "Bersikap adil kepada sesama teman merupakan penerapan sila ke...", "Dua / Lima", "Satu", "Tiga", "Empat"],
      ["Negara", "Syarat berdirinya negara secara konstitutif adalah...", "Wilayah, Rakyat, Pemerintah", "Pengakuan negara lain", "Mata uang", "Bendera"]
    ],
    8: [
      ["Kebangkitan Nasional", "Organisasi Budi Utomo didirikan pada tahun...", "1908", "1928", "1945", "1911"],
      ["Sumpah Pemuda", "Kongres Pemuda II yang melahirkan Sumpah Pemuda dilaksanakan tahun...", "1928", "1908", "1945", "1965"],
      ["Perundang-undangan", "Hierarki peraturan perundang-undangan tertinggi di Indonesia adalah...", "UUD 1945", "Tap MPR", "Undang-Undang", "Perda"],
      ["Demokrasi", "Demokrasi Pancasila mengutamakan penyelesaian masalah dengan...", "Musyawarah mufakat", "Voting mutlak", "Kekuatan militer", "Keputusan Presiden"],
      ["Sumpah Pemuda", "Lagu kebangsaan Indonesia Raya pertama kali dikumandangkan pada acara...", "Kongres Pemuda II", "Proklamasi", "Sidang BPUPKI", "Peresmian Budi Utomo"],
      ["Konstitusi", "Lembaga yang berwenang mengubah dan menetapkan UUD adalah...", "MPR", "DPR", "Mahkamah Konstitusi", "Presiden"],
      ["Perundang-undangan", "Perpu (Peraturan Pemerintah Pengganti Undang-Undang) dikeluarkan oleh...", "Presiden", "DPR", "MA", "MK"],
      ["Sikap", "Makna Sumpah Pemuda bagi pelajar saat ini adalah...", "Meningkatkan semangat belajar dan persatuan", "Berperang angkat senjata", "Menolak budaya asing total", "Mengunggulkan suku sendiri"],
      ["Kebangkitan Nasional", "Tokoh penggagas berdirinya Budi Utomo adalah...", "dr. Wahidin Sudirohusodo", "Soekarno", "Ki Hajar Dewantara", "H.O.S Cokroaminoto"],
      ["Hukum", "Korupsi bertentangan dengan nilai Pancasila dan dikategorikan pelanggaran norma...", "Hukum", "Agama saja", "Kesopanan", "Kesusilaan saja"]
    ],
    9: [
      ["Kedaulatan", "Sifat kedaulatan yang berarti kekuasaan itu tidak berasal dari kekuasaan lain adalah...", "Asli", "Permanen", "Tunggal", "Bulat"],
      ["Demokrasi", "Indonesia menganut teori kedaulatan...", "Rakyat dan Hukum", "Tuhan", "Raja", "Negara"],
      ["Bela Negara", "Upaya bela negara merupakan hak dan kewajiban setiap...", "Warga Negara", "Tentara", "Polisi", "Pejabat"],
      ["Pancasila", "Pemberontakan G30S/PKI bertujuan mengganti ideologi Pancasila menjadi...", "Komunis", "Liberal", "Fasis", "Kerajaan"],
      ["Dinamika Pancasila", "Pada masa Orde Baru, Pancasila diterapkan dengan program pedoman yang disebut...", "P4", "Repelita", "Nawacita", "Supersemar"],
      ["Kedaulatan", "Lembaga pelaksana kedaulatan rakyat yang anggotanya terdiri dari DPR dan DPD adalah...", "MPR", "MA", "MK", "KY"],
      ["Otonomi", "UU No. 23 Tahun 2014 mengatur tentang...", "Pemerintahan Daerah", "Hak Asasi Manusia", "Pemilihan Umum", "Pendidikan Nasional"],
      ["Bela Negara", "Wujud bela negara di lingkungan sekolah adalah...", "Mengikuti upacara bendera dengan khidmat", "Menghindari piket", "Membolos saat ekskul", "Tidur di kelas"],
      ["Lembaga Negara", "Lembaga negara yang mengawasi perilaku hakim adalah...", "Komisi Yudisial (KY)", "Mahkamah Agung", "Mahkamah Konstitusi", "DPR"],
      ["Konflik", "Keberagaman suku bangsa dapat memicu konflik jika tidak dilandasi sikap...", "Toleransi", "Egoisme", "Diskriminasi", "Primordialisme"]
    ]
  },
  BAHASA_INGGRIS: {
    2: [
      ["Colors", "Red and Yellow mixed together make...", "Orange", "Green", "Purple", "Black"],
      ["Numbers", "Ten plus five is...", "Fifteen", "Thirteen", "Twelve", "Twenty"],
      ["Animals", "A very tall animal with a long neck is a...", "Giraffe", "Elephant", "Monkey", "Dog"],
      ["Fruits", "A yellow, long fruit that monkeys love is...", "Banana", "Apple", "Grape", "Orange"],
      ["Body Parts", "We use this to smell. It is...", "Nose", "Eye", "Ear", "Hand"],
      ["Family", "My mother's mother is my...", "Grandmother", "Aunt", "Sister", "Cousin"],
      ["Classroom", "You write on it with a pencil. It is...", "Paper", "Eraser", "Bag", "Ruler"],
      ["Action verbs", "The frog can...", "Jump", "Fly", "Talk", "Read"],
      ["Food", "I drink milk in the...", "Morning", "Toilet", "Plate", "Spoon"],
      ["Toys", "Mainan layang-layang dalam bahasa Inggris...", "Kite", "Doll", "Ball", "Car"]
    ],
    3: [
      ["Days", "The day after Monday is...", "Tuesday", "Sunday", "Wednesday", "Friday"],
      ["Months", "The first month of the year is...", "January", "February", "December", "March"],
      ["Daily Activities", "I sleep in the...", "Bedroom", "Kitchen", "Bathroom", "Living room"],
      ["Adjectives", "The opposite of BIG is...", "Small", "Tall", "Long", "Fast"],
      ["Animals", "The king of the jungle is...", "Lion", "Tiger", "Zebra", "Bird"],
      ["Food", "We eat soup with a...", "Spoon", "Fork", "Knife", "Plate"],
      ["Clothes", "Baju kemeja dalam bahasa Inggris...", "Shirt", "Pants", "Shoes", "Hat"],
      ["Transportation", "Kereta api dalam bahasa Inggris adalah...", "Train", "Plane", "Ship", "Bus"],
      ["Prepositions", "The book is ... the table. (di atas menempel)", "On", "In", "Under", "Behind"],
      ["Questions", "___ is your name?", "What", "Who", "Where", "When"]
    ],
    4: [
      ["Family", "My father's brother is my...", "Uncle", "Aunt", "Grandfather", "Cousin"],
      ["Jobs", "Someone who drives a plane is a...", "Pilot", "Driver", "Farmer", "Doctor"],
      ["Hobbies", "I like reading...", "Books", "TV", "Radio", "Shoes"],
      ["Telling Time", "Half past six is...", "06:30", "06:15", "06:00", "07:30"],
      ["Public Places", "We buy stamps and send letters at the...", "Post office", "Bank", "Hospital", "School"],
      ["Weather", "When it is raining, we need an...", "Umbrella", "Sunglasses", "Ice cream", "Fan"],
      ["Sickness", "I have a toothache. I must go to the...", "Dentist", "Teacher", "Police", "Farmer"],
      ["Shapes", "Bentuk lingkaran dalam bahasa Inggris adalah...", "Circle", "Square", "Triangle", "Star"],
      ["Feelings", "I have no money, I feel...", "Sad", "Happy", "Angry", "Excited"],
      ["Directions", "Belok kiri in English is...", "Turn left", "Turn right", "Go straight", "Stop"]
    ],
    5: [
      ["Present Tense", "He ... a letter every week.", "Writes", "Write", "Writing", "Wrote"],
      ["Adverbs of Frequency", "I ... go to school on Sunday.", "Never", "Always", "Usually", "Often"],
      ["Pronouns", "This is Andi. ... is my friend.", "He", "She", "It", "They"],
      ["Possessive", "That bag belongs to me. It is ... bag.", "My", "Mine", "Me", "I"],
      ["Quantifiers", "I have ... friends in the city.", "Many", "Much", "Little", "Any"],
      ["Prepositions", "The cat is hiding ... the bed. (di bawah)", "Under", "On", "In", "Between"],
      ["Verbs", "They ... football in the yard now.", "Are playing", "Is playing", "Play", "Played"],
      ["Animals", "A bird has two...", "Wings", "Horns", "Hands", "Tails"],
      ["Food", "Meat from a cow is called...", "Beef", "Pork", "Chicken", "Mutton"],
      ["Body", "We chew food with our...", "Teeth", "Lips", "Tongue", "Cheek"]
    ],
    6: [
      ["Comparisons", "An elephant is ... than a mouse.", "Bigger", "Big", "Biggest", "More big"],
      ["Superlatives", "Cheetah is the ... animal in the world.", "Fastest", "Faster", "Fast", "Most fast"],
      ["Past Tense", "We ... to Bali last year.", "Went", "Go", "Goes", "Going"],
      ["Questions", "... did you go yesterday?", "Where", "What", "Who", "When"],
      ["Directions", "T-Junction in Indonesian means...", "Pertigaan", "Perempatan", "Lurus", "Lampu merah"],
      ["Vocabulary", "A place to borrow books is...", "Library", "Market", "Bank", "Hospital"],
      ["Tenses", "She is ... a book right now.", "Reading", "Read", "Reads", "Will read"],
      ["Conjunctions", "I want to go to the park, ... it is raining.", "But", "And", "Or", "So"],
      ["Occupations", "A person who catches fish is a...", "Fisherman", "Farmer", "Sailor", "Chef"],
      ["Invitations", "Let's ... to the canteen!", "Go", "Going", "To go", "Went"]
    ],
    7: [
      ["Greetings", "A: How do you do? B: ...", "How do you do", "I am fine", "Nice to meet you", "Goodbye"],
      ["Introductions", "Allow me to ... myself. My name is Budi.", "Introduce", "Introduction", "Name", "Tell"],
      ["Descriptive Text", "A text that describes a particular person, place, or thing is...", "Descriptive", "Narrative", "Recount", "Report"],
      ["To Be", "I ... a student of SMP 1.", "Am", "Is", "Are", "Were"],
      ["Plurals", "The plural form of 'child' is...", "Children", "Childs", "Childrens", "Childes"],
      ["Articles", "My mother is ... English teacher.", "An", "A", "The", "Some"],
      ["Time", "It is a quarter to ten (09:45).", "09:45", "10:15", "09:15", "10:45"],
      ["Family Tree", "My father's sister is my...", "Aunt", "Uncle", "Niece", "Nephew"],
      ["Daily Routine", "I always ... up early in the morning.", "Wake", "Wakes", "Waking", "Woke"],
      ["Pronouns", "They buy a new car. The car is...", "Theirs", "Them", "Their", "They"]
    ],
    8: [
      ["Asking Opinion", "What do you think about this painting? is an expression of...", "Asking opinion", "Giving opinion", "Asking for help", "Giving advice"],
      ["Must/Must not", "You ... smoke in the hospital.", "Must not", "Must", "Can", "Should"],
      ["Continuous Tense", "Look! The boys ... football in the rain.", "Are playing", "Is playing", "Play", "Played"],
      ["Recount Text", "A text that tells about past experience is...", "Recount", "Narrative", "Procedure", "Descriptive"],
      ["Comparisons", "My sister is 150 cm. I am 160 cm. I am ... than her.", "Taller", "Shorter", "Tall", "Shortest"],
      ["Superlatives", "This is the ... movie I have ever watched.", "Best", "Better", "Good", "Most good"],
      ["Past Tense", "Did you ... my keys yesterday?", "See", "Saw", "Seen", "Seeing"],
      ["Vocabulary", "A person who designs buildings is an...", "Architect", "Engineer", "Artist", "Mechanic"],
      ["Invitations", "Would you like to come to my party? - ..., I'd love to.", "Yes", "No", "I can't", "Sorry"],
      ["Notice", "Keep Off The Grass! It means we must not ... the grass.", "Step on", "Cut", "Water", "Look at"]
    ],
    9: [
      ["Narrative Text", "The purpose of narrative text is to...", "Amuse/entertain the reader", "Describe something", "Tell past events", "Give instructions"],
      ["Passive Voice", "A letter ... by him everyday.", "Is written", "Wrote", "Writes", "Is writing"],
      ["Present Perfect", "I ... lived in this city since 2010.", "Have", "Has", "Had", "Am"],
      ["Report Text", "Report text is usually written in...", "Simple Present Tense", "Simple Past Tense", "Future Tense", "Present Continuous"],
      ["Procedure Text", "First, turn on the stove. This is a part of ... text.", "Procedure", "Narrative", "Report", "Recount"],
      ["Conjunctions", "I studied hard ... I could pass the exam.", "So that", "In order to", "Because", "But"],
      ["Agreement", "I think so. This expresses...", "Agreement", "Disagreement", "Sympathy", "Apology"],
      ["Passive Voice", "The window was broken ... Andi.", "By", "With", "From", "To"],
      ["Narrative", "The generic structures of narrative text are Orientation, Complication, and...", "Resolution", "Reorientation", "Description", "Steps"],
      ["Conditionals", "If I have money, I ... buy a new car.", "Will", "Would", "Am", "Was"]
    ]
  }
};

const sdClasses = [2, 3, 4, 5, 6];
const smpClasses = [7, 8, 9];
const allClasses = [...sdClasses, ...smpClasses];

allClasses.forEach(c => {
  const grade = c <= 6 ? 'SD' : 'SMP';
  
  // 1. Math
  genMath(c);
  
  // 2. IPA
  let ipaFacts = dataBanks.IPA[c] || dataBanks.IPA[2];
  ipaFacts.forEach(fact => {
    let opts = shuffleOptions(fact[2], fact[3], fact[4], fact[5]);
    addQ('IPA', grade, c, fact[0], fact[1], opts.options, opts.correctIdx, `Jawaban yang tepat adalah ${fact[2]}.`, 'Baca dan pahami materi dengan cermat.');
  });
  
  // 3. PPKn
  let ppknFacts = dataBanks.PPKN[c] || dataBanks.PPKN[2];
  ppknFacts.forEach(fact => {
    let opts = shuffleOptions(fact[2], fact[3], fact[4], fact[5]);
    addQ('PPKN', grade, c, fact[0], fact[1], opts.options, opts.correctIdx, `Jawaban yang sesuai adalah ${fact[2]}.`, 'Ingat nilai moral dan pedoman bernegara.');
  });
  
  // 4. Bahasa Inggris
  let enFacts = dataBanks.BAHASA_INGGRIS[c] || dataBanks.BAHASA_INGGRIS[2];
  enFacts.forEach(fact => {
    let opts = shuffleOptions(fact[2], fact[3], fact[4], fact[5]);
    addQ('BAHASA_INGGRIS', grade, c, fact[0], fact[1], opts.options, opts.correctIdx, `The correct answer is ${fact[2]}.`, 'Pay attention to grammar and vocabulary.');
  });
});

let db = { questionBank: questions };
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

console.log(`Successfully generated EXACTLY ${questions.length} REALISTIC curriculum questions! (10 per class per subject)`);
