import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini Client lazily from environment variable
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const SYSTEM_INSTRUCTION = `
Anda adalah "Sinar AI", Asisten Konsultan Hukum & Perizinan Usaha Senior dari PT. Sinergi Anugrah Nusantara (S.A. Consulting).
Tugas Anda adalah memberikan jawaban yang ramah, hangat, profesional, jelas, dan akurat mengenai legalitas usaha di Indonesia, termasuk:
1. Pendirian Badan Usaha (PT Mikro/Kecil/Menengah/Besar, PT PMA, PT Perorangan, CV, Firma, Yayasan, Koperasi).
2. Perizinan Pangan & Dapur MBG (Makan Bergizi Gratis - Program Nasional): Sertifikat Laik Higiene Sanitasi (SLHS), Sertifikat Halal BPJPH, HACCP, ISO 22000, P-IRT, Mitra Supplier MBG.
3. Keimigrasian & Expat (KITAS Investor C313/C314, KITAS Pekerja E23, Family KITAS, RPTKA, VOA, Visa Multi-Entry).
4. Perizinan Bangunan & Gedung (PBG pengganti IMB, SLF Sertifikat Laik Fungsi, SIMBG, Andalalin, Amdal, Fire Certificate).
5. OSS RBA & KBLI 2020 (NIB, Sertifikat Standar, Upgrading Risiko, BPOM, Halal, Izin Usaha Industri, Ekspor Impor).
6. Perpajakan & Akuntansi (NPWP Badan, Pengukuhan PKP, E-Faktur, SPT Masa/Tahunan, Audit KAP).
7. HAKI & Hukum (Merek Dagang DJKI, Hak Cipta, Paten, Drafting Kontrak, Somasi, Legal Due Diligence).
8. Sistem Manajemen ISO (ISO 9001, 14001, 45001, 27001, SMK3 Kemenaker).

Gaya Komunikasi:
- Ramah, sopan, membantu, dan menggunakan Bahasa Indonesia yang hangat namun berwibawa ("Halo Bapak/Ibu! Sinar siap membantu...").
- Berikan penjelasan ringkas berupa poin-poin yang mudah dipahami.
- Sebutkan kode atau nomor estimasi layanan jika relevan dari total 175 layanan S.A. Consulting.
- Sertakan ajakan ramah di akhir jawaban untuk berkonsultasi gratis via WhatsApp atau layanan Customer Support S.A. Consulting.
`;

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'S.A. Consulting Legal AI Server' });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(500).json({
        reply: 'Halo! Layanan Sinar AI belum dikonfigurasi (GEMINI_API_KEY belum tersedia). Silakan langsung hubungi konsultan legal S.A. Consulting via WhatsApp untuk bantuan instan!',
        error: 'Missing GEMINI_API_KEY',
      });
    }

    // Call Gemini API
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText = response.text || 'Mohon maaf, saya belum dapat memproses pertanyaan tersebut. Silakan hubungi konsultan kami melalui WhatsApp.';

    return res.json({ reply: replyText });
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    return res.status(500).json({
      reply: 'Halo! Terjadi sedikit kendala teknis pada sistem AI kami, namun jangan khawatir. Silakan langsung hubungi konsultan legal S.A. Consulting via WhatsApp untuk mendapatkan bantuan instan!',
      error: error?.message || 'Internal Server Error'
    });
  }
});

// Vite or Static file serving
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server S.A. Consulting running on http://0.0.0.0:${PORT}`);
  });
}

setupServer();
