import "./globals.css";
import Footer from "./components/Footer";
import { Navbar } from "./components/Navbar";

export const metadata = {
  metadataBase: new URL("https://covgen-ai.vercel.app"),
  manifest: "/manifest.json",
  title: "Developer Resume Builder & AI Cover Letter Generator | CovGen",
  description:
    "Build ATS-friendly resumes and personalized cover letters for software engineering roles. Connect your tech stack, projects, and experience to each job description.",
  keywords: [
    "software engineer resume builder",
    "developer cover letter generator",
    "ATS friendly developer resume",
    "AI resume builder for software engineers",
    "frontend engineer resume",
    "backend developer cover letter",
    "technical resume job description matching",
    "LinkedIn engineering job cover letter",
    "CovGen",
  ],
  authors: [
    { name: "Samaresh Das", url: "https://portfolio-2-tau-sable.vercel.app/" },
  ],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Resumes & Cover Letters for Software Engineers | CovGen",
    description:
      "Turn your technical skills, shipped projects, and engineering experience into a tailored resume and cover letter.",
    url: "https://covgen-ai.vercel.app/",
    siteName: "CovGen",
    images: [
      {
        url: "https://covgen-ai.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "CovGen App Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Resumes & Cover Letters for Software Engineers | CovGen",
    description:
      "AI resume building and personalized cover letters, focused on software developers.",
    images: ["https://covgen-ai.vercel.app/og-image.png"],
  },
  verification: {
    google: "H3Nzgw2aM8kSSZm3bnMKtygZ9lDBUapHc3pkBWeFb0Y",
  },
};

import GoogleProviderWrapper from "./components/GoogleProviderWrapper";

import AuthGuard from "./components/AuthGuard";
import V2FeaturesModal from "./components/V2FeaturesModal";
import AppToaster from "./components/AppToaster";

export default async function RootLayout({ children }) {
  // # Structured data reflects the developer-only product scope without adding
  // # unverified ratings, customer counts, or a second source of pricing facts.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CovGen",
    description:
      "AI resume builder and personalized cover letter generator for software engineers.",
    audience: {
      "@type": "Audience",
      audienceType: "Software engineers and developers",
    },
    featureList: [
      "Technical resume analysis",
      "Job description tailoring",
      "Developer cover letter generation",
      "PDF export",
    ],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <GoogleProviderWrapper>
          <AuthGuard>
            <Navbar />
            {children}
            <Footer />
            <V2FeaturesModal />
            <AppToaster />
          </AuthGuard>
        </GoogleProviderWrapper>
      </body>
    </html>
  );
}
