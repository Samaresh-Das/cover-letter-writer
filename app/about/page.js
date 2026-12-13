import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Built for Software Engineers | About CovGen",
  description:
    "Meet CovGen: an AI resume builder and cover letter generator focused on software engineers, technical projects, and developer job applications.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans pb-24">
      {/* # The root layout owns navigation; avoid rendering it twice here. */}
      <main className="max-w-5xl mx-auto px-6 pt-32">
        <div className="mb-12">
          <span className="mb-5 inline-block rounded-full border border-violet-100 bg-violet-50 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-violet-600">
            The people behind the product
          </span>
          <h1
            className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Built by a developer.
            <br />
            Focused on developers.
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            CovGen started with a simple observation: writing a personalized
            cover letter takes time away from the work software engineers want
            to do. That same challenge extends to explaining technical
            experience in a focused resume.
          </p>
        </div>

        <section className="grid gap-6 text-slate-600 leading-relaxed md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/60 p-8">
            <h2
              className="text-2xl font-bold text-slate-900 mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Our Mission
            </h2>
            <p>
              Our mission is to help software engineers explain what they build.
              CovGen connects technical skills, real projects, and engineering
              experience to a job description, making it easier to prepare a
              relevant resume and cover letter.
            </p>
          </div>

          <div className="rounded-3xl border border-violet-100 bg-violet-50/40 p-8">
            <h2
              className="text-2xl font-bold text-slate-900 mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              What is CovGen?
            </h2>
            <p>
              CovGen combines an AI resume builder with a developer cover letter
              generator. Upload a resume to analyze and tailor it for an
              engineering role, or use a job description or LinkedIn job link to
              generate a personalized cover letter. Review your content and
              prepare it for your application.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 p-8 md:col-span-2">
            <h2
              className="text-2xl font-bold text-slate-900 mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Who We Serve
            </h2>
            <p>
              CovGen is built specifically for software engineers: frontend,
              backend, full stack, DevOps and cloud, AI and machine learning,
              and mobile developers. Whether you are applying for an engineering
              internship or your next experienced role, the focus stays on your
              technical work.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 text-slate-300 md:col-span-2">
            <h2
              className="text-2xl font-bold text-white mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              The Founder
            </h2>
            <p className="mb-4">
              CovGen was founded and is operated by{" "}
              <strong>Samaresh Das</strong> (Individual/Sole Proprietor), a
              developer passionate about building tools that solve real-world
              problems. With a background in software engineering and a deep
              interest in AI, Samaresh created CovGen to help fellow developers
              explain their experience in job applications.
            </p>
            <p className="text-sm text-slate-400 italic">
              &quot;I wanted to build something that actually helps people get
              closer to their dream jobs by removing the friction of writing
              cover letters.&quot; — Samaresh Das
            </p>
          </div>
        </section>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/?mode=resume"
            className="rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white"
          >
            Explore the resume builder
          </Link>
          <Link
            href="/?mode=cover-letter"
            className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700"
          >
            Explore cover letters
          </Link>
        </div>
      </main>
    </div>
  );
}
