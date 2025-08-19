// src/app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Jemal Eyasu | Full Stack Developer",
  description: "Portfolio of Jemal Eyasu, a full stack developer building scalable, secure, and beautiful apps.",
  keywords: [
    "Jemal Eyasu",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Web Developer",
    "Portfolio",
  ],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Jemal Eyasu | Full Stack Developer",
    description:
      "Explore the portfolio of Jemal Eyasu, a passionate full stack engineer crafting modern web apps.",
    url: "https://jemaleyasu.dev", // <- Change to your deployed domain
    siteName: "Jemal Eyasu Portfolio",
    images: [
      {
        url: "/og-image.png", // <- Place in /public folder
        width: 1200,
        height: 630,
        alt: "Jemal Eyasu Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jemal Eyasu Portfolio",
    description: "Full stack developer building scalable and beautiful apps.",
    images: ["/og-image.png"],
    creator: "@jemaleyasu", // Optional: your Twitter username
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
