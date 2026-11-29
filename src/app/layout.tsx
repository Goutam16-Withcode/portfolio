import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InspectorOverlay } from "@/components/InspectorOverlay";
import { CommandPalette } from "@/components/CommandPalette";
import { AskAIChat } from "@/components/AskAIChat";

const geistSans = localFont({
  src: "./fonts/geist.woff2",
  variable: "--font-geist-sans",
  weight: "400 800",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  variable: "--font-geist-mono",
  weight: "400 700",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/caveat.woff2",
  variable: "--font-caveat",
  weight: "500 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Goutam Sharma | Data Scientist · ML & Generative AI",
  description:
    "Portfolio of Goutam Sharma — Data Scientist & ML/GenAI Engineer (B.Tech CSE '27, 9.0 CGPA). Production forecasting pipelines, LangGraph multi-agent systems, and multimodal research tools.",
  openGraph: {
    title: "Goutam Sharma | ML & Generative AI Portfolio",
    description:
      "Production ML pipelines, 8-agent LangGraph debugging systems, GraphRAG + MCP agents, and multimodal vision research.",
    images: ["/og?title=Goutam+Sharma&subtitle=Data+Scientist+%C2%B7+ML+%26+Generative+AI"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable}`} suppressHydrationWarning>
      <body>
        <AppProvider>
          <div className="blueprint-shell">
            <div className="rail-track" aria-hidden="true">
              <div className="rail-inner">
                <div className="rail-line left" />
                <div className="rail-line right" />
              </div>
            </div>

            <Navbar />

            <main className="spine">
              {children}
              <Footer />
            </main>

            <InspectorOverlay />
            <CommandPalette />
            <AskAIChat />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
