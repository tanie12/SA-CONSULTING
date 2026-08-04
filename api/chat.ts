import { GoogleGenAI } from '@google/genai';

const apiKey = process.env.GEMINI_API_KEY || 'AIzaSyAYAs_kbVQl_RrGr97uxmQ45Bpd17Piiio';

const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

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

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { message } = body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const activeApiKey = process.env.GEMINI_API_KEY || 'AIzaSyAYAs_kbVQl_RrGr97uxmQ45Bpd17Piiio';
    if (!activeApiKey) {
      return res.status(500).json({
        reply: 'Halo! Chatbot membutuhkan GEMINI_API_KEY.',
        error: 'Missing GEMINI_API_KEY',
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText =
      response.text ||
      'Mohon maaf, saya belum dapat memproses pertanyaan tersebut. Silakan hubungi konsultan kami melalui WhatsApp.';

    return res.status(200).json({ reply: replyText });
  } catch (error: any) {
    console.error('Error in Vercel Serverless /api/chat:', error);
    return res.status(500).json({
      reply: 'Halo! Terjadi kendala teknis pada server AI. Mohon pastikan GEMINI_API_KEY telah diisi di Vercel Dashboard, atau hubungi konsultan kami via WhatsApp.',
      error: error?.message || 'Internal Server Error',
    });
  }
}
