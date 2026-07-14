import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fikria AI Consultant",
  description:
    "Turning Ideas into Intelligent Solutions — chat with Fikria's AI consultant to find the right digital solution for your business.",
};

// Runs before hydration to apply the saved theme without a flash.
const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (theme === 'dark' || (!theme && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
