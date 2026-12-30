import { Inter } from "next/font/google";

// Self-hosted via next/font: no external request, no render-blocking <link>.
// One variable file holds every weight. The optical-size axis lets the browser
// switch large text to Inter's tighter display shapes by itself.
export const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-sans",
  display: "swap",
});
