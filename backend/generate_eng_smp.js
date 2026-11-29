const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Filter out old SMP BAHASA_INGGRIS just in case
db.questionBank = (db.questionBank || []).filter(q => !(q.subject === 'BAHASA_INGGRIS' && q.gradeLevel === 'SMP'));
const questions = db.questionBank;

let idCounter = 16000;

function addQ(cLevel, topic, qText, options, answerIdx, exp, hint) {
  questions.push({
    id: `eng_smp${cLevel}_${idCounter++}`,
    subject: 'BAHASA_INGGRIS',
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
const k7c1 = "Chapter 1: About Me";
addQ(7, k7c1, 'The correct expression to introduce yourself to others is...', ['Good bye, see you later', 'Hello, let me introduce myself. My name is Budi', 'What is your name?', 'I don\'t know you'], 1, 'Introduce myself = Memperkenalkan diri.', 'Let me introduce myself.');
addQ(7, k7c1, 'Andi: "Hi, I am Andi. What is your name?"\nSita: "..."', ['My name is Sita', 'I am fine', 'How do you do', 'I live in Jakarta'], 0, 'Sita menjawab nama dirinya.', 'Nama saya Sita.');
addQ(7, k7c1, '"I have a brother. ... name is Doni." The correct possessive adjective is...', ['Her', 'His', 'My', 'Your'], 1, 'Brother = Saudara laki-laki (He), maka milik dia = His.', 'H-i-s.');
addQ(7, k7c1, '"Sita and I are students. ... study at SMP 1." The correct subject pronoun is...', ['They', 'We', 'She', 'He'], 1, 'Sita and I = Kami (We).', 'W-e (Kami).');
addQ(7, k7c1, 'Which one is the correct response to "Where do you live?"', ['I am 13 years old', 'My hobby is reading', 'I live on Jalan Merdeka', 'I am a student'], 2, 'Where do you live menanyakan alamat/tempat tinggal.', 'Alamat rumah.');
addQ(7, k7c1, '"I like swimming and reading." The sentence tells us about someone\'s...', ['Name', 'Age', 'Hobby (Kegemaran)', 'Address'], 2, 'Like + doing something = Hobby.', 'Hobi / Kegemaran.');
addQ(7, k7c1, '"Mr. Budi is my teacher. I like ... very much." The correct object pronoun is...', ['He', 'His', 'Him', 'Them'], 2, 'Object pronoun untuk He adalah Him.', 'H-i-m.');
addQ(7, k7c1, 'How do you say "Umur saya 12 tahun" in English?', ['My age are 12', 'I am 12 years old', 'I have 12 years', 'I am 12 year'], 1, 'I am [number] years old.', 'I am ... years old.');
addQ(7, k7c1, 'Which word is a Pronoun (Kata ganti)?', ['Beautiful', 'They', 'Run', 'Quickly'], 1, 'They, We, I, You, He, She, It adalah Pronouns.', 'T-h-e-y.');
addQ(7, k7c1, '"Nice to meet you." The best response is...', ['See you later', 'Nice to meet you too', 'How are you', 'I am fine'], 1, 'Dibalas dengan ucapan yang sama ditambahi "too" (juga).', 'Nice to meet you too.');

const k7c2 = "Chapter 2: Culinary and Me";
addQ(7, k7c2, 'If a food has a lot of chili, it tastes...', ['Sweet', 'Spicy (Pedas)', 'Salty', 'Sour'], 1, 'Spicy/Hot = Pedas karena cabai (chili).', 'Pedas.');
addQ(7, k7c2, 'The taste of a lemon is usually...', ['Sweet', 'Salty', 'Sour (Asam)', 'Bitter'], 2, 'Sour = Asam.', 'Asam.');
addQ(7, k7c2, 'The taste of sea water or salt is...', ['Salty (Asin)', 'Sweet', 'Bitter', 'Spicy'], 0, 'Salty = Asin (berasal dari kata salt/garam).', 'Asin.');
addQ(7, k7c2, 'The taste of dark coffee without sugar or traditional medicine (jamu) is...', ['Sweet', 'Spicy', 'Bitter (Pahit)', 'Salty'], 2, 'Bitter = Pahit.', 'Pahit.');
addQ(7, k7c2, '"Fried rice" in Indonesian is...', ['Nasi rebus', 'Mie goreng', 'Nasi goreng', 'Ayam goreng'], 2, 'Fried = Goreng, Rice = Nasi.', 'Nasi goreng.');
addQ(7, k7c2, 'Which sentence shows a "dislike" (ketidaksukaan)?', ['I love chocolate', 'I enjoy drinking tea', 'I hate eating vegetables (Saya benci makan sayur)', 'I really like pizza'], 2, 'Hate = Benci / Tidak suka.', 'Ada kata Hate / Don\'t like.');
addQ(7, k7c2, 'Which food is considered a "traditional food" in Indonesia?', ['Hamburger', 'Pizza', 'Rendang', 'Spaghetti'], 2, 'Rendang adalah makanan tradisional dari Sumatera Barat.', 'Makanan daging dari Minang.');
addQ(7, k7c2, '"The fried chicken is very ... (renyah/garing)." The correct adjective is...', ['Crispy', 'Soft', 'Sweet', 'Wet'], 0, 'Crispy = Renyah/Garing.', 'C-r-i-s-p-y.');
addQ(7, k7c2, 'If you want to say "Saya suka nasi goreng", you say...', ['I hate fried rice', 'I like fried rice', 'I don\'t want fried rice', 'Fried rice is bad'], 1, 'I like = Saya suka.', 'I like...');
addQ(7, k7c2, '"Beverages" is another word for...', ['Foods', 'Snacks', 'Drinks (Minuman)', 'Fruits'], 2, 'Beverage = Minuman.', 'Minuman (Drinks).');

const k7c3 = "Chapter 3: Home Sweet Home";
addQ(7, k7c3, 'The room where we cook food is called the...', ['Living room', 'Bedroom', 'Kitchen', 'Bathroom'], 2, 'Kitchen = Dapur.', 'Dapur.');
addQ(7, k7c3, 'A place to take a bath and wash your face is the...', ['Garage', 'Bathroom', 'Dining room', 'Kitchen'], 1, 'Bathroom = Kamar mandi.', 'Kamar mandi.');
addQ(7, k7c3, 'A room where the family eats meals together is the...', ['Dining room (Ruang makan)', 'Bedroom', 'Living room', 'Garage'], 0, 'Dining = Makan.', 'Ruang makan.');
addQ(7, k7c3, 'The preposition "behind" means...', ['Di depan', 'Di sebelah', 'Di belakang', 'Di bawah'], 2, 'Behind = Di belakang.', 'Lawan dari In front of.');
addQ(7, k7c3, '"The cat is ... the table." (Kucing bersembunyi di bagian bawah meja)', ['on', 'under', 'in', 'above'], 1, 'Under = Di bawah.', 'Under.');
addQ(7, k7c3, 'Which of the following is furniture usually found in a living room?', ['Stove (Kompor)', 'Sofa and Television', 'Bed and Wardrobe', 'Toilet'], 1, 'Sofa dan TV ada di ruang tamu.', 'Sofa dan TV.');
addQ(7, k7c3, 'A large cupboard where you hang or store your clothes is called a...', ['Table', 'Chair', 'Wardrobe (Lemari Pakaian)', 'Refrigerator'], 2, 'Wardrobe = Lemari baju.', 'W-a-r-d-r-o-b-e.');
addQ(7, k7c3, '"The TV is ... the wall." (TV menempel di permukaan dinding).', ['in', 'under', 'on', 'behind'], 2, 'Menempel di permukaan = On.', 'O-n.');
addQ(7, k7c3, 'A tool to keep food and drinks cold is a...', ['Washing machine', 'Refrigerator (Kulkas)', 'Stove', 'Oven'], 1, 'Kulkas (Lemari Es).', 'Kulkas.');
addQ(7, k7c3, 'If you want to read a book comfortably before sleeping, you put a ... on your bedside table.', ['Lamp', 'Stove', 'Sink', 'Sofa'], 0, 'Lamp = Lampu (untuk membaca).', 'Lampu tidur/baca.');

const k7c4 = "Chapter 4: My School Activities";
addQ(7, k7c4, 'A subject where you learn about numbers and counting is...', ['English', 'Mathematics (Math)', 'Science', 'History'], 1, 'Math = Matematika.', 'Matematika.');
addQ(7, k7c4, 'A subject where you learn about plants, animals, physics, and chemistry is...', ['Science (IPA)', 'Social Studies (IPS)', 'Art', 'Physical Education'], 0, 'Science = Ilmu Pengetahuan Alam (IPA).', 'IPA.');
addQ(7, k7c4, 'A place in the school where you can read and borrow books is the...', ['Canteen', 'Library', 'Laboratory', 'Teacher\'s Office'], 1, 'Library = Perpustakaan.', 'Perpustakaan.');
addQ(7, k7c4, 'If the time is 10:15, you can say...', ['It is quarter to ten', 'It is quarter past ten', 'It is half past ten', 'It is ten o\'clock'], 1, '15 = Quarter, Lewat = Past.', 'Quarter past ten.');
addQ(7, k7c4, 'If the time is 08:30, you say...', ['It is half past eight', 'It is quarter past eight', 'It is half to eight', 'It is eight thirty-five'], 0, '30 = Half, Lewat = Past.', 'Half past eight.');
addQ(7, k7c4, '"I usually ... (pergi) to school at 6:30 AM." (Simple Present for routine)', ['goes', 'go', 'went', 'going'], 1, 'Subjek I, You, We, They menggunakan Verb 1 tanpa -s.', 'Go (tanpa akhiran).');
addQ(7, k7c4, 'Tono ... (belajar) English every Monday.', ['study', 'studying', 'studies', 'studied'], 2, 'Subjek He (Tono) menggunakan Verb 1 + s/es.', 'Ada akhiran -es (studies).');
addQ(7, k7c4, '"Physical Education" (PE) in Indonesian school is...', ['Pendidikan Jasmani / Olahraga (PJOK)', 'Seni Budaya', 'Pendidikan Agama', 'Bahasa Indonesia'], 0, 'PE = Pelajaran Olahraga.', 'Olahraga.');
addQ(7, k7c4, 'The day after Tuesday is...', ['Monday', 'Wednesday (Rabu)', 'Thursday', 'Friday'], 1, 'Tuesday = Selasa, Wednesday = Rabu.', 'Rabu.');
addQ(7, k7c4, 'What do you usually do in the School Laboratory?', ['Eat lunch', 'Read novels', 'Do science experiments', 'Play football'], 2, 'Laboratory = Tempat praktikum/eksperimen sains.', 'Praktikum IPA.');

const k7c5 = "Chapter 5: This is My School";
addQ(7, k7c5, 'A text that describes a particular person, place, or thing is called a...', ['Narrative Text', 'Descriptive Text', 'Recount Text', 'Procedure Text'], 1, 'Describe = Mendeskripsikan.', 'Descriptive.');
addQ(7, k7c5, 'To give a direction "Lurus saja", you say...', ['Turn left', 'Go straight', 'Turn right', 'Go back'], 1, 'Straight = Lurus.', 'Go straight.');
addQ(7, k7c5, '"The library is next to the principal\'s office." "Principal\'s office" means...', ['Kantor guru', 'Ruang kelas', 'Kantor Kepala Sekolah', 'Kantin'], 2, 'Principal = Kepala Sekolah.', 'Kepala Sekolah.');
addQ(7, k7c5, 'If you want to go to the second floor, you have to go up the...', ['Window', 'Stairs (Tangga)', 'Door', 'Wall'], 1, 'Stairs = Tangga.', 'Tangga.');
addQ(7, k7c5, 'Which adjective is suitable to describe a clean school?', ['Dirty', 'Messy', 'Clean and tidy (Bersih dan rapi)', 'Dark'], 2, 'Clean = Bersih, Tidy = Rapi.', 'Bersih & Rapi.');
addQ(7, k7c5, '"Excuse me, could you tell me the ... to the library?"', ['Name', 'Way (Jalan/Arah)', 'Book', 'Time'], 1, 'Menanyakan jalan (the way).', 'Way (Jalan).');
addQ(7, k7c5, '"Go upstairs" means...', ['Turun tangga', 'Naik ke lantai atas', 'Keluar ruangan', 'Masuk ruangan'], 1, 'Up = Atas, Stairs = Tangga.', 'Naik ke atas.');
addQ(7, k7c5, 'The room where students usually gather to have a flag ceremony is the...', ['School yard (Lapangan sekolah)', 'Canteen', 'Library', 'Toilet'], 0, 'Yard/Field = Lapangan terbuka.', 'Lapangan.');
addQ(7, k7c5, 'In a descriptive text, we usually use...', ['Past Tense', 'Present Tense (Mendeskripsikan fakta saat ini)', 'Future Tense', 'Past Continuous'], 1, 'Deskripsi fakta selalu menggunakan Simple Present Tense.', 'Present Tense.');
addQ(7, k7c5, 'The opposite of "Wide" (Lebar/Luas) is...', ['Big', 'Narrow (Sempit)', 'Large', 'Clean'], 1, 'Narrow = Sempit.', 'Sempit.');

const k7c6 = "Chapter 6: Visiting Tourism Spots";
addQ(7, k7c6, 'A text that tells about past experiences (like a holiday) is called a...', ['Descriptive Text', 'Recount Text', 'Procedure Text', 'Narrative Text'], 1, 'Recount = Menceritakan ulang kejadian nyata di masa lalu.', 'Recount.');
addQ(7, k7c6, 'Recount text always uses...', ['Simple Present Tense', 'Simple Past Tense', 'Future Tense', 'Present Continuous Tense'], 1, 'Menceritakan masa lalu = Past Tense.', 'Past Tense.');
addQ(7, k7c6, 'The past tense (Verb 2) of "Visit" is...', ['Visit', 'Visiting', 'Visited (Regular verb)', 'Visits'], 2, 'Visit adalah regular verb (+ed).', 'Ada akhiran -ed.');
addQ(7, k7c6, 'The past tense (Verb 2) of "See" is...', ['See', 'Seed', 'Saw (Irregular verb)', 'Seeing'], 2, 'See berubah menjadi Saw.', 'S-a-w.');
addQ(7, k7c6, 'Last holiday, I ... (pergi) to Bali with my family.', ['go', 'goes', 'went', 'going'], 2, 'Verb 2 dari Go adalah Went.', 'W-e-n-t.');
addQ(7, k7c6, 'We ... (mengambil) a lot of photos at the beach yesterday.', ['take', 'takes', 'took', 'taking'], 2, 'Verb 2 dari Take adalah Took.', 'T-o-o-k.');
addQ(7, k7c6, 'An example of a historical tourism spot (tempat wisata sejarah) is...', ['Mall', 'Borobudur Temple', 'Swimming pool', 'Supermarket'], 1, 'Candi Borobudur penuh nilai sejarah kuno.', 'Candi.');
addQ(7, k7c6, 'An example of a natural tourism spot (wisata alam) is...', ['Museum', 'Kuta Beach', 'Library', 'Post Office'], 1, 'Pantai adalah wisata alam.', 'Pantai.');
addQ(7, k7c6, '"It was very fun." The word "fun" means...', ['Menyedihkan', 'Membosankan', 'Menyenangkan', 'Menakutkan'], 2, 'Fun = Menyenangkan / Seru.', 'Menyenangkan.');
addQ(7, k7c6, 'The structure of a Recount Text is...', ['Orientation - Events - Reorientation', 'Goal - Materials - Steps', 'Identification - Description', 'Orientation - Complication - Resolution'], 0, 'Orientation (Pembuka) -> Events (Kejadian) -> Reorientation (Penutup).', 'Orientation -> Events -> Reorientation.');


// =================== KELAS 8 ===================
const k8c1 = "Chapter 1: Celebrating Independence Day";
addQ(8, k8c1, 'Indonesia\'s Independence Day is celebrated on...', ['August 17th', 'April 21st', 'May 2nd', 'October 28th'], 0, '17 Agustus.', 'Bulan Agustus.');
addQ(8, k8c1, 'A traditional game often played during Independence Day where people climb a greased pole to get prizes is called...', ['Sack race (Balap karung)', 'Tug of war (Tarik tambang)', 'Panjat Pinang', 'Cracker eating contest (Lomba makan kerupuk)'], 2, 'Panjat pohon pinang yang dilumuri oli.', 'Panjat pohon pinang.');
addQ(8, k8c1, '"Sack race" in Indonesian is...', ['Tarik tambang', 'Balap karung', 'Panjat pinang', 'Lomba kelereng'], 1, 'Sack = Karung, Race = Balapan.', 'Balapan pakai karung.');
addQ(8, k8c1, '"Tug of war" in Indonesian is...', ['Balap karung', 'Lomba makan kerupuk', 'Tarik tambang', 'Balap bakiak'], 2, 'Tug = Tarik, saling tarik menarik tali.', 'Tarik tali.');
addQ(8, k8c1, '"I was watching the parade ... my friend called me." (Gabungan Past Continuous dan Simple Past)', ['when', 'while', 'because', 'so'], 0, 'When diikuti Simple Past Tense (kejadian yang menyela).', 'When (Ketika).');
addQ(8, k8c1, '"... we were playing sack race, it suddenly rained." (Kejadian yang sedang berlangsung lama)', ['When', 'While (Sementara/Selagi)', 'But', 'And'], 1, 'While diikuti oleh Past Continuous (were playing).', 'While.');
addQ(8, k8c1, 'The past tense of "Win" (Menang) is...', ['Winned', 'Won', 'Winning', 'Wins'], 1, 'Win menjadi Won (Irregular verb).', 'W-o-n.');
addQ(8, k8c1, 'Last year, our team ... (memenangkan) the tug of war competition.', ['win', 'won', 'wins', 'winning'], 1, 'Verb 2 dari win adalah won.', 'W-o-n.');
addQ(8, k8c1, 'The purpose of recounting Independence Day experience is to...', ['Tell how to make something', 'Describe a person', 'Retell past events / experiences (Menceritakan ulang pengalaman masa lalu)', 'Entertain the readers with a fairy tale'], 2, 'Menceritakan kembali kejadian nyata (Recount).', 'Menceritakan pengalaman.');
addQ(8, k8c1, '"Cracker eating contest" means...', ['Lomba balap lari', 'Lomba makan kerupuk', 'Lomba nyanyi', 'Lomba tarik tambang'], 1, 'Cracker = Kerupuk.', 'Lomba makan kerupuk.');

const k8c2 = "Chapter 2: Kindness Begins with Me";
addQ(8, k8c2, 'In a Recount Text, the first paragraph that introduces the Who, Where, and When is called...', ['Events', 'Re-orientation', 'Orientation (Pengenalan)', 'Complication'], 2, 'Orientation adalah pembukaan (pengenalan tokoh, tempat, waktu).', 'Orientation.');
addQ(8, k8c2, 'The paragraph that tells the sequence of what happened in a Recount Text is called...', ['Orientation', 'Events (Kejadian-kejadian)', 'Re-orientation', 'Resolution'], 1, 'Events = Rangkaian peristiwa/kejadian.', 'Events.');
addQ(8, k8c2, 'The concluding paragraph that tells the writer\'s personal comment or feeling at the end of a Recount Text is...', ['Events', 'Re-orientation', 'Orientation', 'Steps'], 1, 'Re-orientation = Penutup / Komentar akhir.', 'Re-orientation.');
addQ(8, k8c2, 'Which of the following is a Time Connector (kata hubung waktu) used to show sequence?', ['Because', 'Therefore', 'Next / Then (Kemudian)', 'However'], 2, 'Next, Then, After that, Finally digunakan untuk mengurutkan kejadian.', 'Next / Then.');
addQ(8, k8c2, 'To show the last event, we usually use the connector...', ['First', 'Second', 'Finally (Akhirnya)', 'Then'], 2, 'Finally = Pada akhirnya.', 'Finally.');
addQ(8, k8c2, '"First, I woke up early. ..., I took a bath." The best connector is...', ['Finally', 'Then / After that', 'Because', 'But'], 1, 'Kemudian / Setelah itu.', 'Then.');
addQ(8, k8c2, '"I helped an old lady cross the street yesterday. I felt very happy." This sentence belongs to which part of recount text?', ['Re-orientation (Komentar/perasaan pribadi penulis)', 'Events', 'Orientation', 'Goal'], 0, 'Menyatakan perasaan akhir penulis (Re-orientation).', 'Re-orientation (Perasaan akhir).');
addQ(8, k8c2, 'The word "Kindness" means...', ['Kemarahan', 'Kebaikan hati', 'Kesedihan', 'Ketakutan'], 1, 'Kind = Baik, Kindness = Kebaikan.', 'Kebaikan.');
addQ(8, k8c2, 'The past tense of "Help" is...', ['Helping', 'Helps', 'Helped', 'Holp'], 2, 'Help adalah regular verb (+ed).', 'Akhiran -ed.');
addQ(8, k8c2, 'The past tense of "Feel" (Merasa) is...', ['Feelt', 'Felt', 'Feeling', 'Feels'], 1, 'Feel berubah menjadi Felt (Irregular verb).', 'F-e-l-t.');

const k8c3 = "Chapter 3: Look at the Health Signs";
addQ(8, k8c3, 'To express an OBLIGATION (Keharusan kuat/aturan), we use the modal...', ['Must (Harus)', 'Can (Bisa)', 'May (Boleh)', 'Might (Mungkin)'], 0, 'Must = Wajib/Harus.', 'M-u-s-t.');
addQ(8, k8c3, 'To express a PROHIBITION (Larangan), we use the modal...', ['Should', 'Must not / Mustn\'t (Tidak boleh)', 'Can', 'Will'], 1, 'Must not = Dilarang.', 'Must not.');
addQ(8, k8c3, 'To express a SUGGESTION/ADVICE (Saran/Himbauan), we use the modal...', ['Must', 'Should (Sebaiknya)', 'Will', 'Cannot'], 1, 'Should = Sebaiknya / Seharusnya (tidak memaksa).', 'Should.');
addQ(8, k8c3, '"You ... wear a helmet when riding a motorcycle." (Ini adalah aturan hukum wajib)', ['might', 'should', 'must (harus)', 'can'], 2, 'Aturan hukum wajib memakai Must.', 'Harus / Wajib.');
addQ(8, k8c3, '"You look pale and sick. You ... go to a doctor." (Ini adalah sebuah saran/nasihat)', ['must not', 'should (sebaiknya)', 'cannot', 'will not'], 1, 'Saran menggunakan Should.', 'Sebaiknya.');
addQ(8, k8c3, 'A sign says: "NO SMOKING". It means...', ['You must smoke here', 'You should smoke here', 'You must not smoke here (Dilarang merokok)', 'You can smoke here'], 2, 'No smoking = Dilarang keras merokok.', 'Tidak boleh (Must not).');
addQ(8, k8c3, 'A sign says: "DON\'T LITTER". It means...', ['You must throw trash in the bin (Jangan buang sampah sembarangan)', 'You must buy trash', 'You must eat here', 'You should sleep'], 0, 'Litter = Membuang sampah sembarangan.', 'Jangan membuang sampah sembarangan.');
addQ(8, k8c3, 'A sign says: "KEEP SILENT". It means...', ['You must be noisy', 'You must speak loudly', 'You must be quiet / not make noise (Harus tenang)', 'You can sing'], 2, 'Silent = Diam/Tenang (Biasanya di perpus/RS).', 'Harus tenang.');
addQ(8, k8c3, '"Students ... cheat during the exam." (Menyontek saat ujian)', ['must', 'should', 'must not (dilarang)', 'can'], 2, 'Menyontek sangat dilarang (Must not).', 'Sangat dilarang.');
addQ(8, k8c3, 'A sign with a picture of a crossed-out mobile phone means...', ['You must buy a phone', 'You must not use your mobile phone here', 'You can play games', 'You must call your mom'], 1, 'Dilarang menggunakan HP (contoh: di pom bensin/pesawat).', 'Dilarang menggunakan HP.');

const k8c4 = "Chapter 4: The Wiratman's Family";
addQ(8, k8c4, 'If someone is always happy, smiles a lot, and makes people happy, they are...', ['Lazy', 'Cheerful (Ceria)', 'Angry', 'Sad'], 1, 'Cheerful = Ceria / Riang gembira.', 'Ceria.');
addQ(8, k8c4, 'If someone doesn\'t like to work or study and just wants to sleep, they are...', ['Diligent', 'Smart', 'Lazy (Malas)', 'Kind'], 2, 'Lazy = Malas.', 'Pemalas.');
addQ(8, k8c4, 'If someone always studies hard and does their homework on time, they are...', ['Diligent (Rajin)', 'Lazy', 'Stupid', 'Careless'], 0, 'Diligent = Rajin / Tekun.', 'Rajin.');
addQ(8, k8c4, 'Someone who easily gets angry is...', ['Patient', 'Short-tempered / Angry', 'Friendly', 'Calm'], 1, 'Short-tempered = Mudah marah/Pemberang.', 'Mudah marah.');
addQ(8, k8c4, 'The opposite of "Beautiful/Handsome" is...', ['Pretty', 'Ugly (Jelek)', 'Cute', 'Attractive'], 1, 'Ugly = Buruk rupa/Jelek.', 'U-g-l-y.');
addQ(8, k8c4, '"My brother is ... than me. He is 170 cm, and I am 160 cm." (Comparative)', ['Taller', 'Tallest', 'Shorter', 'Shortest'], 0, '170 > 160, jadi kakaknya "lebih tinggi" (Taller).', 'Lebih tinggi.');
addQ(8, k8c4, '"My sister has an oval face and pointed nose." Pointed nose means...', ['Hidung pesek', 'Hidung mancung', 'Mata sipit', 'Bibir tebal'], 1, 'Pointed = Mancung / Runcing.', 'Hidung mancung.');
addQ(8, k8c4, 'A person who has a lot of friends and likes talking to people is...', ['Shy (Pemalu)', 'Friendly / Outgoing (Ramah/Mudah bergaul)', 'Quiet', 'Arrogant'], 1, 'Friendly = Ramah.', 'Ramah.');
addQ(8, k8c4, '"Flat nose" in Indonesian is...', ['Hidung mancung', 'Hidung pesek', 'Mata lebar', 'Pipi Tembem'], 1, 'Flat = Datar/Pesek.', 'Pesek.');
addQ(8, k8c4, 'Which one describes a physical appearance (ciri fisik)?', ['She is very kind', 'She has long black hair and white skin', 'She is very smart', 'She is lazy'], 1, 'Ciri fisik adalah yang terlihat oleh mata (rambut, kulit).', 'Rambut dan warna kulit.');

const k8c5 = "Chapter 5: Embrace Yourself";
addQ(8, k8c5, 'When reading a food or drug label, the date that tells you when it is NO LONGER safe to consume is the...', ['Production Date', 'Expiration Date (Tanggal Kedaluwarsa)', 'Birth Date', 'Party Date'], 1, 'Expire = Berakhir masa pakainya.', 'Kedaluwarsa.');
addQ(8, k8c5, 'The list of materials or foods used to make the product is called...', ['Dosage', 'Uses', 'Ingredients (Komposisi/Bahan-bahan)', 'Brand name'], 2, 'Ingredients = Bahan-bahan / Komposisi pembuatnya.', 'Komposisi (Ingredients).');
addQ(8, k8c5, 'The instructions on how much medicine you should take (e.g., 2 spoons a day) is called...', ['Ingredients', 'Dosage (Dosis)', 'Expiration date', 'Storage'], 1, 'Dosage/Dose = Takaran minum obat.', 'Dosis.');
addQ(8, k8c5, '"Keep in a cool and dry place." This information is about...', ['How to use', 'How to store (Cara Penyimpanan)', 'Ingredients', 'Expiration date'], 1, 'Store = Menyimpan. (Simpan di tempat sejuk).', 'Cara penyimpanan.');
addQ(8, k8c5, 'The name of the company or the specific name of the product is the...', ['Brand of the product (Merek)', 'Dosage', 'Expiration', 'Ingredients'], 0, 'Brand = Merek produk.', 'Merek dagang.');
addQ(8, k8c5, 'Why do we need to read the label before buying a product?', ['To make it expensive', 'To throw it away', 'To get detailed and safe information about the product', 'To eat the plastic'], 2, 'Agar mendapat info detail dan aman dikonsumsi.', 'Mendapat info aman.');
addQ(8, k8c5, 'If the label says "Shake well before use", what should you do?', ['Drink it immediately', 'Kocok dahulu sebelum digunakan', 'Buang ke tempat sampah', 'Simpan di kulkas selamanya'], 1, 'Shake = Kocok (Biasanya untuk obat sirup).', 'Kocok botolnya.');
addQ(8, k8c5, '"For children under 12 years old: half tablet." If your brother is 10 years old, how much should he take?', ['One tablet', 'Two tablets', 'Half (setengah) tablet', 'Three tablets'], 2, 'Under 12 = Di bawah 12 tahun (10 tahun termasuk).', 'Setengah (Half).');
addQ(8, k8c5, '"Uses: To relieve headache and fever." This means the medicine is for...', ['Stomachache', 'Sakit kepala dan demam', 'Cough and cold', 'Toothache'], 1, 'Headache = sakit kepala, Fever = demam.', 'Pusing dan demam.');
addQ(8, k8c5, '"100% natural, no artificial colors." Artificial colors means...', ['Pewarna alami', 'Pewarna buatan / kimia', 'Gula asli', 'Garam dapur'], 1, 'Artificial = Buatan manusia / tidak alami.', 'Pewarna buatan pabrik.');

const k8c6 = "Chapter 6: The Cute Duckling";
addQ(8, k8c6, 'A story with animals as the characters that behave like humans is called a...', ['Fable (Fabel)', 'Legend', 'Myth', 'Biography'], 0, 'Fable berfokus pada hewan.', 'Fabel.');
addQ(8, k8c6, 'In a Narrative text, the part where the problem or conflict starts is called...', ['Orientation', 'Complication (Konflik)', 'Resolution', 'Re-orientation'], 1, 'Complication = Munculnya masalah (konflik).', 'Complication.');
addQ(8, k8c6, 'The part of the story where the problem is solved (happy or sad ending) is called...', ['Orientation', 'Complication', 'Resolution (Penyelesaian)', 'Title'], 2, 'Resolution = Solusi / Akhir cerita.', 'Resolution.');
addQ(8, k8c6, 'Narrative texts always use ... because they tell a story from the past.', ['Simple Present Tense', 'Future Tense', 'Simple Past Tense', 'Present Perfect'], 2, 'Menceritakan kisah lampau menggunakan Past Tense.', 'Past Tense.');
addQ(8, k8c6, 'The main purpose (tujuan utama) of a Narrative Text is to...', ['Tell how to make something', 'Describe a person', 'Entertain or amuse the readers (Menghibur pembaca)', 'Give news'], 2, 'Tujuan dongeng adalah menghibur (entertain).', 'Menghibur pembaca.');
addQ(8, k8c6, 'The lesson or good message we can learn from a story is called the...', ['Conflict', 'Resolution', 'Moral Value (Pesan Moral)', 'Setting'], 2, 'Moral = Nilai kebaikan.', 'Pesan Moral.');
addQ(8, k8c6, 'In the story of "The Ugly Duckling", the moral value is usually...', ['Don\'t judge a book by its cover (Jangan menilai seseorang dari luarnya saja)', 'You must steal', 'Sleeping is good', 'Running is fast'], 0, 'Bebek jelek ternyata menjadi angsa yang sangat cantik.', 'Jangan menilai dari fisik luar.');
addQ(8, k8c6, 'Who is the main character in the story of "The Ugly Duckling"?', ['A beautiful swan', 'The ugly duckling (Anak bebek yang buruk rupa)', 'A fierce wolf', 'A clever mouse deer (Kancil)'], 1, 'Judulnya "The Ugly Duckling".', 'Si anak bebek jelek.');
addQ(8, k8c6, 'In Indonesian folktales, the smart animal that often tricks bigger animals (like crocodiles) is...', ['The mouse deer (Kancil)', 'The elephant', 'The tiger', 'The snake'], 0, 'Kancil cerdik (Mouse deer).', 'Kancil.');
addQ(8, k8c6, 'The time setting of a fairy tale usually starts with...', ['Tomorrow', 'Right now', 'Next week', 'Long time ago / Once upon a time'], 3, 'Dongeng selalu terjadi di masa lampau.', 'Pada zaman dahulu.');


// =================== KELAS 9 ===================
const k9c1 = "Chapter 1: Exploring Fauna of Indonesia";
addQ(9, k9c1, 'What is the main difference between Descriptive Text and Report Text?', ['Both are the same', 'Descriptive describes a specific thing (e.g., MY cat), while Report describes things in general (e.g., Cats in general)', 'Report text is a fairy tale', 'Descriptive text is about the future'], 1, 'Descriptive = Khusus/Spesifik, Report = Umum/Ilmiah.', 'Descriptive = Khusus, Report = Umum.');
addQ(9, k9c1, 'Which one is an example of a Report Text title?', ['My Lovely Dog, Blacky', 'The Legend of Toba Lake', 'Elephants (Gajah secara umum)', 'How to Make a Cup of Coffee'], 2, 'Membahas spesies gajah secara ilmu pengetahuan.', 'Judul yang bersifat umum.');
addQ(9, k9c1, 'Report Text usually uses ... tense because it states facts and general truths.', ['Simple Past Tense', 'Simple Present Tense (Fakta)', 'Future Tense', 'Past Continuous'], 1, 'Fakta ilmiah menggunakan Simple Present Tense.', 'Present Tense.');
addQ(9, k9c1, 'A rare and giant lizard that can only be found in Indonesia (NTT) is...', ['Orangutan', 'Komodo dragon', 'Cendrawasih', 'Sumatran Tiger'], 1, 'Kadal raksasa endemik Indonesia.', 'Komodo.');
addQ(9, k9c1, 'A large ape with reddish-brown hair native to the rainforests of Indonesia (Kalimantan & Sumatra) is...', ['Gorilla', 'Chimpanzee', 'Orangutan', 'Monkey'], 2, 'Orangutan = Manusia hutan.', 'Orangutan.');
addQ(9, k9c1, 'The structure of a Report Text consists of...', ['Orientation - Events', 'Goal - Steps', 'General Classification (Klasifikasi Umum) - Description (Deskripsi Fisik/Habitat/Makan)', 'Orientation - Complication - Resolution'], 2, 'Dimulai dengan klasifikasi spesies secara umum, lalu deskripsi detail ilmiah.', 'Klasifikasi -> Deskripsi.');
addQ(9, k9c1, '"They are herbivores." Herbivore means an animal that eats...', ['Meat', 'Plants / Grass (Tumbuhan)', 'Insects', 'Everything'], 1, 'Herb = Tumbuhan.', 'Tumbuhan.');
addQ(9, k9c1, '"Tigers are carnivores." Carnivore means an animal that eats...', ['Plants', 'Fruits', 'Meat (Daging)', 'Leaves'], 2, 'Karnivora pemakan daging.', 'Daging.');
addQ(9, k9c1, '"Omnivores" are animals that eat...', ['Only meat', 'Only plants', 'Both plants and meat (Segalanya)', 'Only stones'], 2, 'Omni = Segala.', 'Segalanya.');
addQ(9, k9c1, 'The place where an animal naturally lives and grows is called its...', ['House', 'Habitat', 'School', 'Cage'], 1, 'Habitat adalah tempat tinggal alami flora/fauna.', 'Habitat.');

const k9c2 = "Chapter 2: Taking a Trip";
addQ(9, k9c2, 'A text that explains HOW TO MAKE or HOW TO DO something is called a...', ['Descriptive Text', 'Report Text', 'Narrative Text', 'Procedure Text (Teks Prosedur)'], 3, 'Prosedur = Langkah-langkah.', 'Procedure.');
addQ(9, k9c2, 'The structure of a Procedure Text is...', ['Goal - Materials/Ingredients - Steps (Tujuan - Bahan - Langkah)', 'Orientation - Events', 'General Classification - Description', 'Orientation - Complication - Resolution'], 0, 'Tujuan, Alat/Bahan, dan Langkah kerja.', 'Goal - Materials - Steps.');
addQ(9, k9c2, 'In a Procedure Text, we usually use Imperative sentences (Kalimat perintah). Which one is an imperative sentence?', ['I cut the onion', 'Do you cut the onion?', 'Cut the onion! (Potong bawang itu!)', 'She cuts the onion'], 2, 'Kalimat perintah diawali langsung dengan kata kerja dasar.', 'Diawali kata kerja perintah.');
addQ(9, k9c2, '"Stir the mixture well." The word "Stir" means...', ['Potong', 'Masak', 'Aduk', 'Bakar'], 2, 'Stir = Mengaduk.', 'Aduk rata.');
addQ(9, k9c2, '"Boil the water." The word "Boil" means...', ['Membekukan', 'Mendidihkan / Merebus', 'Membuang', 'Mendinginkan'], 1, 'Boil = Rebus air hingga mendidih.', 'Merebus.');
addQ(9, k9c2, '"Pour the hot water into the cup." "Pour" means...', ['Tuangkan', 'Minum', 'Pecahkan', 'Saring'], 0, 'Pour = Tuang cairan.', 'Menuang.');
addQ(9, k9c2, '"Peel the apple." "Peel" means...', ['Makan', 'Cuci', 'Kupas kulitnya', 'Buang'], 2, 'Peel = Mengupas kulit.', 'Mengupas.');
addQ(9, k9c2, '"Fry the egg in the pan." "Fry" means...', ['Rebus', 'Kukus', 'Goreng', 'Panggang'], 2, 'Fry = Menggoreng dengan minyak.', 'Goreng.');
addQ(9, k9c2, 'To show the sequence of steps, we use time connectors like...', ['Because, so, but', 'First, Second, Next, Finally', 'In front of, behind', 'Yesterday, tomorrow'], 1, 'Konektor urutan waktu.', 'Pertama, Kedua, Selanjutnya...');
addQ(9, k9c2, 'What is the "Goal" in the text titled "How to Make a Cup of Coffee"?', ['To explain how to make a cup of coffee', 'To describe a coffee tree', 'To sell coffee', 'To tell a story about coffee'], 0, 'Goal (Tujuan) selalu tercermin di judul prosedur.', 'Tujuan pembuatan kopi.');

const k9c3 = "Chapter 3: Healthy Foods and Drinks";
addQ(9, k9c3, 'Present Perfect Tense is used to express an action that...', ['Will happen tomorrow', 'Is happening right now', 'Happened in the past and is completely finished (No connection to present)', 'Started in the past and has just finished or still has an effect now (Baru saja selesai/masih terasa efeknya)'], 3, 'Fokus pada "Sudah/Belum" tanpa menyebutkan waktu pasti di masa lalu.', 'Sudah terjadi tapi efeknya masih ada.');
addQ(9, k9c3, 'The formula for Present Perfect Tense is...', ['Subject + am/is/are + V-ing', 'Subject + will + V1', 'Subject + have/has + Verb 3 (Past Participle)', 'Subject + V2'], 2, 'Rumus Have/has + Verb 3.', 'Have/Has + Verb 3.');
addQ(9, k9c3, 'I ... (sudah makan) my breakfast, so I am not hungry now.', ['have ate', 'has eaten', 'have eaten', 'having eat'], 2, 'Subjek I memakai "have". V3 dari eat adalah eaten.', 'Have + Eaten.');
addQ(9, k9c3, 'She ... (sudah menyelesaikan) her homework.', ['have finished', 'has finished', 'is finishing', 'finishes'], 1, 'Subjek She memakai "has".', 'Has + Finished.');
addQ(9, k9c3, 'The Verb 3 (Past Participle) of "Go" is...', ['Went', 'Going', 'Gone', 'Goes'], 2, 'Go - Went - Gone.', 'G-o-n-e.');
addQ(9, k9c3, 'The Verb 3 of "See" is...', ['Saw', 'Seeing', 'Seen', 'Seed'], 2, 'See - Saw - Seen.', 'S-e-e-n.');
addQ(9, k9c3, 'The Verb 3 of "Write" is...', ['Wrote', 'Writing', 'Written', 'Writes'], 2, 'Write - Wrote - Written.', 'W-r-i-t-t-e-n.');
addQ(9, k9c3, '"Have you ... to Bali?" (Apakah kamu pernah pergi/berada di Bali?)', ['be', 'been', 'was', 'being'], 1, 'Been adalah V3 dari to be (am/is/are -> was/were -> been).', 'Been.');
addQ(9, k9c3, 'Kalimat negatif: "I ... (belum membaca) that book yet."', ['have not read', 'has not read', 'am not reading', 'did not read'], 0, 'I + have not + V3 (read dibaca red).', 'Have not.');
addQ(9, k9c3, 'Kata "Already" dalam Present Perfect artinya...', ['Belum', 'Sudah (terjadi lebih awal dari yang dikira)', 'Tidak akan pernah', 'Selalu'], 1, 'I have ALREADY finished it. (Saya SUDAH menyelesaikannya).', 'Sudah selesai.');

const k9c4 = "Chapter 4: Let's Celebrate!";
addQ(9, k9c4, 'A text used to persuade people to buy a product or use a service is called an...', ['Announcement', 'Advertisement (Iklan)', 'Invitation', 'Letter'], 1, 'Iklan mempromosikan barang/jasa.', 'Advertisement / Ads.');
addQ(9, k9c4, 'A text that gives formal information to the public (e.g., school competition) is called an...', ['Advertisement', 'Announcement (Pengumuman)', 'Recipe', 'Novel'], 1, 'Announcement = Pengumuman (memberi tahu publik).', 'Pengumuman.');
addQ(9, k9c4, 'In an advertisement, we usually find words like "Discount", "Sale", or "Buy 1 Get 1 Free". What does "Discount" mean?', ['Harga naik', 'Potongan harga / Diskon', 'Barang habis', 'Toko tutup'], 1, 'Discount = Potongan harga.', 'Potongan harga.');
addQ(9, k9c4, 'An announcement at an airport usually starts with...', ['Attention please! (Mohon perhatian!)', 'Once upon a time', 'Buy this product', 'How to make a plane'], 0, 'Meminta perhatian publik.', 'Mohon perhatian.');
addQ(9, k9c4, 'A good poster or advertisement should have...', ['No pictures at all', 'Very long and boring text', 'Attractive pictures and short clear messages (Gambar menarik & teks jelas)', 'Only black and white colors'], 2, 'Iklan harus menarik perhatian.', 'Menarik dan jelas.');
addQ(9, k9c4, '"Buy two shirts, get one free!" This means...', ['If you buy two, you get three in total.', 'If you buy two, you get nothing.', 'You have to pay for three shirts.', 'Shirts are not for sale.'], 0, 'Beli 2 gratis 1, artinya dapat 3 barang dengan bayar 2.', 'Dapat total 3.');
addQ(9, k9c4, 'An invitation card (Kartu undangan) usually contains...', ['Ingredients and steps', 'Time, Date, and Place of the event (Waktu, Tanggal, Tempat acara)', 'The price of the product', 'Moral value'], 1, 'Undangan harus menyebutkan kapan dan di mana acara berlangsung.', 'Kapan dan di mana.');
addQ(9, k9c4, 'RSVP on an invitation card means...', ['Read slowly', 'Reply to confirm attendance (Harap konfirmasi kehadiran)', 'Rent a car', 'Run very fast'], 1, 'Berasal dari bahasa Prancis (Répondez s\'il vous plaît) minta balasan konfirmasi kehadiran.', 'Konfirmasi kehadiran.');
addQ(9, k9c4, '"Congratulations on your graduation!" is an expression of...', ['Apology (Meminta maaf)', 'Greeting (Menyapa)', 'Congratulating (Memberi selamat)', 'Sympathy (Bela sungkawa)'], 2, 'Congratulation = Selamat.', 'Memberi selamat.');
addQ(9, k9c4, '"I am sorry for your loss." is an expression of...', ['Congratulating', 'Sympathy/Condolence (Turut berduka cita)', 'Happiness', 'Anger'], 1, 'Kehilangan seseorang (wafat) menggunakan ungkapan simpati.', 'Berduka cita.');

const k9c5 = "Chapter 5: Digital Life";
addQ(9, k9c5, 'In Passive Voice (Kalimat Pasif), the focus is on the...', ['Subject (pelaku tindakan)', 'Object / Action (Penderita/Tindakan yang diterima)', 'Adverb of time', 'Adjective'], 1, 'Kalimat pasif berfokus pada "Apa yang DILAKUKAN terhadap objek".', 'Objek/Penderita tindakan.');
addQ(9, k9c5, 'The basic formula for Passive Voice is...', ['Subject + to be + Verb-ing', 'Subject + Verb 1', 'Object + to be + Verb 3 (Past Participle)', 'Object + to be + Verb 1'], 2, 'Rumus pasif SELALU menggunakan To Be + Verb 3.', 'To be + Verb 3.');
addQ(9, k9c5, 'Active: "Budi eats an apple." \nPassive: "An apple ... by Budi."', ['is eaten (dimakan)', 'is eating', 'was ate', 'eat'], 0, 'To be (is) + V3 (eaten).', 'Is + V3.');
addQ(9, k9c5, 'Active: "My mother cooks fried rice." \nPassive: "Fried rice ... by my mother."', ['cooked', 'is cooking', 'is cooked (dimasak)', 'cooks'], 2, 'To be (is) + V3 (cooked).', 'Is + V3.');
addQ(9, k9c5, 'Active: "Shakespeare wrote Romeo and Juliet." (Past Tense) \nPassive: "Romeo and Juliet ... by Shakespeare."', ['is written', 'writes', 'was written (ditulis - bentuk lampau)', 'wrote'], 2, 'Karena Past Tense (wrote), to be-nya pakai was/were + V3.', 'Was + V3.');
addQ(9, k9c5, 'Active: "They speak English in Australia." \nPassive: "English ... in Australia."', ['is spoken', 'speaks', 'is speaking', 'was spoke'], 0, 'To be (is) + V3 (spoken).', 'Is + V3.');
addQ(9, k9c5, '"The bridge was built in 1990." The sentence means...', ['Jembatan itu membangun pada tahun 1990', 'Jembatan itu DIBANGUN pada tahun 1990', 'Jembatan itu akan dibangun', 'Jembatan itu rusak'], 1, 'Was built = Dibangun (pasif lampau).', 'D-i-b-a-n-g-u-n.');
addQ(9, k9c5, 'Kata depan yang sering digunakan di kalimat pasif untuk menunjukkan PELAKU adalah...', ['By (oleh)', 'In (di dalam)', 'On (di atas)', 'At (pada)'], 0, 'Written BY him (Ditulis OLEH dia).', 'O-l-e-h (By).');
addQ(9, k9c5, 'Active: "Somebody stole my phone." (Seseorang mencuri HP-ku) \nPassive: "My phone ..."', ['was stole', 'was stolen (telah dicuri)', 'is steal', 'steals'], 1, 'To be past (was) + V3 (stolen).', 'Was + Stolen.');
addQ(9, k9c5, 'We use passive voice when...', ['We want to focus on the person who did the action', 'The person who did the action is unknown or not important (Pelakunya tidak diketahui / tidak terlalu penting)', 'We are angry', 'We want to write a poem'], 1, 'Misal: "Kaca jendela dipecahkan" (Kita tidak tahu siapa yang memecahkan).', 'Pelaku tidak penting/tidak diketahui.');

const k9c6 = "Chapter 6: Graduation and Beyond";
addQ(9, k9c6, '(Grammar Review) "If I have money, I ... a new laptop." (Conditional Type 1)', ['buy', 'will buy', 'would buy', 'bought'], 1, 'Tipe 1: If + Present, Future (will + V1).', 'Will + Verb 1.');
addQ(9, k9c6, '(Vocabulary) Another word for "Opportunity" is...', ['Danger', 'Chance (Kesempatan)', 'Problem', 'Fail'], 1, 'Opportunity = Kesempatan / Peluang.', 'Kesempatan (Chance).');
addQ(9, k9c6, '(Reading) "Although it was raining heavily, Budi still went to school." This means...', ['Budi did not go to school', 'Budi went to school despite the rain (Budi tetap berangkat walau hujan)', 'Budi went to sleep', 'Budi was sick'], 1, 'Although = Walaupun.', 'Budi tetap berangkat sekolah.');
addQ(9, k9c6, 'A common farewell expression when you graduate is...', ['Welcome to the school!', 'I will miss you all, keep in touch! (Saya akan merindukan kalian, tetap saling kontak!)', 'Nice to meet you for the first time.', 'What is your name?'], 1, 'Keep in touch = Jaga komunikasi/silaturahmi.', 'Tetap berhubungan/kontak.');
addQ(9, k9c6, '"I am looking forward to studying in High School." The phrase "looking forward to" means...', ['Saya takut untuk...', 'Saya sangat menantikan / tidak sabar untuk...', 'Saya tidak ingin...', 'Saya lupa...'], 1, 'Look forward to = Mengharapkan dengan antusias/menantikan.', 'Tidak sabar menantikan.');
addQ(9, k9c6, '(Grammar) "... you help me with this box, please?" (Meminta tolong dengan sopan)', ['Must', 'Should', 'Could / Can (Bisakah)', 'Are'], 2, 'Could/Can you help me? = Bisakah kamu menolongku?', 'Bisakah...');
addQ(9, k9c6, '(Vocabulary) The antonym of "Success" (Kesuksesan) is...', ['Victory', 'Failure (Kegagalan)', 'Happiness', 'Wealth'], 1, 'Fail = Gagal, Failure = Kegagalan.', 'Kegagalan.');
addQ(9, k9c6, '(Expression) "Good luck with your future studies!" You reply...', ['I hate studying', 'Thank you very much!', 'No, I won\'t', 'Who are you?'], 1, 'Didoakan semoga sukses, kita harus berterima kasih.', 'Terima kasih.');
addQ(9, k9c6, '(Grammar) "She has been living here ... 2015." (Present Perfect Continuous)', ['for', 'since (sejak)', 'in', 'on'], 1, 'Since digunakan untuk titik waktu awal (sejak tahun...).', 'Sejak (Since).');
addQ(9, k9c6, '(Grammar) "I have known him ... five years." (Present Perfect)', ['since', 'in', 'for (selama)', 'at'], 2, 'For digunakan untuk durasi/lama waktu (selama...).', 'Selama (For).');

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Successfully generated 180 questions for BAHASA_INGGRIS SMP (Kelas 7, 8, 9)!');
