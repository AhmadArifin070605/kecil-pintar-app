const fs = require('fs');
const path = require('path');

const db = {
  badges: [
    {"id": "b1", "name": "Bintang Pemula", "description": "Selesaikan kuis pertamamu dengan cemerlang", "emoji": "🌟", "unlocked": true},
    {"id": "b2", "name": "Master Matematika", "description": "Raih skor sempurna 100 di kuis Matematika", "emoji": "🧮", "unlocked": true},
    {"id": "b3", "name": "Ilmuwan Cilik", "description": "Selesaikan 10 soal IPA dengan benar", "emoji": "🔬", "unlocked": false},
    {"id": "b4", "name": "Pahlawan Bangsa", "description": "Skor sempurna di pelajaran PPKn", "emoji": "🛡️", "unlocked": false},
    {"id": "b5", "name": "English Scholar", "description": "Menjawab pertanyaan bahasa Inggris dengan cepat", "emoji": "🇬🇧", "unlocked": false}
  ],
  scanPresets: [
    {
      "id": "scan_mtk_sd",
      "title": "LKS Matematika SD",
      "subject": "MATEMATIKA",
      "gradeLevel": "SD",
      "description": "Bab Operasi Pecahan Senilai",
      "mockDocumentSnippet": "LKS HALAMAN 24:\n1. 1/2 + 1/4 = ...\n2. 2/3 - 1/3 = ...\nKerjakan di buku tugas!",
      "extractedQuestionCount": 4
    },
    {
      "id": "scan_ipa_smp",
      "title": "Buku IPA SMP Kelas 7",
      "subject": "IPA",
      "gradeLevel": "SMP",
      "description": "Sistem Tata Surya",
      "mockDocumentSnippet": "BAB 3: TATA SURYA\nSebutkan planet-planet di tata surya berdasarkan urutannya dari matahari!",
      "extractedQuestionCount": 5
    }
  ],
  questionBank: []
};

let qId = 1;
function addQ(subject, gradeLevel, topic, questionText, options, correctAnswerIndex, explanation, hint) {
  let classLevel = gradeLevel === "SD" ? 5 : 7;
  db.questionBank.push({
    id: `${subject.toLowerCase()}_${gradeLevel.toLowerCase()}_${qId++}`,
    subject,
    gradeLevel,
    classLevel,
    topic,
    questionText,
    options,
    correctAnswerIndex,
    explanation,
    hint
  });
}

// MATEMATIKA SD (5)
addQ("MATEMATIKA", "SD", "Aritmetika", "Berapakah hasil dari 15 + 27?", ["32", "42", "52", "41"], 1, "15 + 27 = 42.", "Tambahkan satuan terlebih dahulu, lalu puluhan.");
addQ("MATEMATIKA", "SD", "Aritmetika", "Berapakah 8 dikali 7?", ["54", "56", "64", "48"], 1, "Perkalian 8 x 7 menghasilkan 56.", "Ingat hafalan perkalian 8.");
addQ("MATEMATIKA", "SD", "Pecahan", "Pecahan yang senilai dengan 2/4 adalah...", ["1/4", "1/2", "3/4", "1/3"], 1, "2/4 dapat disederhanakan dengan membagi pembilang dan penyebut dengan 2 menjadi 1/2.", "Coba sederhanakan pecahannya.");
addQ("MATEMATIKA", "SD", "Bangun Datar", "Sebuah persegi memiliki sisi panjang 5 cm. Berapa luasnya?", ["25 cm", "20 cm", "25 cm persegi", "20 cm persegi"], 2, "Luas persegi = sisi x sisi = 5 x 5 = 25 cm persegi.", "Rumus luas persegi adalah sisi dikali sisi.");
addQ("MATEMATIKA", "SD", "Waktu", "Jika sekarang jam 08:30, jam berapakah 2 jam kemudian?", ["10:00", "09:30", "10:30", "11:30"], 2, "08:30 ditambah 2 jam menjadi 10:30.", "Tambahkan angka pada jam, menit tetap.");
// MATEMATIKA SD Lanjutan (5)
addQ("MATEMATIKA", "SD", "Pecahan", "Hasil dari 1/2 + 1/4 adalah...", ["2/6", "3/4", "2/4", "1/8"], 1, "Samakan penyebut menjadi 4: 2/4 + 1/4 = 3/4.", "Ubah pecahan 1/2 agar berpenyebut 4 terlebih dahulu.");
addQ("MATEMATIKA", "SD", "Uang", "Ibu membeli sayur seharga Rp 15.000 dan membayar dengan uang Rp 20.000. Berapa kembaliannya?", ["Rp 5.000", "Rp 15.000", "Rp 10.000", "Rp 25.000"], 0, "20.000 - 15.000 = 5.000.", "Lakukan pengurangan.");
addQ("MATEMATIKA", "SD", "Aritmetika", "100 dibagi 4 adalah...", ["20", "24", "25", "30"], 2, "100 / 4 = 25.", "Pikirkan tentang kepingan uang Rp100 yang ditukar dengan uang bernilai sama dalam 4 keping.");
addQ("MATEMATIKA", "SD", "Panjang", "1 meter sama dengan berapa centimeter?", ["10 cm", "100 cm", "1000 cm", "1 cm"], 1, "1 m = 100 cm.", "Ingat meteran kain.");
addQ("MATEMATIKA", "SD", "Bangun Datar", "Bangun datar yang memiliki 3 sisi disebut...", ["Segi empat", "Segi tiga", "Lingkaran", "Trapesium"], 1, "Bangun dengan 3 sisi adalah segitiga.", "Sesuai dengan namanya (tiga).");

// MATEMATIKA SMP (10)
addQ("MATEMATIKA", "SMP", "Aljabar", "Tentukan nilai x dari persamaan 2x + 5 = 15.", ["5", "10", "4", "3"], 0, "2x = 15 - 5 => 2x = 10 => x = 5.", "Pindahkan angka ke satu sisi dan x ke sisi lainnya.");
addQ("MATEMATIKA", "SMP", "Geometri", "Rumus keliling lingkaran adalah...", ["π x r", "2 x π x r", "π x r^2", "1/2 x alas x tinggi"], 1, "Keliling lingkaran menggunakan diameter (π x d) atau jari-jari (2 x π x r).", "Ingat angka 2 di depan rumus keliling!");
addQ("MATEMATIKA", "SMP", "Statistika", "Nilai rata-rata dari 4, 6, 8, dan 10 adalah...", ["7", "6", "8", "7.5"], 0, "(4+6+8+10)/4 = 28/4 = 7.", "Jumlahkan semua nilai lalu bagi dengan banyaknya data.");
addQ("MATEMATIKA", "SMP", "Himpunan", "Kumpulan hewan berkaki empat disebut...", ["Himpunan", "Bukan himpunan", "Irisan", "Gabungan"], 0, "Didefinisikan dengan jelas, jadi ini adalah himpunan.", "Apakah anggotanya dapat didefinisikan dengan jelas?");
addQ("MATEMATIKA", "SMP", "Aljabar", "Bentuk sederhana dari 3x + 2y - x + 4y adalah...", ["4x + 6y", "2x + 6y", "2x + 2y", "4x - 2y"], 1, "Gabungkan suku sejenis: (3x-x) + (2y+4y) = 2x + 6y.", "Kelompokkan variabel yang sama (x dengan x, y dengan y).");
addQ("MATEMATIKA", "SMP", "Perbandingan", "Perbandingan umur A dan B adalah 2:3. Jika jumlah umur mereka 25, umur A adalah...", ["10", "15", "5", "20"], 0, "A = 2/(2+3) * 25 = 10.", "Gunakan perbandingan A dibagi total perbandingan, lalu dikali jumlah umur.");
addQ("MATEMATIKA", "SMP", "Pythagoras", "Pada segitiga siku-siku dengan sisi penyiku 3cm dan 4cm, sisi miringnya adalah...", ["7 cm", "6 cm", "5 cm", "8 cm"], 2, "Akar dari (3^2 + 4^2) = Akar 25 = 5 cm.", "Gunakan dalil Pythagoras a kuadrat + b kuadrat = c kuadrat.");
addQ("MATEMATIKA", "SMP", "Peluang", "Peluang munculnya mata dadu 6 pada pelemparan sebuah dadu adalah...", ["1", "1/6", "1/2", "6"], 1, "Dadu memiliki 6 sisi, 6 muncul 1 kali, sehingga peluang 1/6.", "Berapa banyak mata dadu bernilai 6?");
addQ("MATEMATIKA", "SMP", "Aljabar", "Nilai dari 2^3 adalah...", ["6", "5", "8", "16"], 2, "2 x 2 x 2 = 8.", "Ingat, bukan 2 dikali 3, tapi 2 dikali 2 dikali 2.");
addQ("MATEMATIKA", "SMP", "Bangun Ruang", "Volume kubus dengan rusuk 3 cm adalah...", ["9 cm3", "18 cm3", "27 cm3", "81 cm3"], 2, "Volume = s x s x s = 3 x 3 x 3 = 27 cm3.", "Rumus kubus adalah sisi pangkat 3.");

// IPA SD (10)
addQ("IPA", "SD", "Makhluk Hidup", "Hewan pemakan tumbuhan disebut...", ["Karnivora", "Herbivora", "Omnivora", "Insektivora"], 1, "Herbivora adalah hewan yang makan tumbuhan.", "Coba ingat bahasa latin dari tumbuhan (herba).");
addQ("IPA", "SD", "Fotosintesis", "Bagian tumbuhan yang berfungsi untuk fotosintesis adalah...", ["Akar", "Batang", "Daun", "Bunga"], 2, "Daun mengandung klorofil untuk fotosintesis.", "Cari yang berwarna hijau pada tumbuhan.");
addQ("IPA", "SD", "Benda", "Benda cair yang didinginkan akan...", ["Membeku", "Mencair", "Menguap", "Menyublim"], 0, "Perubahan benda cair ke padat karena pendinginan disebut membeku.", "Sama seperti air yang dimasukkan ke kulkas.");
addQ("IPA", "SD", "Tata Surya", "Matahari terbit dari sebelah...", ["Barat", "Timur", "Utara", "Selatan"], 1, "Bumi berotasi sehingga matahari tampak terbit dari timur.", "Matahari terbit dari timur dan tenggelam di barat.");
addQ("IPA", "SD", "Panca Indera", "Organ tubuh manusia yang berfungsi untuk mendengar adalah...", ["Mata", "Hidung", "Telinga", "Lidah"], 2, "Telinga adalah organ panca indera pendengar.", "Coba pegang bagian tubuh di samping kepalamu.");
addQ("IPA", "SD", "Makhluk Hidup", "Tumbuhan bernapas menggunakan...", ["Insang", "Stomata", "Paru-paru", "Trakea"], 1, "Stomata (mulut daun) adalah alat pernapasan pada tumbuhan.", "Ada letaknya di daun.");
addQ("IPA", "SD", "Energi", "Sumber energi panas terbesar di bumi adalah...", ["Api", "Gunung Berapi", "Listrik", "Matahari"], 3, "Matahari adalah sumber energi panas dan cahaya terbesar bagi bumi.", "Berada di atas kita setiap siang.");
addQ("IPA", "SD", "Sifat Cahaya", "Pelangi terjadi karena peristiwa...", ["Pembiasan cahaya", "Pemantulan cahaya", "Perambatan lurus", "Cahaya menembus benda bening"], 0, "Cahaya matahari dibiaskan oleh titik-titik air hujan membentuk pelangi.", "Perubahan arah cahaya saat melewati medium yang berbeda.");
addQ("IPA", "SD", "Hewan", "Katak termasuk hewan...", ["Mamalia", "Reptil", "Amfibi", "Pisces"], 2, "Amfibi adalah hewan yang hidup di dua alam (air dan darat).", "Hidup di dua alam.");
addQ("IPA", "SD", "Kesehatan", "Vitamin yang baik untuk mata adalah...", ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], 0, "Vitamin A menjaga kesehatan mata, banyak pada wortel.", "Huruf awal alfabet.");

// IPA SMP (10)
addQ("IPA", "SMP", "Fisika", "Satuan gaya dalam SI (Standar Internasional) adalah...", ["Joule", "Newton", "Watt", "Pascal"], 1, "Satuan gaya dinamakan dari ilmuwan Isaac Newton.", "Ingat ilmuwan yang kejatuhan apel?");
addQ("IPA", "SMP", "Biologi", "Sel darah merah manusia berfungsi untuk mengangkut...", ["Oksigen", "Karbondioksida", "Sari makanan", "Urin"], 0, "Eritrosit atau sel darah merah mengikat oksigen melalui hemoglobin.", "Dibutuhkan manusia untuk bernapas.");
addQ("IPA", "SMP", "Kimia", "Rumus kimia dari air adalah...", ["CO2", "O2", "H2O", "NaCl"], 2, "Air terdiri dari dua atom Hidrogen dan satu atom Oksigen.", "Sering juga disebut air mineral/air putih dengan rumus ini.");
addQ("IPA", "SMP", "Tata Surya", "Planet terbesar di tata surya kita adalah...", ["Bumi", "Mars", "Saturnus", "Yupiter"], 3, "Yupiter adalah raksasa gas dan planet terbesar.", "Terdapat bintik merah raksasa di permukaannya.");
addQ("IPA", "SMP", "Fisika", "Energi yang dimiliki benda karena posisinya atau ketinggiannya disebut...", ["Energi Kinetik", "Energi Mekanik", "Energi Panas", "Energi Potensial"], 3, "Energi potensial gravitasi berkaitan dengan ketinggian benda.", "Kata dasarnya adalah 'potensi' atau kemungkinan yang tersimpan.");
addQ("IPA", "SMP", "Biologi", "Sistem saraf pusat pada manusia terdiri dari...", ["Otak dan sumsum tulang belakang", "Jantung dan paru-paru", "Saraf simpatis", "Saraf sensorik"], 0, "Otak dan sumsum tulang belakang adalah pusat pengendali saraf manusia.", "Organ yang berada di dalam tengkorak kepala dan tulang punggung.");
addQ("IPA", "SMP", "Fisika", "Perpindahan kalor melalui zat padat tanpa disertai perpindahan partikelnya disebut...", ["Konveksi", "Radiasi", "Konduksi", "Isolasi"], 2, "Konduksi terjadi pada benda padat seperti logam.", "Berbeda dengan konveksi pada zat cair.");
addQ("IPA", "SMP", "Kimia", "Zat yang bersifat asam memiliki pH...", ["Lebih dari 7", "Kurang dari 7", "Sama dengan 7", "Nol"], 1, "pH di bawah 7 adalah asam, 7 netral, dan di atas 7 basa.", "Semakin kecil angka pH-nya, semakin kuat asamnya.");
addQ("IPA", "SMP", "Fisika", "Bunyi tidak dapat merambat melalui...", ["Air", "Besi", "Udara", "Ruang Hampa"], 3, "Gelombang mekanik butuh medium, ruang hampa tidak punya medium.", "Seperti di luar angkasa.");
addQ("IPA", "SMP", "Biologi", "Proses pelepasan sel telur dari ovarium disebut...", ["Fertilisasi", "Menstruasi", "Ovulasi", "Kopulasi"], 2, "Ovulasi adalah proses pelepasan sel telur (ovum) matang.", "Berasal dari kata ovum.");

// PPKN SD (10)
addQ("PPKN", "SD", "Pancasila", "Lambang sila ke-3 Pancasila adalah...", ["Bintang", "Rantai", "Pohon Beringin", "Kepala Banteng"], 2, "Persatuan Indonesia dilambangkan dengan Pohon Beringin.", "Bentuknya rindang dan besar.");
addQ("PPKN", "SD", "Sikap", "Membantu teman yang sedang kesulitan merupakan wujud sikap...", ["Tolong-menolong", "Mandiri", "Pemberani", "Disiplin"], 0, "Membantu orang lain adalah sikap tolong menolong.", "Kata lain dari saling membantu.");
addQ("PPKN", "SD", "Aturan", "Salah satu tata tertib di sekolah adalah...", ["Datang terlambat", "Membuang sampah di laci", "Memakai seragam lengkap", "Mencontek saat ujian"], 2, "Seragam sekolah merupakan aturan wajib agar terlihat rapi dan disiplin.", "Biasanya dicek oleh guru saat upacara.");
addQ("PPKN", "SD", "Kerukunan", "Semboyan bangsa Indonesia adalah...", ["Tut Wuri Handayani", "Bhinneka Tunggal Ika", "Pancasila", "Merdeka"], 1, "Semboyan yang tertulis pada pita burung Garuda.", "Artinya berbeda-beda tetapi tetap satu jua.");
addQ("PPKN", "SD", "Hak & Kewajiban", "Mendapatkan pelajaran dari guru adalah contoh ... murid.", ["Kewajiban", "Hak", "Tugas", "Larangan"], 1, "Hak adalah sesuatu yang harus kita dapatkan.", "Bukan tugas yang harus dikerjakan, melainkan yang diperoleh.");
addQ("PPKN", "SD", "Pancasila", "Bunyi sila ke-1 Pancasila adalah...", ["Kemanusiaan yang adil dan beradab", "Persatuan Indonesia", "Ketuhanan Yang Maha Esa", "Keadilan sosial bagi seluruh rakyat Indonesia"], 2, "Sila pertama berhubungan dengan Tuhan/Agama.", "Dilambangkan dengan Bintang.");
addQ("PPKN", "SD", "Sikap", "Bila melakukan kesalahan, kita harus...", ["Marah", "Bersembunyi", "Minta maaf", "Menangis"], 2, "Meminta maaf adalah sikap berani dan terpuji saat melakukan kesalahan.", "Berani mengakui perbuatan yang salah.");
addQ("PPKN", "SD", "Nasionalisme", "Lagu kebangsaan negara Indonesia adalah...", ["Indonesia Raya", "Bagimu Negeri", "Hari Merdeka", "Satu Nusa Satu Bangsa"], 0, "Indonesia Raya diciptakan oleh W.R. Supratman.", "Selalu dinyanyikan saat upacara bendera.");
addQ("PPKN", "SD", "Kerukunan", "Bermusyawarah dilakukan untuk mencapai...", ["Kemenangan", "Mufakat", "Kekayaan", "Pertengkaran"], 1, "Mufakat (kesepakatan bersama) adalah tujuan dari musyawarah.", "Sesuai dengan nilai sila ke-4.");
addQ("PPKN", "SD", "Kewajiban", "Menjaga kebersihan lingkungan rumah adalah tanggung jawab...", ["Ketua RT", "Ayah saja", "Petugas sampah", "Seluruh anggota keluarga"], 3, "Kebersihan rumah adalah tugas dan tanggung jawab seluruh penghuni rumah.", "Bukan cuma tugas satu orang.");

// PPKN SMP (10)
addQ("PPKN", "SMP", "Konstitusi", "UUD 1945 disahkan pada tanggal...", ["17 Agustus 1945", "18 Agustus 1945", "1 Juni 1945", "20 Mei 1908"], 1, "UUD 1945 disahkan sehari setelah Proklamasi oleh PPKI.", "Sehari setelah Indonesia merdeka.");
addQ("PPKN", "SMP", "Pancasila", "Pancasila dirumuskan oleh panitia yang disebut...", ["BPUPKI", "PPKI", "Panitia Sembilan", "Budi Utomo"], 2, "Panitia Sembilan menghasilkan Piagam Jakarta yang menjadi cikal bakal Pancasila.", "Anggotanya terdiri dari sembilan orang tokoh.");
addQ("PPKN", "SMP", "Demokrasi", "Kekuasaan tertinggi di negara demokrasi berada di tangan...", ["Presiden", "MPR", "Rakyat", "Mahkamah Agung"], 2, "Demokrasi dari rakyat, oleh rakyat, untuk rakyat.", "Berasal dari kata demos (rakyat) dan kratos (kekuasaan).");
addQ("PPKN", "SMP", "HAM", "Hak Asasi Manusia berlaku untuk...", ["Warga negara asli saja", "Hanya pejabat pemerintah", "Setiap manusia tanpa terkecuali", "Hanya orang dewasa"], 2, "HAM bersifat universal dan melekat pada setiap orang sejak lahir.", "Tidak memandang ras, warna kulit, atau suku.");
addQ("PPKN", "SMP", "Otonomi Daerah", "Pelaksanaan otonomi daerah di Indonesia diatur dalam UU Nomor...", ["UU No 23 Tahun 2014", "UU No 20 Tahun 2003", "UU No 39 Tahun 1999", "UU No 14 Tahun 2005"], 0, "UU Pemerintahan Daerah mengatur sistem otonomi daerah saat ini.", "Pilihlah tahun yang paling modern di opsi (2014).");
addQ("PPKN", "SMP", "Ideologi", "Pancasila berfungsi sebagai pandangan hidup bangsa, artinya...", ["Hanya dihafalkan saja", "Sebagai pedoman dalam kehidupan sehari-hari", "Sebagai alat berpolitik", "Simbol negara untuk dipajang"], 1, "Nilai-nilai Pancasila menjadi pedoman bertingkah laku bangsa Indonesia.", "Menjadi pedoman.");
addQ("PPKN", "SMP", "Hukum", "Negara Indonesia adalah negara hukum. Hal ini ditegaskan dalam UUD 1945 Pasal...", ["Pasal 1 ayat 1", "Pasal 1 ayat 2", "Pasal 1 ayat 3", "Pasal 2"], 2, "Pasal 1 ayat 3 berbunyi 'Negara Indonesia adalah negara hukum'.", "Bagian dari Pasal 1.");
addQ("PPKN", "SMP", "Lembaga Negara", "Lembaga negara yang bertugas membuat undang-undang adalah...", ["Presiden", "DPR", "Mahkamah Agung", "KPK"], 1, "DPR memegang kekuasaan legislatif untuk membuat UU.", "Dewan Perwakilan Rakyat.");
addQ("PPKN", "SMP", "Sejarah", "Hari Kebangkitan Nasional diperingati setiap tanggal 20 Mei. Hal ini berkaitan dengan berdirinya organisasi...", ["Sarekat Islam", "Budi Utomo", "Indische Partij", "Perhimpunan Indonesia"], 1, "Budi Utomo berdiri pada 20 Mei 1908.", "Organisasi pemuda pertama di Indonesia masa penjajahan.");
addQ("PPKN", "SMP", "Kewajiban", "Setiap warga negara wajib membayar pajak. Ini merupakan wujud pengamalan kewajiban untuk...", ["Kesejahteraan diri sendiri", "Pembangunan negara", "Keuntungan pejabat", "Hukuman denda"], 1, "Pajak digunakan untuk membangun jalan, sekolah, dan kepentingan negara lainnya.", "Uangnya untuk membangun bangsa.");

// BAHASA_INGGRIS SD (10)
addQ("BAHASA_INGGRIS", "SD", "Vocabulary", "Apa bahasa Inggris dari 'Kucing'?", ["Dog", "Cat", "Bird", "Fish"], 1, "Cat berarti kucing dalam bahasa Inggris.", "Mengeong-ngeong.");
addQ("BAHASA_INGGRIS", "SD", "Greetings", "Bagaimana kita mengucapkan 'Selamat Pagi'?", ["Good afternoon", "Good evening", "Good morning", "Good night"], 2, "Morning adalah pagi hari.", "Berlaku sejak terbit fajar.");
addQ("BAHASA_INGGRIS", "SD", "Numbers", "Bahasa Inggris dari angka '15' adalah...", ["Five", "Fifteen", "Fifty", "Fifty-five"], 1, "15 adalah fifteen. Ingat bukan fiveteen.", "Akhirannya '-teen' untuk angka belasan.");
addQ("BAHASA_INGGRIS", "SD", "Colors", "Apa bahasa Inggris dari warna 'Kuning'?", ["Red", "Green", "Blue", "Yellow"], 3, "Yellow berarti warna kuning.", "Warnanya sama seperti warna matahari terang.");
addQ("BAHASA_INGGRIS", "SD", "Family", "Ibu dalam bahasa Inggris adalah...", ["Father", "Mother", "Brother", "Sister"], 1, "Mother artinya ibu.", "Huruf awalnya M.");
addQ("BAHASA_INGGRIS", "SD", "Animals", "Hewan yang memiliki belalai panjang adalah...", ["Tiger", "Elephant", "Monkey", "Snake"], 1, "Elephant artinya Gajah.", "Ukurannya sangat besar.");
addQ("BAHASA_INGGRIS", "SD", "Body Parts", "Mata dalam bahasa Inggris disebut...", ["Ear", "Nose", "Eye", "Mouth"], 2, "Eye berarti mata.", "Kita menggunakan organ ini untuk melihat (see).");
addQ("BAHASA_INGGRIS", "SD", "Verbs", "Apa bahasa Inggris dari 'Berenang'?", ["Run", "Swim", "Jump", "Eat"], 1, "Swim berarti berenang.", "Dilakukan di air.");
addQ("BAHASA_INGGRIS", "SD", "Fruits", "Buah apel dalam bahasa Inggris adalah...", ["Apple", "Orange", "Banana", "Grape"], 0, "Apple artinya apel.", "Perusahaannya terkenal membuat iPhone.");
addQ("BAHASA_INGGRIS", "SD", "Things", "Buku dalam bahasa Inggris adalah...", ["Pen", "Pencil", "Book", "Bag"], 2, "Book berarti buku.", "Kita membacanya.");

// BAHASA_INGGRIS SMP (10)
addQ("BAHASA_INGGRIS", "SMP", "Grammar", "She _____ reading a book right now.", ["is", "am", "are", "do"], 0, "Untuk subjek tunggal (She/He/It) pada present continuous menggunakan 'is'.", "Pasangan to-be untuk 'She'.");
addQ("BAHASA_INGGRIS", "SMP", "Vocabulary", "The synonym of 'Happy' is...", ["Sad", "Glad", "Angry", "Bored"], 1, "Glad dan Happy memiliki arti yang sama yaitu senang/bahagia.", "Pilihlah kata yang berawalan 'G'.");
addQ("BAHASA_INGGRIS", "SMP", "Tenses", "I _____ to the market yesterday.", ["go", "goes", "went", "gone"], 2, "Bentuk lampau (Past Tense) dari 'go' adalah 'went'.", "Kata kerjanya harus bentuk ke-2 (V2) karena ada kata 'yesterday'.");
addQ("BAHASA_INGGRIS", "SMP", "Pronoun", "This book belongs to me. It is _____ book.", ["my", "mine", "me", "I"], 0, "Sebelum kata benda (book), kita menggunakan possessive adjective 'my'.", "Menyatakan kepemilikan sebelum kata bendanya (bukan di akhir kalimat).");
addQ("BAHASA_INGGRIS", "SMP", "Preposition", "The cat is hiding _____ the table.", ["on", "under", "in", "at"], 1, "Kucing biasanya bersembunyi 'di bawah' meja.", "'Di bawah' bahasa inggrisnya apa?");
addQ("BAHASA_INGGRIS", "SMP", "Modals", "You _____ study hard to pass the exam.", ["can", "must", "may", "would"], 1, "'Must' menunjukkan sebuah kewajiban atau keharusan.", "Kamu 'harus' belajar giat.");
addQ("BAHASA_INGGRIS", "SMP", "Adjective", "An elephant is _____ than a mouse.", ["big", "biggest", "bigger", "the big"], 2, "Comparative form untuk membandingkan dua hal menggunakan akhiran -er.", "Lebih besar.");
addQ("BAHASA_INGGRIS", "SMP", "Question Word", "_____ is your name?", ["Who", "Where", "When", "What"], 3, "'What' digunakan untuk menanyakan informasi benda atau nama.", "Apa namamu?");
addQ("BAHASA_INGGRIS", "SMP", "Vocabulary", "The antonym of 'Hot' is...", ["Warm", "Boiling", "Cold", "Dry"], 2, "Antonym/lawan kata dari panas adalah dingin (Cold).", "Kalau tidak panas, maka airnya...?");
addQ("BAHASA_INGGRIS", "SMP", "Conjunction", "I wanted to go out, _____ it was raining.", ["and", "but", "so", "because"], 1, "'But' digunakan untuk menggabungkan dua kalimat yang bertentangan.", "Artinya 'tetapi'.");

fs.writeFileSync(path.join(__dirname, 'db.json'), JSON.stringify(db, null, 2), 'utf8');
console.log("Generated 80 questions to db.json successfully!");
