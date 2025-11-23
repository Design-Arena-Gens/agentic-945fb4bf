import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "n8n AI Image Chat ? Free HF Models",
  description: "Importable n8n template for AI-generated chat conversations with images using free Hugging Face models.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
