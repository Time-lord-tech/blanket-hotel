import { GoogleGenAI } from '@google/genai';
import fs from 'fs';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateImage(prompt, filename, aspectRatio = "16:9") {
  console.log(`Generating ${filename}...`);
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-image-preview',
      contents: prompt,
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          imageSize: "1K"
        }
      }
    });

    const parts = response.candidates?.[0]?.content?.parts || [];
    for (const part of parts) {
      if (part.inlineData) {
        const buffer = Buffer.from(part.inlineData.data, 'base64');
        fs.writeFileSync(`./public/${filename}`, buffer);
        console.log(`Saved to ./public/${filename}`);
        return;
      }
    }
    console.log(`No image data found for ${filename}`);
  } catch (e) {
    console.error(`Error generating ${filename}:`, e);
  }
}

async function main() {
  fs.mkdirSync('./public', { recursive: true });
  await generateImage(
    'A modern architectural building with a curved wooden slatted facade and large glass windows, set in a grassy landscape with majestic mountains in the background at dusk. Photorealistic, high resolution, architectural visualization, 3d render style, muted earthy tones.',
    'hero-bg.png',
    '16:9'
  );
  await generateImage(
    'A 3D cross-section rendering of a modern wall showing layers of wood, insulation, and concrete. Clean, technical, architectural visualization, isolated on a solid background.',
    'wall-cross-section.png',
    '1:1'
  );
  await generateImage(
    'A modern, minimalist luxury bed with gray and white bedding in a clean room. Photorealistic, interior design photography.',
    'room-tour.png',
    '16:9'
  );
}

main();
