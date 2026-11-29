package com.example.data

import com.example.model.Subject

object CurriculumData {
  fun getTopics(subject: Subject, classLevel: Int): List<String> {
    return if (subject == Subject.BAHASA_INGGRIS) {
      when (classLevel) {
        2 -> listOf(
          "Unit 1: What is This?",
          "Unit 2: I Have Four Pencils",
          "Unit 3: My Family",
          "Unit 4: My Body",
          "Unit 5: Animals Around Us",
          "Unit 6: What Color Is It?",
          "Unit 7: At the Canteen",
          "Unit 8: My Daily Activities"
        )
        3 -> listOf(
          "Unit 1: What Do You Like Doing?",
          "Unit 2: My Classroom",
          "Unit 3: What Time Is It?",
          "Unit 4: Jobs and Occupations",
          "Unit 5: My House",
          "Unit 6: My Clothes",
          "Unit 7: Fruits and Vegetables",
          "Unit 8: Weather and Seasons"
        )
        4 -> listOf(
          "Unit 1: What Are You Doing?",
          "Unit 2: There Are 50 Rooms in My School",
          "Unit 3: My Friends and I",
          "Unit 4: My Transportation",
          "Unit 5: Where Is the Public Library?",
          "Unit 6: The Way to the Museum",
          "Unit 7: I Lost My Bag",
          "Unit 8: When Do You Get Up?"
        )
        5 -> listOf(
          "Unit 1: What Did You Do Yesterday?",
          "Unit 2: My Healthy Body",
          "Unit 3: How Much Is It?",
          "Unit 4: The Extracurricular Activities",
          "Unit 5: Comparing Things",
          "Unit 6: The Most Expensive",
          "Unit 7: Protecting Our Earth",
          "Unit 8: My Future Plan"
        )
        6 -> listOf(
          "Unit 1: I Think It Is a Good Movie",
          "Unit 2: When I Was a Child",
          "Unit 3: Modern Technology",
          "Unit 4: Let's Save Energy",
          "Unit 5: Narrative Texts",
          "Unit 6: Tourist Destinations",
          "Unit 7: What Will You Do After Graduation?",
          "Unit 8: Final Review and Practice"
        )
        7 -> listOf(
          "Chapter 1: About Me",
          "Chapter 2: Culinary and Me",
          "Chapter 3: Home Sweet Home",
          "Chapter 4: My School Activities",
          "Chapter 5: This is My School",
          "Chapter 6: Visiting Tourism Spots"
        )
        8 -> listOf(
          "Chapter 1: Celebrating Independence Day",
          "Chapter 2: Kindness Begins with Me",
          "Chapter 3: Look at the Health Signs",
          "Chapter 4: The Wiratman's Family",
          "Chapter 5: Embrace Yourself",
          "Chapter 6: The Cute Duckling"
        )
        9 -> listOf(
          "Chapter 1: Exploring Fauna of Indonesia",
          "Chapter 2: Taking a Trip",
          "Chapter 3: Healthy Foods and Drinks",
          "Chapter 4: Let's Celebrate!",
          "Chapter 5: Digital Life",
          "Chapter 6: Graduation and Beyond"
        )
        else -> emptyList()
      }
    } else if (subject == Subject.IPA) {
      when (classLevel) {
        2 -> listOf(
          "Bab 1: Mengenal Bagian Tubuh Hewan dan Tumbuhan",
          "Bab 2: Merawat Hewan dan Tumbuhan di Sekitarku",
          "Bab 3: Mengenal Wujud Benda",
          "Bab 4: Sumber Energi di Sekitarku",
          "Bab 5: Lingkungan Sehat dan Tidak Sehat",
          "Bab 6: Perubahan Wujud Benda"
        )
        3 -> listOf(
          "Bab 1: Pertumbuhan dan Perkembangan Makhluk Hidup",
          "Bab 2: Menyayangi Hewan dan Tumbuhan",
          "Bab 3: Benda dan Sifatnya",
          "Bab 4: Kewajiban dan Hak dalam Merawat Energi",
          "Bab 5: Cuaca, Musim, dan Pengaruhnya bagi Manusia",
          "Bab 6: Kenampakan Permukaan Bumi dan Benda Langit"
        )
        4 -> listOf(
          "Bab 1: Tumbuhan, Sumber Kehidupan di Bumi",
          "Bab 2: Wujud Zat dan Perubahannya",
          "Bab 3: Gaya di Sekitar Kita",
          "Bab 4: Mengubah Bentuk Energi",
          "Bab 5: Indonesia Kekayaan Budayanya",
          "Bab 6: Bentuk Permukaan Bumi dan Perubahannya"
        )
        5 -> listOf(
          "Bab 1: Melihat karena Cahaya, Mendengar karena Bunyi",
          "Bab 2: Harmoni dalam Ekosistem",
          "Bab 3: Magnet, Listrik, dan Teknologi untuk Kehidupan",
          "Bab 4: Bagian Tubuh dan Sistem Manusia",
          "Bab 5: Usaha, Energi, dan Pesawat Sederhana",
          "Bab 6: Bumi dan Perubahannya",
          "Bab 7: Planet dan Sistem Tata Surya"
        )
        6 -> listOf(
          "Bab 1: Tumbuh Kembang Makhluk Hidup",
          "Bab 2: Listrik dan Magnet",
          "Bab 3: Tokoh dan Penemu",
          "Bab 4: Keseimbangan Ekosistem & Pelestarian Alam",
          "Bab 5: Benda dan Sifatnya (Pemisahan Campuran)",
          "Bab 6: Bumi Kita dan Perubahannya",
          "Bab 7: Menjelajah Angkasa Luar",
          "Bab 8: Proyek Akhir Sains & Evaluasi"
        )
        7 -> listOf(
          "Bab 1: Hakikat Ilmu Sains dan Metode Ilmiah",
          "Bab 2: Zat dan Perubahannya",
          "Bab 3: Suhu, Kalor, dan Pemuaian",
          "Bab 4: Gerak dan Gaya",
          "Bab 5: Klasifikasi Makhluk Hidup",
          "Bab 6: Ekologi dan Keanekaragaman Hayati Indonesia",
          "Bab 7: Bumi dan Tata Surya"
        )
        8 -> listOf(
          "Bab 1: Pengenalan Sel",
          "Bab 2: Struktur dan Fungsi Tubuh Makhluk Hidup",
          "Bab 3: Usaha, Energi, dan Pesawat Sederhana",
          "Bab 4: Getaran, Gelombang, dan Cahaya",
          "Bab 5: Tekanan Zat dan Penerapannya",
          "Bab 6: Struktur Bumi dan Mitigasi Bencana",
          "Bab 7: Pewarisan Sifat dan Bioteknologi"
        )
        9 -> listOf(
          "Bab 1: Sistem Reproduksi pada Manusia",
          "Bab 2: Listrik Statis dan Dinamis",
          "Bab 3: Kemagnetan dan Pemanfaatannya",
          "Bab 4: Reaksi Kimia dan Peranannya di Lingkungan",
          "Bab 5: Pewarisan Sifat dan Bioteknologi Lanjutan",
          "Bab 6: Isu Lingkungan Global dan Energi Terbarukan",
          "Bab 7: Pemantapan Ujian Akhir Sekolah (Asesmen Sumatif)"
        )
        else -> emptyList()
      }
    } else if (subject == Subject.PPKN) {
      when (classLevel) {
        2 -> listOf(
          "Bab 1: Pancasila Dasar Negaraku",
          "Bab 2: Aturan di Sekitarku",
          "Bab 3: Negaraku Indonesia",
          "Bab 4: Hidup Rukun dalam Keberagaman"
        )
        3 -> listOf(
          "Bab 1: Hak dan Kewajibanku",
          "Bab 2: Norma dan Aturan di Lingkungannya",
          "Bab 3: Aku Warga Negara yang Baik",
          "Bab 4: Keberagaman Suku Bangsa dan Budaya"
        )
        4 -> listOf(
          "Bab 1: Aku Anak yang Berpancasila",
          "Bab 2: Norma dalam Kehidupan Sehari-hari",
          "Bab 3: Membangun Jati Diri dalam Kebhinekaan",
          "Bab 4: Negaraku Indonesia dan Gotong Royong"
        )
        5 -> listOf(
          "Bab 1: Pancasila dalam Kehidupanku",
          "Bab 2: Norma, Hak, dan Kewajiban Warga Negara",
          "Bab 3: Menjaga Persatuan dan Kesatuan Bangsa",
          "Bab 4: Negaraku Tercinta Indonesia"
        )
        6 -> listOf(
          "Bab 1: Nilai-Nilai Pancasila dalam Kehidupan Global",
          "Bab 2: Hak, Kewajiban, dan Tanggung Jawab Warga",
          "Bab 3: Keberagaman Budaya dan Peran di Dunia Global",
          "Bab 4: Kepemimpinan dan Gotong Royong"
        )
        7 -> listOf(
          "Bab 1: Menghidupkan Nilai-Nilai Pancasila di Tengah Masyarakat",
          "Bab 2: Norma, Hak, dan Kewajiban",
          "Bab 3: Menjaga Keutuhan Wilayah NKRI (Nasionalisme)",
          "Bab 4: Kebhinekaan Indonesia",
          "Bab 5: Menghargai Lingkungan dan Budaya Lokal"
        )
        8 -> listOf(
          "Bab 1: Kedudukan dan Fungsi Pancasila",
          "Bab 2: Menyadari Peraturan Perundang-undangan",
          "Bab 3: Semangat Kebangkitan Nasional 1908",
          "Bab 4: Semangat Sumpah Pemuda dalam Bingkai Bhinneka Tunggal Ika",
          "Bab 5: Memperkuat Jati Diri Keindonesiaan"
        )
        9 -> listOf(
          "Bab 1: Dinamika Penerapan Pancasila dari Masa ke Masa",
          "Bab 2: Pembukaan UUD Negara Republik Indonesia Tahun 1945",
          "Bab 3: Kedaulatan Negara Kesatuan Republik Indonesia (NKRI)",
          "Bab 4: Keberagaman Masyarakat Indonesia dalam Bingkai Bhinneka Tunggal Ika",
          "Bab 5: Bela Negara dalam Konteks NKRI",
          "Bab 6: Literasi Digital dan Pemantapan Ujian Akhir"
        )
        else -> emptyList()
      }
    } else {
      // MATEMATIKA
      when (classLevel) {
        2 -> listOf(
          "Bab 1: Bilangan sampai 500",
          "Bab 2: Penjumlahan dan Pengurangan",
          "Bab 3: Pengukuran Panjang",
          "Bab 4: Pengukuran Berat",
          "Bab 5: Perkalian dan Pembagian",
          "Bab 6: Mengenal Bentuk Bangun Datar",
          "Bab 7: Pecahan Sederhana",
          "Bab 8: Penyajian Data Sederhana"
        )
        3 -> listOf(
          "Bab 1: Bilangan Cacah sampai 1.000",
          "Bab 2: Penjumlahan dan Pengurangan",
          "Bab 3: Perkalian dan Pembagian",
          "Bab 4: Pengukuran (Panjang, Berat, dan Waktu)",
          "Bab 5: Pecahan Sederhana",
          "Bab 6: Keliling dan Luas Bangun Datar",
          "Bab 7: Unsur-Unsur Bangun Datar",
          "Bab 8: Penyajian Data"
        )
        4 -> listOf(
          "Bab 1: Bilangan Cacah sampai 10.000",
          "Bab 2: KPK dan FPB",
          "Bab 3: Pecahan",
          "Bab 4: Pengukuran Luas dan Volume",
          "Bab 5: Bangun Datar",
          "Bab 6: Piktogram dan Diagram Batang",
          "Bab 7: Bilangan Bulat",
          "Bab 8: Posisi dan Denah (Peta Sederhana)"
        )
        5 -> listOf(
          "Bab 1: Bilangan Cacah Sampai 100.000",
          "Bab 2: KPK dan FPB",
          "Bab 3: Bilangan Pecahan",
          "Bab 4: Keliling Bangun Datar",
          "Bab 5: Luas Bangun Datar",
          "Bab 6: Volume Bangun Ruang",
          "Bab 7: Bilangan Desimal dan Bilangan Bulat",
          "Bab 8: Pengumpulan dan Penyajian Data"
        )
        6 -> listOf(
          "Bab 1: Pecahan dan Desimal",
          "Bab 2: Rasio dan Perbandingan",
          "Bab 3: Kubus dan Balok (Volume Bangun Ruang)",
          "Bab 4: Operasi Hitung Bilangan Bulat Negatif",
          "Bab 5: Luas dan Volume Bangun Ruang (Lanjutan)",
          "Bab 6: Penyajian Data dan Peluang Dasar"
        )
        7 -> listOf(
          "Bab 1: Bilangan Bulat",
          "Bab 2: Aljabar",
          "Bab 3: Persamaan Linear Satu Variabel (PLSV)",
          "Bab 4: Perbandingan",
          "Bab 5: Garis dan Sudut",
          "Bab 6: Bangun Datar",
          "Bab 7: Statistika (Analisis Data)"
        )
        8 -> listOf(
          "Bab 1: Bilangan Berpangkat (Eksponen)",
          "Bab 2: Teorema Pythagoras",
          "Bab 3: Persamaan Garis Lurus",
          "Bab 4: Sistem Persamaan Linear Dua Variabel (SPLDV)",
          "Bab 5: Relasi dan Fungsi",
          "Bab 6: Statistika Lanjutan",
          "Bab 7: Peluang"
        )
        9 -> listOf(
          "Bab 1: Perpangkatan dan Bentuk Akar (Penguatan)",
          "Bab 2: Persamaan dan Fungsi Kuadrat",
          "Bab 3: Transformasi Geometri",
          "Bab 4: Kesebangunan dan Kekongruenan",
          "Bab 5: Bangun Ruang Sisi Lengkung",
          "Bab 6: Pengantar Trigonometri & Pemantapan Ujian"
        )
        else -> emptyList()
      }
    }
  }

  fun getNextTopic(subject: Subject, classLevel: Int, currentTopic: String?): String? {
    if (currentTopic.isNullOrEmpty()) return null
    val topics = getTopics(subject, classLevel)
    val currentIndex = topics.indexOf(currentTopic)
    if (currentIndex != -1 && currentIndex + 1 < topics.size) {
      return topics[currentIndex + 1]
    }
    return null
  }
}
