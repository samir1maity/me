import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { ErrorBoundary } from "@/components/error-boundary";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Samir Maity - Software Engineer & Full-Stack Developer",
  description: "Passionate about building innovative solutions and creating exceptional user experiences. Software Engineer & Full-Stack Developer with expertise in modern web technologies.",
  keywords: ["Samir Maity", "Software Engineer", "Full-Stack Developer", "React", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Samir Maity" }],
  creator: "Samir Maity",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://samirmaity.dev",
    title: "Samir Maity - Software Engineer & Full-Stack Developer",
    description: "Passionate about building innovative solutions and creating exceptional user experiences.",
    siteName: "Samir Maity Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samir Maity - Software Engineer & Full-Stack Developer",
    description: "Passionate about building innovative solutions and creating exceptional user experiences.",
    creator: "@samirmaity",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ErrorBoundary>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
