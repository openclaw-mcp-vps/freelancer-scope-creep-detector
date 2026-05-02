import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScopeGuard – Detect and price scope creep automatically",
  description: "AI-powered scope creep detection for freelancers. Analyze client messages, catch scope creep early, and get instant pricing suggestions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="23578435-322d-4b06-b218-a040ca5c7a81"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
