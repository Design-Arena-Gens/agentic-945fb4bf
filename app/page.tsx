import Link from "next/link";

export default function Page() {
  return (
    <main className="container">
      <h1 className="h1">n8n Template: AI Chat with Generated Images (Free HF Models)</h1>
      <p className="p" style={{ marginTop: 12 }}>
        Import this n8n workflow to automatically create multi-turn chat conversations and generate an image per turn using free Hugging Face models. No paid APIs required (uses your free Hugging Face token).
      </p>

      <div className="card">
        <h2 className="h2">Download the n8n workflow</h2>
        <p className="p">Import this JSON into n8n (top-left menu ? Import from file):</p>
        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          <a className="button" href="/workflows/ai-image-chat-n8n.json" download>
            Download JSON
          </a>
          <Link className="button" href="#instructions">Setup Instructions</Link>
        </div>
      </div>

      <div className="card" id="instructions">
        <h2 className="h2">Setup Instructions</h2>
        <ol className="list">
          <li>Create a free Hugging Face account and token.</li>
          <li>Import the workflow JSON into your n8n instance.</li>
          <li>Open the ?Config? node and paste your Hugging Face token.</li>
          <li>Optionally adjust LLM and image models. Defaults:
            <ul>
              <li>LLM: meta-llama/Meta-Llama-3-8B-Instruct</li>
              <li>Image: stabilityai/sdxl-turbo (fast), or black-forest-labs/FLUX.1-dev (high quality)</li>
            </ul>
          </li>
          <li>Run via Manual Trigger, or enable the Webhook and use the provided URL.</li>
        </ol>
      </div>

      <div className="card">
        <h2 className="h2">Webhook usage</h2>
        <p className="p">POST JSON body to the Webhook:</p>
        <pre className="code">{`{
  "theme": "cozy winter cafe",
  "turns": 4,
  "style": "cinematic, warm lighting, 35mm",
  "negative": "blurry, distorted, lowres"
}`}</pre>
        <p className="p" style={{ marginTop: 8 }}>
          Response returns an array of conversation turns with base64 data URLs for generated images.
        </p>
      </div>

      <p className="footer">Made for quick deployment on Vercel. Works with free Hugging Face Inference API.</p>
    </main>
  );
}
