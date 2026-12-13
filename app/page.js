import { Suspense } from "react";
import DeveloperLanding from "./components/landing/DeveloperLanding";

// # Each server-rendered product view has its own search description and canonical
// # URL. Explicit resume queries share the default page; cover letters keep their
// # distinct URL because their headings, examples, diagrams, and FAQs differ.
export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const coverLetter = params?.mode === "cover-letter";
  const title = coverLetter
    ? "AI Cover Letter Generator for Software Engineers | CovGen"
    : "AI Resume Builder for Software Engineers | CovGen";
  const description = coverLetter
    ? "Write a developer cover letter using your engineering experience and the job description. Choose your tone, add instructions, and review a personal introduction."
    : "Build an ATS-friendly developer resume from your engineering experience. Compare job requirements, review technical suggestions, choose a template, and export a PDF.";
  const canonical = coverLetter ? "/?mode=cover-letter" : "/";

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Home({ searchParams }) {
  // # Resolve the requested product on the server so the document includes the
  // # selected view's readable content before the interactive controls hydrate.
  const params = await searchParams;
  const initialMode =
    params?.mode === "cover-letter" ? "cover-letter" : "resume";

  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <DeveloperLanding initialMode={initialMode} />
    </Suspense>
  );
}
