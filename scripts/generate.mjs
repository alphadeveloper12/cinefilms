/**
 * Direct Google Gemini (Nano Banana) image generation.
 *
 * Usage:  node --env-file=.env scripts/generate.mjs <outfile.png> "<prompt>"
 * Reads GOOGLE_AI_STUDIO_KEY from the gitignored .env.
 *
 * Nano Banana = gemini-2.5-flash-image. (Nano Banana Pro = gemini-3-pro-image-preview.)
 */
import { GoogleGenAI } from '@google/genai'
import { writeFileSync } from 'node:fs'

const apiKey = process.env.GOOGLE_AI_STUDIO_KEY
if (!apiKey) {
  console.error('Missing GOOGLE_AI_STUDIO_KEY (expected in .env)')
  process.exit(1)
}

const out = process.argv[2] || 'out.png'
const prompt = process.argv[3] || 'a cinematic image'
const aspect = process.argv[4] || process.env.GEMINI_ASPECT || '1:1' // 1:1,3:4,4:3,9:16,16:9
const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image'

const ai = new GoogleGenAI({ apiKey })

const res = await ai.models.generateContent({
  model,
  contents: prompt,
  config: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: aspect } },
})

const parts = res?.candidates?.[0]?.content?.parts ?? []
const img = parts.find((p) => p.inlineData?.data)
if (!img) {
  console.error('No image returned. finishReason:', res?.candidates?.[0]?.finishReason)
  console.error('Text parts:', parts.map((p) => p.text).filter(Boolean).join(' | '))
  process.exit(2)
}

writeFileSync(out, Buffer.from(img.inlineData.data, 'base64'))
console.log('WROTE', out, `(${img.inlineData.mimeType})`)
