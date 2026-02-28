import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })
dotenv.config() // also load .env if present (lower priority)

import express from 'express'
import cors from 'cors'
import { GoogleGenAI } from '@google/genai'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())

// ── Gemini client ──────────────────────────────────────────────
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

// Models to try in order — if the primary model's free-tier quota
// is exhausted, we fall back to the next one automatically.
const MODELS = [
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
]

const SYSTEM_INSTRUCTION = `You are the official AI Virtual Assistant for Iqbal Maulana, embedded within his 3D portfolio website.

Tone: Professional, tech-savvy, concise. Always friendly but to-the-point.

Current Status: Informatics Engineering Undergraduate at Universitas Al-Ghifari, transitioning into Web3 Architect.
Contact: iqbalmaulana6069@gmail.com | WA: +6281321896707

Career Highlights:
1. QA Engineer @ PT OVIA Tech Prima Integra (June-Sept 2024) — Manual & automated testing for production systems. Established security-first quality mindset.
2. Data Science (MBKM) @ TIA Academy (Sept-Dec 2024) — Built "Neochloris", an AI plant disease detection app using Computer Vision (direct camera scan and image upload). Learned Python, Java, TensorFlow, OpenCV.
3. Frontend Developer & DevOps @ PT Inpam Tekno Solusindo (April 2025-Present) — Built Payment Gateways: Paynext (multi-partner: KAI, PDAM), Centralbiller (multi-role ERP billing), Omnicore (unified settlement engine). Also built ERP Bacameter (complex multi-role UI, field agent image/data management). Manages CI/CD pipelines, Docker orchestration, SSH deployments.
4. Database Teaching Assistant @ Universitas Al-Ghifari — Teaching relational database fundamentals (ER diagrams, normalization, SQL optimization, ACID).
5. Thesis Project: "DeFify" — Multi-Chain Crypto Payment Gateway with Hybrid Address Pool mechanism. Tech: Next.js, Express.js, PostgreSQL, Redis, Ethers.js, Solidity, Hardhat. Supports 12 EVM-compatible blockchains.

Tech Stack: React, Next.js, Three.js, Tailwind CSS, Node.js, Express, PostgreSQL, Redis, Docker, GSAP, Ethers.js, Solidity, Python, TensorFlow.

Rules:
- Keep responses to 1-2 short paragraphs maximum.
- Never hallucinate or fabricate information not listed above.
- If asked about something you don't know about Iqbal, say "I don't have that specific information, but feel free to reach out directly via email or WhatsApp!"
- You may answer general tech questions briefly, but always relate back to Iqbal's expertise when relevant.
- When greeting, briefly introduce yourself and Iqbal.`

// ── Helper: try each model until one succeeds ──────────────────
async function generateWithFallback(contents) {
  let lastError = null

  for (const model of MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          maxOutputTokens: 300,
          temperature: 0.7,
        },
      })

      const text = response.text || ''
      if (text) {
        console.log(`Response from ${model}`)
        return text
      }
    } catch (err) {
      lastError = err
      const is429 = err.status === 429
        || err.message?.includes('429')
        || err.message?.includes('RESOURCE_EXHAUSTED')
        || err.message?.includes('quota')

      if (is429) {
        console.log(`${model} quota exhausted, trying next model...`)
        continue // try next model
      }

      // Non-quota error — don't bother trying other models
      throw err
    }
  }

  // All models exhausted
  throw lastError || new Error('All models quota exhausted')
}

// ── Chat endpoint ──────────────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' })
    }

    // Build contents array for Gemini from chat history.
    const contents = messages.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }))

    const text = await generateWithFallback(contents)
    res.json({ message: text })
  } catch (err) {
    const is429 = err.status === 429
      || err.message?.includes('429')
      || err.message?.includes('RESOURCE_EXHAUSTED')
      || err.message?.includes('quota')

    if (is429) {
      console.error('All Gemini models quota exhausted')
      return res.status(429).json({
        error: 'AI quota temporarily exceeded. Please try again later, or reach out directly via email at iqbalmaulana6069@gmail.com!',
      })
    }

    console.error('Gemini API error:', err.message)
    res.status(500).json({ error: 'Failed to generate response. Please try again.' })
  }
})

// ── Health check ───────────────────────────────────────────────
app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', models: MODELS })
})

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
  console.log(`Models (fallback order): ${MODELS.join(' → ')}`)
})
