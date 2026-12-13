"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import {
  LuArrowRight,
  LuCheck,
  LuCode,
  LuFileText,
  LuMail,
} from "react-icons/lu";
import { LANDING_CONTENT, REVIEW_EXAMPLES } from "./landingContent";
import FlowConnections from "./FlowConnections";
import base from "./DeveloperLanding.module.css";
import styles from "./LandingSections.module.css";

function ActionLink({ children, secondary = false, href = "/auth" }) {
  return (
    <Link
      className={secondary ? base.secondaryButton : base.primaryButton}
      href={href}
    >
      {children}
      <LuArrowRight aria-hidden="true" />
    </Link>
  );
}

function SectionHeading({ label, title, accent, text, id }) {
  return (
    <div className={styles.sectionHeading}>
      <span className={base.kicker}>{label}</span>
      <h2 id={id}>
        {title}
        <br />
        <span>{accent}</span>
      </h2>
      <p>{text}</p>
    </div>
  );
}

// # These are small animated product stories, not a single icon reused six ways.
// # Every motion layer is decorative; the card text explains the same behavior.
function FeatureVisual({ type }) {
  return (
    <div className={styles.featureVisual} data-visual={type} aria-hidden="true">
      {type === "scan" && (
        <>
          <div className={styles.scanDoc}>
            <small>YOUR RESUME</small>
            {["React", "TypeScript", "REST APIs"].map((text, index) => (
              <span key={text} style={{ "--index": index }}>
                {text}
                <LuCheck />
              </span>
            ))}
            <i className={styles.scanBeam} />
          </div>
          <div className={styles.requirements}>
            <small>ROLE REQUIREMENTS</small>
            <b>Frontend engineer</b>
            <span>React</span>
            <span>API integration</span>
            <span>Accessible interfaces</span>
          </div>
        </>
      )}
      {type === "rewrite" && (
        <div className={styles.rewriteCanvas}>
          <small>EXPERIENCE / REFINING THE BULLET</small>
          <p>Worked on web development.</p>
          <span className={styles.rewriteArrow}>↓</span>
          <div className={styles.rewriteResult}>
            Built React interfaces connected to REST APIs.
            <i />
          </div>
          <span className={styles.visualCaption}>
            Contribution + tools + context
          </span>
        </div>
      )}
      {type === "layout" && (
        <div className={styles.sheetStack}>
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className={styles.miniSheet}
              style={{ "--index": index }}
            >
              <span>DEVELOPER RESUME</span>
              <b>Experience</b>
              <i />
              <i />
              <b>Projects</b>
              <i />
              <i />
            </div>
          ))}
          <span className={styles.exportBadge}>YOUR REVIEW → PDF</span>
        </div>
      )}
      {type === "brief" && (
        <div className={styles.briefCanvas}>
          <span>JOB DESCRIPTION</span>
          <p>
            We're looking for a developer with <mark>React experience</mark> and
            an interest in <mark>accessible interfaces.</mark>
          </p>
          <div>
            <LuCode />
            <b>Two points to connect to your work</b>
          </div>
        </div>
      )}
      {type === "evidence" && (
        <div className={styles.evidenceCanvas}>
          <div>
            <LuCode />
            <span>YOUR PROJECT</span>
            <b>React + REST APIs</b>
          </div>
          <svg viewBox="0 0 100 35">
            <path d="M8 4V18H92V32" />
          </svg>
          <div>
            <LuMail />
            <span>THE ROLE</span>
            <b>Frontend development</b>
          </div>
        </div>
      )}
      {type === "voice" && (
        <div className={styles.voiceCanvas}>
          <div className={styles.toneOptions}>
            <span>Professional</span>
            <span>Conversational</span>
          </div>
          <p>Dear Engineering Team,</p>
          <span className={styles.voiceSentence}>
            My work with React connects with your focus on accessible
            interfaces.
          </span>
          <div className={styles.voiceLines}>
            <i />
            <i />
            <i />
          </div>
          <small>YOUR INSTRUCTIONS. YOUR FINAL WORD.</small>
        </div>
      )}
      <span className={styles.sampleLabel}>Illustration</span>
    </div>
  );
}

export function FeatureSection({ mode }) {
  const content = LANDING_CONTENT[mode];
  return (
    <section id="features" className={styles.featuresSection}>
      <SectionHeading
        label={content.featureLabel}
        title={content.featureTitle}
        accent={content.featureAccent}
        text={content.featureIntro}
      />
      <div className={styles.featureGrid}>
        {content.features.map((feature, index) => (
          <article className={styles.featureCard} key={feature.visual}>
            <FeatureVisual type={feature.visual} />
            <div className={styles.featureBody}>
              <span className={styles.featureNumber}>0{index + 1}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <ul>
                {feature.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// # Measured card ports anchor the circuit traces. Resume routes feed a requirements
// # matrix; cover-letter routes assemble a three-part narrative. No random
// # particles, generated scores, or simulated live processing are used.
const ENGINE_EDGES = [
  ...[0, 1, 2].map((index) => ({
    from: "engine-" + index,
    to: "engine-core",
    toPort: 0.25 + index * 0.25,
  })),
  ...[0, 1, 2].map((index) => ({
    from: "engine-core",
    to: "engine-output",
    fromPort: 0.25 + index * 0.25,
    toPort: 0.25 + index * 0.25,
  })),
];
const ENGINE_STACKED_EDGES = [
  { from: "engine-inputs", to: "engine-core" },
  { from: "engine-core", to: "engine-output" },
];

function ProductEngineDiagram({ isResume }) {
  const containerRef = useRef(null);
  const sources = isResume
    ? [
        ["ROLE REQUIREMENT", "React & TypeScript", "Frontend development"],
        [
          "YOUR EXPERIENCE",
          "Interface development",
          "Projects, tools, contributions",
        ],
        ["YOUR DECISION", "Review the suggestions", "Keep the claims accurate"],
      ]
    : [
        [
          "OPENING",
          "The engineering role",
          "What interests you about the work",
        ],
        [
          "EVIDENCE",
          "A project that relates",
          "Why your background is relevant",
        ],
        [
          "VOICE",
          "Your writing preferences",
          "How you want to introduce yourself",
        ],
      ];
  return (
    <figure
      className={styles.engineFigure}
      data-engine={isResume ? "resume" : "cover-letter"}
    >
      <div className={styles.engineToolbar}>
        <span>
          <i />
          {isResume
            ? "RESUME / REQUIREMENTS MAP"
            : "COVER LETTER / NARRATIVE MAP"}
        </span>
        <span>Conceptual illustration</span>
      </div>
      <div className={styles.engineCanvas} ref={containerRef}>
        <FlowConnections
          containerRef={containerRef}
          edges={ENGINE_EDGES}
          stackedEdges={ENGINE_STACKED_EDGES}
          dark
        />
        <div className={styles.engineSources} data-flow-node="engine-inputs">
          {sources.map(([label, title, text], index) => (
            <div
              className={styles.sourceNode}
              data-flow-node={"engine-" + index}
              key={label}
              style={{ "--index": index }}
            >
              <small>{label}</small>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          ))}
        </div>
        <div className={styles.engineProcessor} data-flow-node="engine-core">
          <span className={styles.processorTrack} />
          <LuCode aria-hidden="true" />
          <strong>{isResume ? "Compare" : "Compose"}</strong>
          <small>
            {isResume
              ? "Skills · context · relevance"
              : "Role · evidence · voice"}
          </small>
          <div className={styles.processorBars} aria-hidden="true">
            {Array.from({ length: 7 }, (_, index) => (
              <i key={index} style={{ "--index": index }} />
            ))}
          </div>
        </div>
        {isResume ? (
          <div className={styles.mappedResume} data-flow-node="engine-output">
            <div>
              <LuFileText />
              <span>YOUR TAILORED RESUME</span>
            </div>
            <h3>Software engineer</h3>
            {[
              "Technical skills",
              "Engineering experience",
              "Relevant projects",
            ].map((label, index) => (
              <div
                className={styles.resumeField}
                key={label}
                style={{ "--index": index }}
              >
                <span>0{index + 1}</span>
                <div>
                  <b>{label}</b>
                  <i />
                  <i />
                </div>
                <LuCheck />
              </div>
            ))}
            <small>Clear structure. Relevant experience.</small>
            <i className={styles.documentScanner} aria-hidden="true" />
          </div>
        ) : (
          <div className={styles.composedLetter} data-flow-node="engine-output">
            <div>
              <LuMail />
              <span>YOUR COVER LETTER</span>
            </div>
            <p>Dear Engineering Team,</p>
            {[
              "Why this role",
              "What your work brings",
              "A personal closing",
            ].map((label, index) => (
              <div
                className={styles.letterParagraph}
                key={label}
                style={{ "--index": index }}
              >
                <span>
                  0{index + 1} / {label}
                </span>
                <i />
                <i />
                <i />
              </div>
            ))}
            <small>Different paragraphs. One introduction.</small>
          </div>
        )}
      </div>
      <figcaption>
        Role context and your own experience shape the draft. You review the
        final wording.
      </figcaption>
    </figure>
  );
}

export function ProductEngine({ mode }) {
  const content = LANDING_CONTENT[mode];
  return (
    <section className={styles.engineSection} aria-labelledby="engine-heading">
      <SectionHeading
        id="engine-heading"
        label={content.engineLabel}
        title={content.engineTitle}
        accent={content.engineAccent}
        text={content.engineIntro}
      />
      <ProductEngineDiagram isResume={mode === "resume"} />
      <div className={styles.engineDetails}>
        {content.engineDetails.map(([label, title, text]) => (
          <article key={label}>
            <span>{label}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function WorkflowSection({ mode }) {
  const content = LANDING_CONTENT[mode];
  const [activeStep, setActiveStep] = useState(0);
  const id = useId();
  const tabs = useRef([]);
  const step = content.steps[activeStep];

  // # Roving focus follows the ARIA tabs pattern. Hover changes the preview, but
  // # touch, click, and keyboard users can select the same complete content.
  function onKeyDown(event, index) {
    const changes = {
      ArrowDown: (index + 1) % 3,
      ArrowRight: (index + 1) % 3,
      ArrowUp: (index + 2) % 3,
      ArrowLeft: (index + 2) % 3,
      Home: 0,
      End: 2,
    };
    if (!(event.key in changes)) return;
    event.preventDefault();
    const next = changes[event.key];
    setActiveStep(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="how-it-works" className={styles.workflowSection}>
      <SectionHeading
        label={
          mode === "resume"
            ? "HOW TO BUILD A SOFTWARE ENGINEER RESUME"
            : "HOW TO WRITE A DEVELOPER COVER LETTER"
        }
        title={content.workflowTitle}
        accent={content.workflowAccent}
        text={content.workflowIntro}
      />
      <div className={styles.workflowGrid}>
        <div
          className={styles.workflowSteps}
          role="tablist"
          aria-label="Explore the application workflow"
          aria-orientation="vertical"
        >
          {content.steps.map((item, index) => (
            <button
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={index === activeStep}
              aria-controls={`${id}-panel`}
              tabIndex={index === activeStep ? 0 : -1}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              key={item.title}
              onClick={() => setActiveStep(index)}
              onMouseEnter={() => setActiveStep(index)}
              onFocus={() => setActiveStep(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span className={styles.stepIndex}>0{index + 1}</span>
              <span>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </span>
              <LuArrowRight aria-hidden="true" />
            </button>
          ))}
        </div>
        <div
          className={styles.workflowPanel}
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${activeStep}`}
          tabIndex={0}
        >
          <div className={styles.panelToolbar}>
            <span>WORKFLOW WALKTHROUGH</span>
            <b>0{activeStep + 1} / 03</b>
          </div>
          <div className={styles.walkthrough} key={`${mode}-${activeStep}`}>
            <span className={styles.walkthroughInput}>{step.input}</span>
            <div className={styles.walkthroughRail} aria-hidden="true">
              <i />
            </div>
            <div className={styles.walkthroughRows}>
              {step.rows.map((row, index) => (
                <div style={{ "--index": index }} key={row}>
                  <LuCheck />
                  <span>{row}</span>
                  <i />
                </div>
              ))}
            </div>
            <div className={styles.walkthroughOutput}>
              <LuArrowRight />
              {step.output}
            </div>
          </div>
          <p>{step.detail}</p>
          <ActionLink>{content.cta}</ActionLink>
        </div>
      </div>
    </section>
  );
}

export function ReviewDesk({ mode }) {
  const content = LANDING_CONTENT[mode];
  const [exampleIndex, setExampleIndex] = useState(0);
  const [checked, setChecked] = useState([]);
  const example = REVIEW_EXAMPLES[exampleIndex];
  const isResume = mode === "resume";

  // # The checklist is intentionally local component state, not saved account
  // # information or a claim that CovGen has audited the visitor's application.
  function toggle(index) {
    setChecked((current) =>
      current.includes(index)
        ? current.filter((value) => value !== index)
        : [...current, index],
    );
  }

  return (
    <section className={styles.reviewSection}>
      <SectionHeading
        label={
          isResume
            ? "THE DEVELOPER RESUME REVIEW DESK"
            : "THE DEVELOPER COVER LETTER REVIEW DESK"
        }
        title={content.reviewTitle}
        accent={content.reviewAccent}
        text={content.reviewIntro}
      />
      <div className={styles.reviewDesk}>
        <div className={styles.exampleSide}>
          <div className={styles.deskToolbar}>
            <span>01 / EXPLORE A WRITING EXAMPLE</span>
            <span>Illustrative samples</span>
          </div>
          <div
            className={styles.exampleOptions}
            role="group"
            aria-label="Choose an engineering background"
          >
            {REVIEW_EXAMPLES.map((item, index) => (
              <button
                type="button"
                key={item.label}
                onClick={() => setExampleIndex(index)}
                aria-pressed={index === exampleIndex}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className={styles.evidenceNote}>
            <LuCode aria-hidden="true" />
            <p>
              <strong>Source experience</strong>
              {example.evidence}
            </p>
          </div>
          <div
            className={styles.exampleWording}
            key={`${mode}-${exampleIndex}`}
          >
            <div>
              <span>VAGUE WORDING</span>
              <p>{isResume ? example.beforeResume : example.beforeLetter}</p>
            </div>
            <div className={styles.improvedWording}>
              <span>CLEARER CONNECTION TO THE WORK</span>
              <p>{isResume ? example.afterResume : example.afterLetter}</p>
            </div>
          </div>
          <p className={styles.exampleDisclaimer}>
            Use this approach with your own facts. These are hypothetical
            writing examples, not live results from CovGen.
          </p>
        </div>
        <div className={styles.checklistSide}>
          <div className={styles.deskToolbar}>
            <span>02 / REVIEW YOUR OWN DRAFT</span>
            <span>{checked.length} / 4 reviewed</span>
          </div>
          <h3>
            {isResume
              ? "Before you export your resume"
              : "Before you use your cover letter"}
          </h3>
          <p>
            {isResume
              ? "Read each point against your actual document. The strongest version is the one you can explain confidently in an engineering interview."
              : "Use the draft as a starting point. Your final introduction should be accurate, relevant to the role, and comfortable to say out loud."}
          </p>
          <div className={styles.checklist}>
            {content.reviewChecks.map((label, index) => (
              <label key={label}>
                <input
                  type="checkbox"
                  checked={checked.includes(index)}
                  onChange={() => toggle(index)}
                />
                <span className={styles.checkboxIcon} aria-hidden="true">
                  <LuCheck />
                </span>
                <span>{label}</span>
              </label>
            ))}
          </div>
          <div className={styles.checklistProgress} aria-hidden="true">
            <span style={{ width: `${checked.length * 25}%` }} />
          </div>
          <p className={styles.checklistNote}>
            {checked.length === 4
              ? "Your checklist is complete. Give the whole document one final read before applying."
              : "A practical review guide. You decide when your application is ready."}
          </p>
          <Link
            href={
              isResume
                ? "/?mode=cover-letter#features"
                : "/?mode=resume#features"
            }
            className={styles.companionLink}
          >
            {isResume
              ? "Need a cover letter to go with it?"
              : "Need a resume to support your introduction?"}
            <LuArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ProductFaq({ mode }) {
  const content = LANDING_CONTENT[mode];
  return (
    <section className={styles.faqSection}>
      <div>
        <span className={base.kicker}>A FEW PRACTICAL ANSWERS</span>
        <h2>{content.faqTitle}</h2>
        <p>
          Understand the workflow, choose the right context, and keep your
          application grounded in your own engineering experience.
        </p>
      </div>
      <div>
        {content.faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function FinalSection({ mode }) {
  const content = LANDING_CONTENT[mode];
  const isResume = mode === "resume";
  return (
    <section className={styles.finalSection}>
      <div className={styles.finalDocument} aria-hidden="true">
        {isResume ? <LuFileText /> : <LuMail />}
        <span>{isResume ? "DEVELOPER RESUME" : "DEVELOPER COVER LETTER"}</span>
        {content.finalItems.map((item, index) => (
          <div key={item} style={{ "--index": index }}>
            <LuCheck />
            <span>{item}</span>
          </div>
        ))}
        <i className={styles.finalSignature} />
      </div>
      <div>
        <span className={base.kicker}>{content.finalLabel}</span>
        <h2>
          {content.finalTitle}
          <br />
          <span>{content.finalAccent}</span>
        </h2>
        <p>{content.finalText}</p>
        <div className={styles.finalActions}>
          <ActionLink>{content.cta}</ActionLink>
          <ActionLink href="/pricing" secondary>
            View plans & credits
          </ActionLink>
        </div>
        <Link href="/about" className={styles.aboutLink}>
          Built by a developer, for developers
          <LuArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
