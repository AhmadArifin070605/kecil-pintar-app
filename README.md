# Kecil Pintar 🎓🚀

[🇺🇸 English](#-english) | [🇮🇩 Bahasa Indonesia](#-bahasa-indonesia)

---

## 🇺🇸 English

An interactive **Android (Kotlin + Jetpack Compose)** educational quiz app for **Elementary (Grades 2–6)** and **Middle School (Grades 7–9)** students, designed to make studying feel as fun as playing a game!

### ✨ Key Features

1. **Adaptive Quizzes for Elementary & Middle School (4 Subjects)**:
   - Mathematics, Science (IPA), Civics (PPKn), and English.
   - **Progressive Level Lock System 🔒**: The next level unlocks automatically when the student passes with a score **$\ge 60$**.
   - Includes **Timer**, **Hint Button**, and **Detailed Answer Review** at the end of every quiz.

2. **AI PDF Quiz Generator 📄✨**:
   - Students can upload their study material or worksheet PDFs, and **AI (Google Gemini / Groq)** automatically generates interactive practice questions complete with explanations and hints.

3. **Gamification & Learning Motivation 🏆**:
   - **Automatic Daily Streak 🔥**: Tracks daily learning consistency.
   - **Achievement Badges 🎖️**: Unlocked automatically based on milestones (e.g., *Master Matematika* for scoring 100 in Math).
   - **Real-Time Global Leaderboard** & **Daily Brain Challenge ⚡**: Rankings update immediately after completing a quiz.

4. **Interactive Visual & Audio Effects 🎉🔊**:
   - **Confetti Cannon**: Colorful celebratory confetti bursts when passing a quiz ($\ge 60$).
   - **Zero-Latency Sound Effects**: Instant click SFX (`SoundPool`), victory fanfare, and encouragement audio controlled via Settings.

5. **Smart Notifications & User Experience 🔔**:
   - **In-App Notification Center** with a dynamic unread counter badge.
   - **Daily Reminder Popup (7:00 PM)** via Android system notifications if the student hasn't practiced yet.
   - **Auto-Login (*Persistent Session*) & Per-Account Isolation**: Students stay signed in across app restarts, with each account's progress stored separately on the same device.
   - **Modern Profile Editor (Bottom Sheet)** with **Light Mode, Dark Mode, and System Theme** support.

### 🛠️ Tech Stack

- **Mobile**: Kotlin, Jetpack Compose, Material 3, Retrofit, Moshi, SoundPool & MediaPlayer.
- **Backend (Optional / Local)**: Node.js, Express (`backend/server.js`).
- **AI Integration**: Google Gemini API & Groq Cloud API.

### 🚀 How to Run

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AhmadArifin070605/kecil-pintar-app.git
   ```

2. **Configure API Keys (`.env`)**:
   Create a `.env` file in the project root (automatically ignored by `.gitignore`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GROQ_API_KEY=your_groq_api_key_here
   ```

3. **Run the Backend (Optional)**:
   ```bash
   cd backend
   npm install
   node server.js
   ```

4. **Build & Run in Android Studio**:
   - Open the project in **Android Studio**, click **Sync Now**, and press **Run ▶**.

---

## 🇮🇩 Bahasa Indonesia

Aplikasi edukasi interaktif berbasis **Android (Kotlin + Jetpack Compose)** untuk siswa **SD (Kelas 2–6)** dan **SMP (Kelas 7–9)** yang dirancang agar belajar terasa seru seperti bermain game!

### ✨ Fitur Utama

1. **Kuis Adaptif SD & SMP (4 Mata Pelajaran)**:
   - Matematika, IPA, PPKn, dan Bahasa Inggris.
   - **Sistem Gembok Level Berjenjang 🔒**: Level berikutnya terbuka otomatis jika siswa lulus dengan nilai **$\ge 60$**.
   - Dilengkapi **Timer**, **Tombol Petunjuk (*Hint*)**, dan **Tinjauan Pembahasan** di akhir kuis.

2. **AI PDF Kuis (Upload Materi PDF) 📄✨**:
   - Siswa dapat mengunggah file PDF materi pelajaran atau LKS, lalu **AI (Gemini / Groq)** otomatis menyusun soal kuis latihan beserta pembahasan dan petunjuknya.

3. **Gamifikasi & Motivasi Belajar 🏆**:
   - **Streak Harian Otomatis 🔥**: Mencatat konsistensi belajar harian siswa.
   - **Lencana Prestasi (*Badges*) 🎖️**: Terbuka otomatis sesuai pencapaian (contoh: *Master Matematika* saat meraih nilai 100 di Matematika).
   - **Papan Peringkat (*Leaderboard*) Real-Time** dan **Tantangan Otak Harian ⚡**: Posisi peringkat otomatis terupdate seketika setelah menyelesaikan kuis.

4. **Efek Visual & Audio Interaktif 🎉🔊**:
   - **Confetti Cannon**: Efek kertas warna-warni berterbangan saat siswa lulus kuis ($\ge 60$).
   - **Efek Suara (*Zero-Latency*)**: Suara klik jawaban (`SoundPool`), suara kemenangan, dan suara penyemangat yang terhubung dengan saklar **Suara & Efek Kuis** di Pengaturan.

5. **Notifikasi & Pengalaman Pengguna 🔔**:
   - **Pusat Notifikasi Belajar** dengan badge angka dinamis di Beranda.
   - **Popup Pengingat Harian (19.00)** di sistem Android jika siswa belum mengerjakan kuis hari ini.
   - **Auto-Login (*Persistent Session*) & Isolasi Akun**: Siswa tidak perlu login ulang saat membuka aplikasi kembali, dan progres tiap akun tersimpan terpisah meski di perangkat yang sama.
   - **Edit Profil Modern (Bottom Sheet)** serta dukungan **Mode Terang, Mode Gelap, dan Ikuti Sistem**.

### 🛠️ Teknologi yang Digunakan

- **Frontend / Mobile**: Kotlin, Jetpack Compose, Material 3, Retrofit, Moshi, SoundPool & MediaPlayer.
- **Backend (Opsional / Lokal)**: Node.js, Express (`backend/server.js`).
- **AI Integration**: Google Gemini API & Groq Cloud API.

### 🚀 Cara Menjalankan Proyek

1. **Clone repository**:
   ```bash
   git clone https://github.com/AhmadArifin070605/kecil-pintar-app.git
   ```

2. **Konfigurasi API Key (`.env`)**:
   Buat file `.env` di folder utama (*root*) proyek dan isi dengan API key Anda (file `.env` otomatis diabaikan oleh `.gitignore` agar aman):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GROQ_API_KEY=your_groq_api_key_here
   ```

3. **Jalankan Backend (Opsional)**:
   ```bash
   cd backend
   npm install
   node server.js
   ```

4. **Build & Run di Android Studio**:
   - Buka proyek di **Android Studio**.
   - Klik **Sync Now** untuk menyinkronkan Gradle.
   - Tekan **Run ▶** pada emulator atau perangkat Android.
