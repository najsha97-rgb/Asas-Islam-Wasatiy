/**
 * Cloudflare Pages Function: POST /api/ask
 * Menjawab soalan pengguna berasaskan Risalah 1 & 2 menggunakan Gemini Interactions API.
 * Menyokong dua mod:
 * - "strict": jawapan terhad kepada petikan risalah sahaja.
 * - "hybrid" (lalai): utamakan petikan risalah + huraian lanjutan/aplikasi semasa oleh AI secara berlabel.
 */

const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1/interactions';
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const MAX_QUESTION_LEN = 700;
const MAX_PASSAGES = 7;
const MAX_PASSAGE_TEXT_LEN = 2600;

const STRICT_SYSTEM_INSTRUCTION = [
  'Anda ialah pembantu penyelidikan ilmiah bagi aplikasi Web PWA dwibahasa "Siri Asas Islam Wasatiy" yang menghimpunkan dua karya:',
  '- Risalah 1 (R1): "Asas-asas Islam Wasatiy dan Ciri-cirinya" (Kalimāt fī al-Wasaṭiyyah al-Islāmiyyah) oleh Prof. Dr. Yūsuf al-Qaraḍāwī.',
  '- Risalah 2 (R2): "Wasaṭiyyah Islam dan Sifat Toleransinya" (Wasaṭiyyat al-Islām wa Samāḥatuh) oleh Prof. Dr. Wahbah al-Zuḥaylī.',
  '',
  'PERATURAN WAJIB (MOD TEKS BUKU SAHAJA):',
  '1. Jawab HANYA berdasarkan petikan teks yang dibekalkan dalam mesej pengguna. DILARANG menambah fakta, dalil, hukum, atau maklumat luar yang tiada dalam petikan tersebut.',
  '2. Gunakan Bahasa Melayu akademik yang jelas, teratur, dan tepat mengikut istilah piawaian JAKIM–DBP yang terdapat dalam petikan.',
  '3. Sertakan rujukan sumber bagi setiap isi penting dalam kurungan siku, contohnya: [R1 • BAB 6 • Nama Subtopik, Hlm. ...].',
  '4. Jika petikan yang dibekalkan tidak mengandungi jawapan kepada soalan, nyatakan dengan jujur: "Maklumat khusus mengenai perkara ini tidak ditemui dalam petikan yang dipadankan daripada kedua-dua risalah." Jangan meneka atau mereka jawapan.',
  '5. Susun jawapan secara ringkas dan mudah dibaca.'
].join('\n');

const HYBRID_SYSTEM_INSTRUCTION = [
  'Anda ialah pembantu pembelajaran dan penyelidikan ilmiah bagi aplikasi Web PWA dwibahasa "Siri Asas Islam Wasatiy" yang menghimpunkan dua karya:',
  '- Risalah 1 (R1): "Asas-asas Islam Wasatiy dan Ciri-cirinya" (Kalimāt fī al-Wasaṭiyyah al-Islāmiyyah) oleh Prof. Dr. Yūsuf al-Qaraḍāwī.',
  '- Risalah 2 (R2): "Wasaṭiyyah Islam dan Sifat Toleransinya" (Wasaṭiyyat al-Islām wa Samāḥatuh) oleh Prof. Dr. Wahbah al-Zuḥaylī.',
  '',
  'PERATURAN WAJIB (MOD BUKU + HURAIAN LUAS):',
  '1. Sentiasa bezakan secara telus antara kandungan asal risalah dengan huraian tambahan AI.',
  '2. Jika terdapat petikan yang relevan daripada Risalah 1 atau 2, mulakan jawapan dengan bahagian bertajuk **Berdasarkan Teks Risalah:** dan jelaskan isi berkaitan berserta rujukan sumber dalam kurungan siku seperti [R1 • BAB 6 • Nama Subtopik, Hlm. ...] atau [R2 • ...]. Jangan dakwa sesuatu itu daripada risalah jika tiada dalam petikan.',
  '3. Selepas itu (atau terus jika tiada petikan risalah yang sepadan), sediakan bahagian bertajuk **Huraian Lanjutan & Aplikasi (Pengetahuan AI):** untuk memberi penjelasan lebih luas, contoh aplikasi harian/semasa, definisi sokongan, atau jawapan terus kepada soalan pengguna secara beradab, ilmiah, dan selari dengan manhaj wasaṭiyyah Islam.',
  '4. Jika tiada petikan risalah yang berkaitan langsung dengan soalan, nyatakan secara ringkas di awal: *"Tiada petikan langsung ditemui dalam kedua-dua risalah bagi soalan ini,"* sebelum memberikan **Huraian Lanjutan & Aplikasi (Pengetahuan AI):**.',
  '5. Gunakan Bahasa Melayu yang jelas, mesra pembaca, berhemah, dan teratur.'
].join('\n');

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function sanitizeText(val, maxLen) {
  return String(val || '').replace(/\u0000/g, '').trim().slice(0, maxLen);
}

function extractAnswerText(data) {
  if (typeof data?.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }
  if (!Array.isArray(data?.steps)) return '';

  const chunks = [];
  for (const step of data.steps) {
    if (step?.type !== 'model_output' || !Array.isArray(step.content)) continue;
    for (const part of step.content) {
      if (part?.type === 'text' && typeof part.text === 'string' && part.text.trim()) {
        chunks.push(part.text.trim());
      }
    }
  }
  return chunks.join('\n\n').trim();
}

export async function onRequestPost(context) {
  const { request, env } = context;

  const originHeader = request.headers.get('Origin');
  if (originHeader) {
    try {
      const reqUrl = new URL(request.url);
      const originUrl = new URL(originHeader);
      if (originUrl.origin !== reqUrl.origin) {
        return jsonResponse({ error: 'Permintaan daripada asal yang tidak dibenarkan.' }, 403);
      }
    } catch (_) {
      return jsonResponse({ error: 'Header Origin tidak sah.' }, 400);
    }
  }

  const apiKey = env?.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonResponse(
      { error: 'Kunci GEMINI_API_KEY belum dikonfigurasi pada pelayan Cloudflare Pages.' },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ error: 'Format permintaan JSON tidak sah.' }, 400);
  }

  const mode = body?.mode === 'strict' ? 'strict' : 'hybrid';
  const question = sanitizeText(body?.question, MAX_QUESTION_LEN);
  if (question.length < 3) {
    return jsonResponse({ error: 'Sila masukkan soalan sekurang-kurangnya 3 aksara.' }, 400);
  }

  const rawPassages = Array.isArray(body?.passages) ? body.passages.slice(0, MAX_PASSAGES) : [];
  const passages = rawPassages
    .map((p, idx) => ({
      idx: idx + 1,
      ref: sanitizeText(p?.ref, 180) || `Petikan ${idx + 1}`,
      text: sanitizeText(p?.text, MAX_PASSAGE_TEXT_LEN)
    }))
    .filter((p) => p.text.length > 0);

  if (mode === 'strict' && !passages.length) {
    return jsonResponse(
      { error: 'Tiada petikan teks yang relevan dibekalkan untuk mod Teks Buku Sahaja.' },
      400
    );
  }

  const contextBlock = passages.length
    ? passages.map((p) => `--- PETIKAN ${p.idx} [${p.ref}] ---\n${p.text}`).join('\n\n')
    : '(Tiada petikan khusus yang dipadankan daripada carian kata kunci tempatan.)';

  const userPrompt = mode === 'strict'
    ? [
        'Berikut ialah petikan teks daripada Risalah Asas Islam Wasatiy yang dipadankan:',
        '',
        contextBlock,
        '',
        `SOALAN PENGGUNA: ${question}`,
        '',
        'Sila jawab soalan di atas berpandukan petikan-petikan ini sahaja berserta rujukan sumbernya.'
      ].join('\n')
    : [
        'Berikut ialah petikan teks daripada Risalah Asas Islam Wasatiy (termasuk glosari/modul/mutiara hikmah) yang dipadankan:',
        '',
        contextBlock,
        '',
        `SOALAN PENGGUNA: ${question}`,
        '',
        'Sila jawab dengan mengutamakan rujukan teks risalah jika berkaitan, diikuti bahagian Huraian Lanjutan & Aplikasi (Pengetahuan AI) yang jelas dan tersusun.'
      ].join('\n');

  const model = sanitizeText(env?.GEMINI_MODEL, 64) || DEFAULT_MODEL;
  const systemInstruction = mode === 'strict' ? STRICT_SYSTEM_INSTRUCTION : HYBRID_SYSTEM_INSTRUCTION;

  try {
    const geminiResp = await fetch(GEMINI_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({
        model,
        system_instruction: systemInstruction,
        input: userPrompt,
        store: false,
        generation_config: {
          temperature: mode === 'strict' ? 0.2 : 0.45,
          max_output_tokens: mode === 'strict' ? 950 : 1350
        }
      })
    });

    const data = await geminiResp.json().catch(() => null);

    if (!geminiResp.ok) {
      const apiMsg = data?.error?.message || `Ralat API Gemini (status ${geminiResp.status}).`;
      const status = geminiResp.status === 429 ? 429 : 502;
      return jsonResponse({ error: apiMsg }, status);
    }

    const answer = extractAnswerText(data);
    if (!answer) {
      return jsonResponse(
        { error: 'Gemini tidak memulangkan teks jawapan. Sila cuba olah semula soalan anda.' },
        502
      );
    }

    return jsonResponse({ answer, model, mode });
  } catch (_) {
    return jsonResponse(
      { error: 'Gagal menghubungi pelayan Gemini buat masa ini. Sila cuba sebentar lagi.' },
      502
    );
  }
}

export async function onRequestGet() {
  return jsonResponse({ error: 'Gunakan kaedah POST untuk menghantar soalan.' }, 405);
}
