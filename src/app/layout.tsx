import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Thai, Inter } from "next/font/google";
import "../index.css";
import "../global.css";
import Providers from "@/components/providers";
import "react-quill/dist/quill.snow.css"; // For the snow theme

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "oph2026edit",
  description: "oph2026edit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${notoSansThai.variable} ${inter.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
