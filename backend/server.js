require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const pdfParse = require('pdf-parse');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Terhubung ke MongoDB Atlas'))
  .catch(err => console.error('❌ Gagal terhubung ke MongoDB:', err));

// Define User Schema
const userSchema = new mongoose.Schema({
  id: String,
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: String,
  avatar: String,
  gradeLevel: String,
  classLevel: Number,
  schoolName: String,
  stars: { type: Number, default: 0 },
  streakDays: { type: Number, default: 1 },
  quizzesFinished: { type: Number, default: 0 }
});

const User = mongoose.model('User', userSchema);

// Root endpoint for browser testing
app.get('/', (req, res) => {
  res.send('✅ Backend API Kecil Pintar berjalan dengan normal! Akses /api/questions untuk melihat data.');
});

// Load dummy database (questions, badges, scanPresets)
let db = {};
try {
  const data = fs.readFileSync(path.join(__dirname, 'db.json'), 'utf8');
  db = JSON.parse(data);
} catch (err) {
  console.error("Error reading db.json:", err);
}

// Endpoint to get questions
app.get('/api/questions', (req, res) => {
  const { grade, subject } = req.query;
  let questions = db.questionBank || [];

  if (grade) {
    questions = questions.filter(q => q.gradeLevel === grade);
  }
  if (subject) {
    questions = questions.filter(q => q.subject === subject);
  }

  res.json(questions);
});

// Endpoint to get scan presets
app.get('/api/scan-presets', (req, res) => {
  res.json(db.scanPresets || []);
});

// Endpoint to get badges
app.get('/api/badges', (req, res) => {
  res.json(db.badges || []);
});

// Endpoint to get all users for leaderboard
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find({}, '-password').sort({ stars: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Endpoint untuk Register
app.post('/api/register', async (req, res) => {
  const { username, password, name, avatar, gradeLevel, classLevel, schoolName } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username dan Password wajib diisi' });
  }

  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Username sudah digunakan' });
    }

    const newUser = new User({
      id: `user_${Date.now()}`,
      username,
      password, // In a real app, hash this!
      name: name || username,
      avatar: avatar || '🚀',
      gradeLevel: gradeLevel || 'SD',
      classLevel: classLevel || 5,
      schoolName: schoolName || '',
      stars: 0,
      streakDays: 1,
      quizzesFinished: 0
    });

    await newUser.save();

    // Omit password from response
    const userDto = newUser.toObject();
    delete userDto.password;

    res.json({ success: true, user: userDto });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Endpoint untuk Login
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username, password });
    if (user) {
      const userDto = user.toObject();
      delete userDto.password;
      res.json({ success: true, user: userDto });
    } else {
      res.status(401).json({ success: false, message: 'Username atau Password salah' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Endpoint untuk update progress
app.post('/api/users/:username/progress', async (req, res) => {
  const { username } = req.params;
  const { stars, quizzesFinished } = req.body;

  try {
    const user = await User.findOne({ username });

    if (user) {
      if (stars !== undefined) user.stars = stars;
      if (quizzesFinished !== undefined) user.quizzesFinished = quizzesFinished;

      await user.save();

      res.json({ success: true, user });
    } else {
      res.status(404).json({ success: false, message: 'User tidak ditemukan' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Endpoint untuk Generate Quiz via Hugging Face model buatan sendiri (Qwen / Colab Quiz)
app.post('/api/generate-quiz-hf', async (req, res) => {
  const { prompt, contextText, questionCount = 5, subject = 'MATEMATIKA', gradeLevel = 'SD', classLevel = 5 } = req.body;
  const hfToken = process.env.HF_TOKEN;
  const hfModel = process.env.HF_MODEL || 'Arifin098/colab-quiz';

  if (!hfToken) {
    return res.status(500).json({ success: false, message: 'HF_TOKEN belum diset di backend .env' });
  }

  const topicText = contextText || prompt || 'Latihan Umum';
  const systemPrompt = `Kamu adalah AI pembuat kuis pendidikan untuk siswa ${gradeLevel} kelas ${classLevel}. Buatlah ${questionCount} soal pilihan ganda tentang "${topicText}" untuk mata pelajaran ${subject}.
Format WAJIB murni array JSON tanpa markdown dan tanpa penjelasan lain:
[
  {
    "id": "q1",
    "subject": "${subject}",
    "gradeLevel": "${gradeLevel}",
    "classLevel": ${classLevel},
    "topic": "${topicText}",
    "questionText": "Pertanyaan soal...",
    "options": ["A", "B", "C", "D"],
    "correctAnswerIndex": 0,
    "explanation": "Penjelasan singkat...",
    "hint": "Petunjuk..."
  }
]`;

  try {
    // Panggil Hugging Face router API
    const response = await fetch('https://router.huggingface.co/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${hfToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: hfModel,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Buatkan ${questionCount} soal pilihan ganda tentang ${topicText}.` }
        ],
        max_tokens: 1800,
        temperature: 0.3
      })
    });

    const data = await response.json();
    if (data.error) {
      return res.status(400).json({
        success: false,
        error: data.error,
        message: typeof data.error === 'string' ? data.error : (data.error.message || 'Hugging Face API error')
      });
    }

    const content = data.choices?.[0]?.message?.content || '';
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    const questions = jsonMatch ? JSON.parse(jsonMatch[0]) : [];

    res.json({ success: true, questions });
  } catch (err) {
    console.error('Error in HF Quiz generation:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Helper untuk ekstraksi soal cerdas dari teks dokumen PDF
function extractQuizFromText(text, count, subject, gradeLevel, classLevel) {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const questions = [];

  // 1. Deteksi apakah PDF sudah memuat format soal (misal: 1. ... a. ... b. ...)
  let currentQ = null;
  for (const line of lines) {
    const qMatch = line.match(/^(\d+)[\.\)]\s*(.+)/);
    if (qMatch) {
      if (currentQ && currentQ.options.length >= 2) {
        while (currentQ.options.length < 4) {
          currentQ.options.push(`Pilihan ${String.fromCharCode(65 + currentQ.options.length)}`);
        }
        questions.push(currentQ);
      }
      currentQ = {
        questionText: qMatch[2],
        options: [],
        correctAnswerIndex: 0,
        topic: 'Materi PDF',
        explanation: 'Jawaban diambil dari teks dokumen PDF.',
        hint: 'Perhatikan kalimat materi dalam dokumen.'
      };
      continue;
    }

    const optMatch = line.match(/^[a-dA-D][\.\)]\s*(.+)/);
    if (currentQ && optMatch && currentQ.options.length < 4) {
      currentQ.options.push(optMatch[1]);
    }
  }

  if (currentQ && currentQ.options.length >= 2) {
    while (currentQ.options.length < 4) {
      currentQ.options.push(`Pilihan ${String.fromCharCode(65 + currentQ.options.length)}`);
    }
    questions.push(currentQ);
  }

  // 2. Jika bukan format soal nomor, buatkan soal berdasarkan kalimat-kalimat penting materi PDF
  if (questions.length === 0) {
    const sentences = text.match(/[^.!?\n]+[.!?]+/g) || [text];
    const cleanSentences = sentences
      .map(s => s.trim().replace(/\s+/g, ' '))
      .filter(s => s.length >= 25 && s.length <= 160);

    const targetSentences = cleanSentences.slice(0, Math.max(count, 5));
    for (let i = 0; i < targetSentences.length; i++) {
      const sentence = targetSentences[i];
      const words = sentence.split(' ').filter(w => w.length > 4 && /^[a-zA-Z]+$/.test(w));
      const keyword = words[Math.floor(words.length / 2)] || 'konsep utama';
      const questionText = `Berdasarkan materi pada dokumen:\n\n"${sentence.replace(keyword, '_______')}"\n\nManakah istilah yang tepat untuk melengkapi pernyataan di atas?`;

      const optionBank = [
        'Hak Paten Terdaftar',
        'Hak Cipta Eksklusif',
        'Lisensi Open Source',
        'Perlindungan Rahasia Dagang',
        'Inovasi Perangkat Lunak'
      ].filter(o => o !== keyword);

      const allOptions = [keyword, ...optionBank.slice(0, 3)].sort(() => Math.random() - 0.5);
      const correctIndex = allOptions.indexOf(keyword);

      questions.push({
        questionText,
        options: allOptions,
        correctAnswerIndex: correctIndex !== -1 ? correctIndex : 0,
        topic: 'Materi PDF',
        explanation: `Sesuai isi teks dokumen materi: "${sentence}"`,
        hint: `Perhatikan kata kunci yang berhubungan dengan topik materi dokumen.`
      });
    }
  }

  return questions;
}

// Endpoint untuk Generate Quiz langsung dari file PDF menggunakan Groq Llama-3.3-70B
app.post('/api/generate-quiz-from-pdf', async (req, res) => {
  const { pdfBase64, questionCount = 5, subject = 'MATEMATIKA', gradeLevel = 'SD', classLevel = 5 } = req.body;
  const groqApiKey = process.env.GROQ_API_KEY;
  const groqModel = process.env.GROQ_MODEL || 'qwen/qwen3.8-27b';

  if (!pdfBase64) {
    return res.status(400).json({ success: false, message: 'File PDF dalam format base64 wajib dikirimkan!' });
  }

  if (!groqApiKey) {
    return res.status(500).json({ success: false, message: 'GROQ_API_KEY belum diset di backend .env' });
  }

  try {
    const pdfBuffer = Buffer.from(pdfBase64, 'base64');
    const pdfData = await pdfParse(pdfBuffer);
    const pdfText = pdfData.text ? pdfData.text.trim() : '';

    if (!pdfText || pdfText.length < 30) {
      return res.status(400).json({ success: false, message: 'Tidak dapat membaca teks dari PDF ini. Pastikan PDF bukan hasil scan gambar kosong.' });
    }

    console.log(`[Groq] Ekstraksi PDF berhasil: ${pdfText.length} karakter, ${pdfData.numpages} halaman.`);

    // Ambil materi 4000 karakter pertama sebagai konteks
    const contextSnippet = pdfText.slice(0, 4000);

    const systemPrompt = `Kamu adalah seorang Guru Pengajar materi ${subject} untuk siswa ${gradeLevel} Kelas ${classLevel}.
TUGAS UTAMA: Buat TEPAT ${questionCount} butir soal pilihan ganda HOTS berdasarkan ISI MATERI PELAJARAN di bawah ini:
"""
${contextSnippet}
"""

PANDUAN PEMBUATAN SOAL:
1. FOKUS 100% PADA TOPIK MATERI: Buat soal mengenai penjelasan konsep, definisi istilah ilmiah/materi, fungsi, contoh kejadian, atau fakta yang dijelaskan di dalam teks di atas.
2. DILARANG KERAS membuat soal tentang meta-data dokumen seperti:
   - DILARANG menanyakan nama dokumen/judul dokumen ("apa judul dokumen ini?").
   - DILARANG menanyakan peruntukan kelas/jenjang ("untuk kelas berapa materi ini dibuat?").
   - DILARANG menanyakan nama kurikulum ("kurikulum apa yang dipakai?").
   - DILARANG menanyakan mata pelajaran apa dokumen ini.
   - DILARANG menanyakan font, format tulisan, atau struktur dokumen.
3. Setiap soal HARUS seperti soal ujian sekolah yang menguji pengetahuan siswa tentang inti materinya.
4. Keempat pilihan jawaban (A, B, C, D) harus masuk akal dan berhubungan dengan materi pelajaran.
5. KEMBALIKAN HANYA ARRAY JSON MURNI TANPA MARKDOWN:
Format wajib:
[
  {
    "id": "q1",
    "subject": "${subject}",
    "gradeLevel": "${gradeLevel}",
    "classLevel": ${classLevel},
    "topic": "Materi Dokumen",
    "questionText": "Pertanyaan konsep materi...",
    "options": ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
    "correctAnswerIndex": 0,
    "explanation": "Penjelasan mengapa jawaban benar...",
    "hint": "Petunjuk singkat..."
  }
]`;

    let generatedQuestions = [];
    let aiSource = 'fallback';

    // 1. UTAMA: Groq Llama-3.3-70B — cepat ~1 detik, anti-timeout, gratis
    try {
      console.log(`[Groq] Meminta Llama-3.3-70B membuat ${questionCount} soal dari dokumen...`);
      const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: groqModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Buatkan ${questionCount} soal pilihan ganda berdasarkan materi dokumen PDF yang sudah kamu baca. Kembalikan array JSON murni.` }
          ],
          max_tokens: Math.min(questionCount * 220 + 500, 4096),
          temperature: 0.3,
          response_format: { type: 'json_object' }
        })
      });

      const groqData = await groqRes.json();
      if (groqData.error) {
        console.warn('[Groq] API error:', groqData.error.message);
      } else {
        const content = groqData.choices?.[0]?.message?.content || '';
        // Groq dengan json_object kadang membungkus dalam { "questions": [...] }
        let parsed = null;
        try { parsed = JSON.parse(content); } catch (_) { }
        if (Array.isArray(parsed)) {
          generatedQuestions = parsed;
        } else if (parsed && Array.isArray(parsed.questions)) {
          generatedQuestions = parsed.questions;
        } else {
          // Fallback: cari array JSON dalam teks
          const jsonMatch = content.match(/\[[\s\S]*\]/);
          if (jsonMatch) generatedQuestions = JSON.parse(jsonMatch[0]);
        }
        console.log(`[Groq] ✅ Berhasil membuat ${generatedQuestions.length} soal via Llama-3.3-70B!`);
        if (generatedQuestions.length > 0) aiSource = 'groq';
      }
    } catch (groqErr) {
      console.warn('[Groq] Koneksi gagal:', groqErr.message);
    }

    // 2. CADANGAN: Gemini jika Groq gagal
    if ((!generatedQuestions || generatedQuestions.length === 0) && process.env.GEMINI_API_KEY) {
      try {
        console.log('[Fallback] Mencoba Gemini sebagai cadangan...');
        const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: systemPrompt }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });
        const geminiData = await geminiRes.json();
        const textContent = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (textContent) {
          const jsonMatch = textContent.match(/\[[\s\S]*\]/);
          if (jsonMatch) {
            generatedQuestions = JSON.parse(jsonMatch[0]);
            console.log(`[Fallback] Gemini menghasilkan ${generatedQuestions.length} soal.`);
            if (generatedQuestions.length > 0) aiSource = 'gemini';
          }
        }
      } catch (gErr) {
        console.warn('[Fallback] Gemini error:', gErr.message);
      }
    }

    // 3. TERAKHIR: Parser cerdas dari teks PDF jika semua API gagal
    if (!generatedQuestions || generatedQuestions.length === 0) {
      console.log('[Fallback] Menyusun soal dari parser teks PDF...');
      generatedQuestions = extractQuizFromText(pdfText, questionCount, subject, gradeLevel, classLevel);
    }

    // Format final untuk model Question di Android
    const formattedQuestions = generatedQuestions.slice(0, questionCount).map((q, idx) => ({
      id: `ai_pdf_${Date.now()}_${idx}`,
      subject: q.subject || subject,
      gradeLevel: q.gradeLevel || gradeLevel,
      classLevel: q.classLevel || classLevel,
      topic: q.topic || 'Materi Dokumen PDF',
      questionText: q.questionText || `Soal latihan nomor ${idx + 1} dari dokumen PDF.`,
      options: (q.options && q.options.length >= 4) ? q.options.slice(0, 4) : ['Jawaban A', 'Jawaban B', 'Jawaban C', 'Jawaban D'],
      correctAnswerIndex: typeof q.correctAnswerIndex === 'number' ? q.correctAnswerIndex : 0,
      explanation: q.explanation || 'Pembahasan diambil dari materi dokumen PDF.',
      hint: q.hint || 'Perhatikan kata kunci dari teks dokumen.'
    }));

    res.json({
      success: true,
      source: aiSource,
      questions: formattedQuestions
    });
  } catch (err) {
    console.error('[PDF AI] Error saat memproses PDF:', err);
    res.status(500).json({ success: false, message: 'Gagal memproses dokumen PDF: ' + err.message });
  }
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
