import type { Metadata, Viewport } from "next";
import { Orbitron, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050814",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Dinesh Karthick D | Embedded Systems, IoT & ECE Engineering Portfolio",
  description:
    "Portfolio of Dinesh Karthick D — Final-year B.E. Electronics & Communication Engineering student at Er. Perumal Manimekalai College of Engineering, Hosur. Embedded Systems, IoT, Robotics, VLSI, and E-Mobility.",
  keywords: [
    "Dinesh Karthick D",
    "Embedded Systems Engineer",
    "Electronics and Communication Engineering",
    "IoT Portfolio",
    "Arduino",
    "ESP32",
    "E-Mobility",
    "Hosur ECE Student",
    "KiCad",
    "VHDL",
  ],
  authors: [{ name: "Dinesh Karthick D" }],
  openGraph: {
    title: "Dinesh Karthick D | Aspiring Embedded Systems & IoT Engineer",
    description:
      "Engineering Intelligence. Connecting Technology. Building the Future. Explore projects, industrial training, certifications, and resume.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dinesh Karthick D",
    jobTitle: "Aspiring Embedded Systems Engineer",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Er. Perumal Manimekalai College of Engineering, Hosur",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hosur",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    email: "mailto:dineshkarthick2812@gmail.com",
    sameAs: ["https://www.linkedin.com/in/dinesh-karthick-d-61343b296"],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${orbitron.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-obsidian text-slate-100 selection:bg-cyan-400/25 selection:text-cyan-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
