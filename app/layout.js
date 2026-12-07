import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig, socialLinks } from "@/lib/data";
import { MotionProvider } from "@/components/ui/animations";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: [
    "Gaurav Singh",
    "IIT Jodhpur",
    "Software Engineer",
    "Backend Engineer",
    "Systems Programming",
    "Distributed Systems",
    "OpenTelemetry",
    "Go",
    "C++",
    "Mini Redis",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport = {
  themeColor: "#08090B",
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    email: `mailto:${siteConfig.email}`,
    url: siteConfig.url,
    sameAs: [socialLinks.github.url, socialLinks.linkedin.url, socialLinks.leetcode.url],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.education.institution,
    },
    knowsAbout: [
      "Backend Systems",
      "Distributed Systems",
      "Systems Programming",
      "Concurrency",
      "Go",
      "C++",
      "OpenTelemetry",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-background font-sans text-text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
