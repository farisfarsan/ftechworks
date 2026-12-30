import { Archivo, Space_Grotesk } from "next/font/google";

// Self-hosted via next/font: no external request, no render-blocking <link>.
// One variable family: normal width for body copy, stretched wide for headings
// (see `.wide` in globals.css), which needs the width axis.
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans",
  display: "swap",
});

// The small label above each service page title.
export const grotesk = Space_Grotesk({ subsets: ["latin"], weight: "600", variable: "--font-label", display: "swap" });
