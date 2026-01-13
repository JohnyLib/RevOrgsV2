import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ScrollProgress from "@/components/ScrollProgress";
import { QuizProvider } from "@/components/QuizContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "react-hot-toast";
import { organizationSchema, websiteSchema, serviceSchema } from "./structured-data";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RevOrgs - Freelance Group | Creative Solutions & Professional Services",
  description: "RevOrgs is a talented freelance group specializing in creative solutions, web development, design, and professional services. Discover our portfolio, meet our team, and see how we can help bring your vision to life.",
  keywords: ["freelance", "web development", "design", "creative solutions", "RevOrgs", "portfolio", "professional services"],
  authors: [{ name: "RevOrgs" }],
  creator: "RevOrgs",
  publisher: "RevOrgs",
  openGraph: {
    title: "RevOrgs - Freelance Group | Creative Solutions & Professional Services",
    description: "RevOrgs is a talented freelance group specializing in creative solutions, web development, design, and professional services.",
    url: "https://revorgs.com",
    siteName: "RevOrgs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RevOrgs - Freelance Group",
    description: "Creative solutions, web development, design, and professional services.",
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    organizationSchema,
    websiteSchema,
    serviceSchema,
  ];

  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var shouldBeDark = theme === 'dark' || (!theme && prefersDark);
                  if (shouldBeDark) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <QuizProvider>
            {structuredData.map((data, index) => (
              <Script
                key={index}
                id={`structured-data-${index}`}
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
              />
            ))}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent-600 focus:text-white focus:rounded-lg"
            >
              Перейти к основному содержимому
            </a>
            <ScrollProgress />
            <Navbar />
            <main role="main" id="main-content" tabIndex={-1}>{children}</main>
            <Footer />
            <ScrollToTop />
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: 'var(--toast-bg)',
                  color: 'var(--toast-color)',
                },
                success: {
                  iconTheme: {
                    primary: '#dc2626',
                    secondary: '#fff',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </QuizProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
