import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0F171E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Dinesh Karthick D | Embedded Systems, IoT & ECE Portfolio",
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
    sameAs: [
      "https://www.linkedin.com/in/dinesh-karthick-d-61343b296",
      "https://github.com/Dineshkarthick2812",
    ],
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-[#0F171E] text-[#F2F4F8] selection:bg-[#00A8E1]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
