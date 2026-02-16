import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "טופס תביעה דיגיטלי",
  description:
    "הגשת תביעת ביטוח רכב באופן דיגיטלי - פשוט, מהיר ובטוח",
  keywords: ["תביעה", "ביטוח", "רכב", "טופס דיגיטלי"],
  authors: [{ name: "InsureAI" }],
  openGraph: {
    title: "טופס תביעה דיגיטלי",
    description:
      "הגשת תביעת ביטוח רכב באופן דיגיטלי - פשוט, מהיר ובטוח",
    locale: "he_IL",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1b57f5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
