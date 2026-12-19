import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "نِكس — مجتمع الفنانين وصنّاع المحتوى",
  description:
    "منصة عربية للأعمال والمانجا والمقالات والفعاليات: انشر أعمالك، تابع المبدعين، وتفاعل مع المجتمع.",
  applicationName: "نِكس",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "نِكس", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: "#07090c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

const themeScript = `
(() => {
  try {
    const stored = localStorage.getItem("nk-theme");
    const theme = stored === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
