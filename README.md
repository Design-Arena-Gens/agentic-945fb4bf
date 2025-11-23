# n8n Template: AI Chat with Generated Images (Free HF Models)

This repository hosts a ready-to-import n8n workflow that creates short, multi‑turn chat conversations and generates one image per turn using free Hugging Face Inference API models.

- Download the workflow JSON from `public/workflows/ai-image-chat-n8n.json` or the website once deployed.
- Works with your free Hugging Face access token. No paid APIs required.

## Setup (n8n)
1. Import the workflow JSON into your n8n instance (menu → Import from file).
2. Open the `Config` node and paste your Hugging Face token.
3. Optionally switch models:
   - LLM (text): `meta-llama/Meta-Llama-3-8B-Instruct` (any text-generation model works)
   - Image: `stabilityai/sdxl-turbo` (fast) or `black-forest-labs/FLUX.1-dev` (higher quality)
4. Run via Manual Trigger or enable the Webhook node and POST input to it.

### Webhook Body Example
```json
{
  "theme": "cozy winter cafe",
  "turns": 4,
  "style": "cinematic, warm lighting, 35mm",
  "negative": "blurry, distorted, lowres"
}
```

Response returns `turns[]` with `speaker`, `message`, `image_prompt`, and `image_data_url` (base64 PNG).

## Local site (Next.js)
- A minimal Next.js site is included to host the JSON and instructions.
- Build and deploy to Vercel with the provided command.

### Develop
```bash
npm install
npm run dev
```

### Build
```bash
npm run build
```

### Start
```bash
npm start
```

## Deploy to Vercel
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-945fb4bf
```

After a few seconds, verify:
```bash
curl https://agentic-945fb4bf.vercel.app
```
