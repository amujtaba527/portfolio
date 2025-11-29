import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono, Lexend_Mega } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk", // Matches CSS
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono", // Matches CSS
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const lexendMega = Lexend_Mega({
  subsets: ["latin"],
  variable: "--font-lexend-mega", // Matches CSS
  weight: ["700", "900"],
});

export const metadata: Metadata = {
  title: "Ahmad Mujtaba",
  description: "Portfolio of Ahmad Mujtaba, Software Engineer specialized in DevOps and Full Stack Development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${spaceMono.variable} ${lexendMega.variable} antialiased`}
        suppressHydrationWarning 
      >
        {children}
      </body>
    </html>
  );
}
