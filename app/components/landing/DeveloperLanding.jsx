"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LuArrowRight,
  LuCheck,
  LuCode,
  LuFileText,
  LuGitBranch,
  LuMail,
  LuSparkles,
  LuTerminal,
} from "react-icons/lu";
import LandingFooter from "./LandingFooter";
import FlowConnections from "./FlowConnections";
import {
  FeatureSection,
  ProductEngine,
  WorkflowSection,
  ReviewDesk,
  ProductFaq,
  FinalSection,
} from "./LandingSections";
import styles from "./DeveloperLanding.module.css";

// # Copy is based on the existing product pages. Illustrations are explicitly
// # labeled samples, with no invented customers, scores, or hiring guarantees.
const PRODUCTS = {
  resume: {
    eyebrow: "AI RESUME BUILDER FOR SOFTWARE ENGINEERS",
    title: "You build great software.",
    highlight: "Build a resume to match.",
    description:
      "Turn your tech stack, projects, and engineering experience into an ATS-friendly resume. Tailor your technical skills and contributions to the software engineering role you want next.",
    cta: "Build my developer resume",
    output: "A role-specific developer resume",
  },
  "cover-letter": {
    eyebrow: "AI COVER LETTER GENERATOR FOR DEVELOPERS",
    title: "Your experience has a story.",
    highlight: "Introduce it to your next team.",
    description:
      "Connect your engineering experience to the job description. Create a personalized developer cover letter from a LinkedIn job link or pasted requirements, then make the introduction your own.",
    cta: "Write my developer cover letter",
    output: "A personalized developer cover letter",
  },
};
const ROLES = [
  "Frontend",
  "Backend",
  "Full stack",
  "DevOps / Cloud",
  "AI / ML",
  "Mobile",
];
const NAV_LINKS = [
  ["Features", "#features"],
  ["How it works", "#how-it-works"],
  ["Pricing", "/pricing"],
  ["Resources", "/blogs"],
];

function ArrowLink({ href, children, secondary = false }) {
  return (
    <Link
      href={href}
      className={secondary ? styles.secondaryButton : styles.primaryButton}
    >
      {children}
      <LuArrowRight aria-hidden="true" />
    </Link>
  );
}

function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link href="/" aria-label="CovGen home" className={styles.brand}>
          <Image
            src="/logo.jpg"
            width={34}
            height={34}
            alt=""
            className={styles.logo}
          />
          CovGen
          <span className={styles.brandTag}>for developers</span>
        </Link>
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {NAV_LINKS.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className={styles.headerActions}>
          <Link href="/auth" className={styles.signIn}>
            Sign in
          </Link>
          <Link href="/auth" className={styles.headerCta}>
            Get started <LuArrowRight aria-hidden="true" />
          </Link>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="public-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="public-mobile-menu"
          className={styles.mobileNav}
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

// # This deterministic sample changes with the selected product. It makes no
// # backend requests and never implies a live generation or promised ATS score.
function ProductPreview({ isResume }) {
  return (
    <div className={styles.previewShell}>
      <div className={styles.previewToolbar}>
        <div className={styles.windowDots} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>
          <LuTerminal aria-hidden="true" /> covgen / application-workspace
        </span>
        <span className={styles.previewLabel}>Illustrative preview</span>
      </div>
      <div className={styles.previewGrid}>
        <aside className={styles.previewSidebar}>
          <span className={styles.smallLabel}>YOUR APPLICATION</span>
          <div
            className={isResume ? styles.sidebarSelected : styles.sidebarItem}
          >
            <LuFileText aria-hidden="true" /> Developer resume
          </div>
          <div
            className={!isResume ? styles.sidebarSelected : styles.sidebarItem}
          >
            <LuMail aria-hidden="true" /> Cover letter
          </div>
          <div className={styles.sidebarDivider} />
          <span className={styles.smallLabel}>ROLE CONTEXT</span>
          <strong>Frontend Engineer</strong>
          <p>React · TypeScript · Next.js</p>
          <div className={styles.contextChip}>
            <LuCheck aria-hidden="true" /> Job description added
          </div>
          <div className={styles.contextChip}>
            <LuCheck aria-hidden="true" /> Experience connected
          </div>
          <div className={styles.miniTerminal}>
            <span>$ application.prepare</span>
            <br />
            your experience
            <br />
            <b>+ the right context</b>
          </div>
        </aside>
        <div className={styles.previewDocument}>
          <div className={styles.documentHeading}>
            <span className={styles.documentIcon} aria-hidden="true">
              {isResume ? <LuFileText /> : <LuMail />}
            </span>
            <div>
              <span className={styles.smallLabel}>SAMPLE OUTPUT</span>
              <h2>
                {isResume
                  ? "Engineering, on paper."
                  : "A more personal introduction."}
              </h2>
            </div>
            <span className={styles.draftBadge}>Draft</span>
          </div>
          <div className={styles.documentPaper}>
            <span className={styles.paperLabel}>
              {isResume ? "SOFTWARE ENGINEER" : "FRONTEND ENGINEER APPLICATION"}
            </span>
            <h3>{isResume ? "Alex Chen" : "Dear Engineering Team,"}</h3>
            <p>
              {isResume
                ? "Frontend engineer focused on accessible, performant web applications with React, TypeScript, and Next.js."
                : "I’m interested in your Frontend Engineer role. My experience building React and Next.js applications connects directly with your team’s focus on accessible, performant web experiences."}
            </p>
            <div className={styles.paperRule} />
            <h4>
              {isResume
                ? "EXPERIENCE & PROJECTS"
                : "CONNECTING EXPERIENCE TO THE ROLE"}
            </h4>
            <p>
              {isResume
                ? "Built TypeScript web applications integrating REST APIs, with a focus on interface performance and accessibility."
                : "My work includes TypeScript web applications, REST API integrations, and translating design specifications into accessible interfaces. I’d welcome the chance to bring that experience to your frontend team."}
            </p>
            <div className={styles.skillChips}>
              {["React", "TypeScript", "REST APIs", "Accessibility"].map(
                (skill) => (
                  <span key={skill}>{skill}</span>
                ),
              )}
            </div>
          </div>
          <div className={styles.previewStatus}>
            <LuSparkles aria-hidden="true" />
            <span>Your technical experience. A clearer story.</span>
            <LuCheck aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

const CONTEXT_EDGES = [
  { from: "context-0", to: "context-core", toPort: 0.25 },
  { from: "context-1", to: "context-core" },
  { from: "context-2", to: "context-core", toPort: 0.75 },
  { from: "context-core", to: "context-output" },
];
const CONTEXT_STACKED_EDGES = [
  { from: "context-inputs", to: "context-core" },
  { from: "context-core", to: "context-output" },
];

function PipelineDiagram({ output }) {
  const containerRef = useRef(null);
  const inputs = [
    [LuCode, "Your tech stack", "Skills, tools & frameworks"],
    [LuGitBranch, "Your engineering work", "Projects & experience"],
    [LuFileText, "The job description", "Technical role requirements"],
  ];

  return (
    <div className={styles.pipeline} ref={containerRef}>
      <FlowConnections
        containerRef={containerRef}
        edges={CONTEXT_EDGES}
        stackedEdges={CONTEXT_STACKED_EDGES}
        breakpoint={760}
      />
      <div className={styles.pipelineInputs} data-flow-node="context-inputs">
        {inputs.map(([Icon, label, detail], index) => (
          <div
            className={styles.pipelineNode}
            key={label}
            data-flow-node={"context-" + index}
          >
            <Icon aria-hidden="true" />
            <span>
              {label}
              <small>{detail}</small>
            </span>
          </div>
        ))}
      </div>
      <div className={styles.pipelineCore} data-flow-node="context-core">
        <span className={styles.coreOrbit} aria-hidden="true" />
        <LuSparkles aria-hidden="true" />
        <strong>CovGen</strong>
        <small>Context → clarity</small>
      </div>
      <div className={styles.pipelineOutput} data-flow-node="context-output">
        <LuCheck aria-hidden="true" />
        <strong>{output}</strong>
        <small>Ready for your review</small>
      </div>
    </div>
  );
}

export default function DeveloperLanding({ initialMode = "resume" }) {
  const [motionPaused, setMotionPaused] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  // # A single URL-backed state keeps deep links and browser navigation aligned
  // # with the selected pill. Preserve other query values when changing mode.
  const requestedMode = searchParams.get("mode") || initialMode;
  const mode = requestedMode === "cover-letter" ? "cover-letter" : "resume";
  const isResume = mode === "resume";
  const copy = PRODUCTS[mode];

  function switchProduct(nextMode) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", nextMode);
    router.replace(`/?${params.toString()}`, { scroll: false });
  }

  return (
    <div
      className={styles.landing}
      data-product={mode}
      data-motion={motionPaused ? "paused" : "running"}
    >
      <PublicHeader />
      <main id="main-content">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroGrid} aria-hidden="true" />
          <div
            className={styles.productSwitcher}
            role="group"
            aria-label="Choose an application tool"
          >
            <button
              type="button"
              aria-pressed={!isResume}
              onClick={() => switchProduct("cover-letter")}
            >
              <LuMail aria-hidden="true" /> Cover letters
            </button>
            <button
              type="button"
              aria-pressed={isResume}
              onClick={() => switchProduct("resume")}
            >
              <LuFileText aria-hidden="true" /> Resume builder
            </button>
          </div>
          <div className={styles.eyebrow}>
            <span />
            {copy.eyebrow}
          </div>
          <h1 id="hero-title">
            {copy.title}
            <br />
            <span>{copy.highlight}</span>
          </h1>
          <p className={styles.heroDescription}>{copy.description}</p>
          <div className={styles.heroActions}>
            <ArrowLink href="/auth">{copy.cta}</ArrowLink>
            <ArrowLink href="#how-it-works" secondary>
              Explore the workflow
            </ArrowLink>
          </div>
          <p className={styles.heroNote}>
            <LuCheck aria-hidden="true" /> Built for developers <span>·</span>{" "}
            Your experience, tailored to the role
          </p>
          <button
            type="button"
            className={styles.motionToggle}
            aria-pressed={motionPaused}
            onClick={() => setMotionPaused((paused) => !paused)}
          >
            {motionPaused ? "Play animations" : "Pause animations"}
          </button>
          <ProductPreview isResume={isResume} />
        </section>

        <section
          className={styles.rolesSection}
          aria-label="Software engineering backgrounds"
        >
          <p>Different stacks. One engineering mindset.</p>
          <div>
            {ROLES.map((role) => (
              <span key={role}>
                <LuCode aria-hidden="true" />
                {role}
              </span>
            ))}
          </div>
        </section>

        {/* # Reset exploratory UI on product changes; every section has its own
            # product copy and diagrams rather than a shared heading with a noun swap. */}
        <div key={mode}>
          <FeatureSection mode={mode} />
          <ProductEngine mode={mode} />
          <section
            className={styles.sharedSection}
            aria-labelledby="shared-heading"
          >
            <div className={styles.sharedHeading}>
              <span className={styles.kicker}>
                THE THINKING BEHIND BOTH TOOLS
              </span>
              <h2 id="shared-heading">
                Your experience. The role. A clearer draft.
              </h2>
              <p>
                CovGen brings your technical background and the job requirements
                into the same workspace. The resume organizes the evidence; the
                cover letter explains its relevance. Your review gives either
                document its final shape.
              </p>
            </div>
            <PipelineDiagram output={copy.output} />
            <p className={styles.pipelineLegend}>
              An illustration of the process, not a live generation. You review
              the output before applying.
            </p>
          </section>
          <WorkflowSection mode={mode} />
          <ReviewDesk mode={mode} />
          <ProductFaq mode={mode} />
          <FinalSection mode={mode} />
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
