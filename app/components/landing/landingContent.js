// # Keep product copy separate from illustrations. Each tab describes its actual
// # inputs, controls, and output rather than reusing a generic marketing heading.
export const LANDING_CONTENT = {
  resume: {
    featureLabel: "DEVELOPER RESUME BUILDER",
    featureTitle: "Make your engineering experience",
    featureAccent: "easy to find. Easy to understand.",
    featureIntro:
      "A software engineer resume needs more than a list of programming languages. Give hiring teams a clear view of your technical skills, the systems you worked on, and the decisions behind your projects. CovGen helps you tailor that information to the job description.",
    features: [
      {
        visual: "scan",
        title: "Understand what the role asks for.",
        text: "Compare your existing resume with a software engineering job description. Review relevant technical keywords and missing context before deciding what to improve. Keep the skills you actually have at the center of your developer resume.",
        tags: [
          "Resume analysis",
          "Technical requirements",
          "Job description matching",
        ],
      },
      {
        visual: "rewrite",
        title: "Give your projects a clearer structure.",
        text: "Turn vague experience bullets into readable descriptions of your engineering work. Bring your tools, contributions, and project context together so a reviewer can understand what you built and where you were involved.",
        tags: [
          "Engineering experience",
          "Project descriptions",
          "Resume suggestions",
        ],
      },
      {
        visual: "layout",
        title: "Take a tailored resume to the application.",
        text: "Review the suggested content, choose a resume template, and export your PDF. Whether you are applying for a frontend, backend, or full stack position, keep your technical experience specific to the role and accurate to your background.",
        tags: ["Resume templates", "Content review", "PDF export"],
      },
    ],
    engineLabel: "INSIDE THE RESUME WORKSPACE",
    engineTitle: "Read the requirements.",
    engineAccent: "Bring the right experience forward.",
    engineIntro:
      "A job description and a resume use different language for the same work. CovGen compares the role with your technical background, surfaces relevant skills, and helps reshape your resume around the experience you can support.",
    engineDetails: [
      [
        "01 / REQUIREMENTS",
        "Technical skills in context",
        "Look beyond isolated keywords. Read the languages, frameworks, and engineering responsibilities in the role, then compare them with your actual experience.",
      ],
      [
        "02 / RESUME CONTENT",
        "Your work stays the source",
        "Use analysis and suggestions to explain projects and contributions more clearly. Check every proposed change before it becomes part of your resume.",
      ],
      [
        "03 / YOUR REVIEW",
        "A document you can stand behind",
        "Choose the final wording and layout. A tailored resume should make your background easier to assess, without adding qualifications you do not have.",
      ],
    ],
    workflowTitle: "From existing resume",
    workflowAccent: "to a role-specific PDF.",
    workflowIntro:
      "Build a developer resume around a real opportunity. Start with your current document, add the engineering job description, and work through the suggested changes before choosing a template. Your review connects the analysis to a resume you are comfortable submitting.",
    steps: [
      {
        title: "Upload your developer resume",
        description:
          "Bring your current resume with your technical skills, work experience, education, and projects. This gives CovGen the background to work with instead of asking it to invent an engineering career.",
        detail:
          "Before uploading, check that your project names, dates, links, and technologies are current. Specific source material makes the suggestions more useful.",
        input: "Existing resume",
        output: "Your engineering background",
        rows: [
          "Technical skills",
          "Experience & projects",
          "Education & links",
        ],
      },
      {
        title: "Compare it with the job description",
        description:
          "Add the requirements for the software engineer position you want. Review the analysis to see where your resume already communicates relevant experience and where the wording needs more context.",
        detail:
          "A frontend role may emphasize React and accessibility; a backend role may focus on APIs and data systems. Tailor the presentation to the opportunity, while keeping every skill truthful.",
        input: "Job description",
        output: "Role-specific suggestions",
        rows: [
          "Role requirements",
          "Relevant experience",
          "Suggested improvements",
        ],
      },
      {
        title: "Review the content and export your PDF",
        description:
          "Read the tailored resume, choose a template, and refine the final details. Download a PDF for your application after checking the technical wording and the way your experience is presented.",
        detail:
          "Read the document as a hiring engineer would. Make sure each bullet explains your contribution, each link works, and every technology listed is something you can discuss.",
        input: "Reviewed content",
        output: "Developer resume PDF",
        rows: ["Check the facts", "Choose a template", "Export your resume"],
      },
    ],
    reviewTitle: "A stronger resume starts",
    reviewAccent: "with stronger evidence.",
    reviewIntro:
      "Explore how the same technical background can become clearer resume content. These examples show a writing approach, not generated results or promised outcomes. Use the review checklist to question your own draft before you apply.",
    reviewChecks: [
      "My bullets describe my contribution, not just the team's work.",
      "Every skill and technical claim is supported by my experience.",
      "My projects explain what I built and which tools I used.",
      "My dates, contact details, and project links are correct.",
    ],
    faqTitle: "Questions about developer resumes",
    faqs: [
      [
        "What makes a software engineer resume different?",
        "Technical hiring teams need to understand your programming skills and the work behind them. A useful developer resume connects languages and frameworks to projects, engineering responsibilities, and concrete contributions. CovGen focuses its resume analysis and tailoring on that software engineering context.",
      ],
      [
        "Can I tailor my resume for different engineering roles?",
        "Yes. Provide the job description for the role you are applying to and review the relevant suggestions. The experience you emphasize for a frontend position can differ from the experience you emphasize for a backend, DevOps, mobile, or full stack role. Only include skills and work you can support.",
      ],
      [
        "Does an ATS-friendly resume guarantee an interview?",
        "No. Resume structure and relevant wording can help communicate your background, but they cannot guarantee an ATS result, an interview, or a hiring decision. Review the content for accuracy and make sure it represents your own experience before downloading your PDF.",
      ],
      [
        "Can I choose a template and download the result?",
        "The resume workflow includes template selection and PDF export. Review the tailored content and the final document before submitting it to an employer. Your resume and cover letter serve different purposes, so you can use both tools when the application calls for them.",
      ],
    ],
    finalLabel: "YOUR EXPERIENCE. YOUR NEXT SOFTWARE ENGINEERING ROLE.",
    finalTitle: "Create a developer resume",
    finalAccent: "that explains what you can do.",
    finalText:
      "Bring your existing resume and a job description. Review the technical suggestions, choose your template, and prepare a resume that reflects your engineering experience.",
    cta: "Build my developer resume",
    finalItems: [
      "Start with your existing resume",
      "Tailor to a real engineering role",
      "Review and download your PDF",
    ],
  },
  "cover-letter": {
    featureLabel: "COVER LETTER GENERATOR FOR SOFTWARE ENGINEERS",
    featureTitle: "Your resume lists the experience.",
    featureAccent: "Your cover letter explains the fit.",
    featureIntro:
      "A developer cover letter should connect your technical background to the team you want to join. Start with the job requirements, bring in the projects that matter, and choose a tone that sounds natural to you. CovGen gives you a draft to review and make your own.",
    features: [
      {
        visual: "brief",
        title: "Start with the engineering job, not a template.",
        text: "Paste the job description or a LinkedIn job URL. Use the actual technical requirements to give your letter direction, whether the team needs frontend interfaces, backend services, or full stack development experience.",
        tags: ["LinkedIn job links", "Job descriptions", "Role context"],
      },
      {
        visual: "evidence",
        title: "Connect a requirement to something you built.",
        text: "Bring your resume and project links into the conversation. Give the reader a reason to care about your technical background by connecting relevant experience to the responsibilities in the software engineering role.",
        tags: ["Resume context", "GitHub & portfolio", "Relevant projects"],
      },
      {
        visual: "voice",
        title: "Keep the introduction in your own voice.",
        text: "Choose a writing style, set your preferences, and add custom instructions. Review the generated cover letter for tone and accuracy, then copy or download the version you want to include with your application.",
        tags: ["Writing styles", "Custom instructions", "Copy & download"],
      },
    ],
    engineLabel: "INSIDE THE COVER LETTER WORKSPACE",
    engineTitle: "Give every paragraph",
    engineAccent: "a reason to be there.",
    engineIntro:
      "A useful cover letter is more than your resume in sentences. CovGen brings the engineering role, your relevant work, and your writing preferences into one draft, so you can explain why your background belongs in the conversation.",
    engineDetails: [
      [
        "01 / THE OPPORTUNITY",
        "Open with the actual role",
        "Use the job requirements to frame the introduction. Explain your interest in the engineering position rather than opening with a statement that could go to any company.",
      ],
      [
        "02 / THE EVIDENCE",
        "Connect experience to the team's needs",
        "Bring forward a project or responsibility that relates to the work. Give technical detail enough context to show why it is relevant to this application.",
      ],
      [
        "03 / YOUR VOICE",
        "Close like a person, not a template",
        "Use your instructions and preferred tone to shape the draft. Edit anything that sounds unlike you, and check names, claims, and role details before applying.",
      ],
    ],
    workflowTitle: "From a job description",
    workflowAccent: "to your own introduction.",
    workflowIntro:
      "Write a software engineer cover letter with a clear purpose. Add your developer background, provide the role, and choose how you want to sound. Spend your final review on the connection between your experience and the engineering team.",
    steps: [
      {
        title: "Add the experience behind your application",
        description:
          "Set up your developer profile with a resume link, technical background, and writing instructions. Include the projects or contributions you want your cover letter to explain.",
        detail:
          "Your resume provides the facts. Your instructions explain what to emphasize: a backend project, frontend accessibility work, or experience with the tools in the role.",
        input: "Developer profile",
        output: "Experience to draw from",
        rows: [
          "Resume & project context",
          "Engineering background",
          "Your instructions",
        ],
      },
      {
        title: "Paste the role and choose your writing style",
        description:
          "Provide a LinkedIn job link or paste the job description. Choose the available tone and length settings, then add instructions for this particular letter so the draft is connected to the opportunity.",
        detail:
          "Read the requirements before generating. Identify which part of your background is relevant and what you want the employer to understand about your interest in the role.",
        input: "Role + writing preferences",
        output: "A focused letter brief",
        rows: ["Job requirements", "Tone & length", "Application context"],
      },
      {
        title: "Review, personalize, and use your letter",
        description:
          "Read the draft as an introduction to a real engineering team. Correct the details, adjust the wording to sound like you, and copy or download your cover letter for the application.",
        detail:
          "Check the company and position names. Remove unsupported claims and repeated resume bullets. The final letter should explain your fit without overstating your experience.",
        input: "Cover letter draft",
        output: "Your personal introduction",
        rows: ["Check names & claims", "Refine your voice", "Copy or download"],
      },
    ],
    reviewTitle: "Give the reader a connection,",
    reviewAccent: "not another list of technologies.",
    reviewIntro:
      "See how a technical fact can support a more useful introduction. Choose an engineering background below to compare sample wording, then work through the cover letter checklist. The examples are illustrative and should never replace your own experience.",
    reviewChecks: [
      "The letter names the correct company and engineering role.",
      "I connect a job requirement to a real project or contribution.",
      "The wording sounds like something I would say in an interview.",
      "I have removed unsupported claims and repeated resume details.",
    ],
    faqTitle: "Questions about developer cover letters",
    faqs: [
      [
        "What should a software engineer cover letter include?",
        "Introduce the role you are applying for, connect relevant engineering experience to its requirements, and explain your interest in the opportunity. A focused project example is often more informative than repeating every tool on your resume. Review the letter to keep its details accurate and its voice personal.",
      ],
      [
        "Can I use a LinkedIn job description?",
        "You can paste a LinkedIn job URL or provide the job description text. If the job link is unavailable or cannot be read, paste the relevant requirements directly. The job context helps shape a cover letter for that particular software engineering role.",
      ],
      [
        "Can I change the tone and add instructions?",
        "Yes. The cover letter workflow includes writing preferences and custom instructions. Use them to describe the tone, length, and technical experience you want to emphasize. You should still read the draft and edit any wording that does not feel like your own introduction.",
      ],
      [
        "Should my cover letter repeat my developer resume?",
        "Use the resume to organize your technical experience and the cover letter to explain its relevance to the opportunity. They should agree on the facts, while doing different jobs. You can copy or download your reviewed letter and use the resume builder separately when you need a tailored resume.",
      ],
    ],
    finalLabel: "A BETTER INTRODUCTION TO YOUR NEXT ENGINEERING TEAM",
    finalTitle: "Write a cover letter",
    finalAccent: "with your experience at its center.",
    finalText:
      "Bring the job description, your engineering background, and your own perspective. Create a draft, make the wording yours, and introduce yourself with a clear connection to the role.",
    cta: "Write my developer cover letter",
    finalItems: [
      "Start with the engineering role",
      "Connect your relevant experience",
      "Personalize, copy, or download",
    ],
  },
};

// # Hypothetical examples intentionally include their source evidence. Never add
// # fabricated metrics, employers, or achievements to the suggested wording.
export const REVIEW_EXAMPLES = [
  {
    label: "Frontend",
    evidence:
      "React interfaces, REST APIs, accessible navigation, and loading states.",
    beforeResume: "Worked on frontend development.",
    afterResume:
      "Built React interfaces connected to REST APIs, including accessible navigation and clear loading states.",
    beforeLetter: "I am passionate about technology and would be a great fit.",
    afterLetter:
      "Your role's focus on accessible interfaces connects with my work building React screens, integrating REST APIs, and handling navigation and loading states.",
  },
  {
    label: "Backend",
    evidence:
      "Node.js REST endpoints, PostgreSQL queries, and request validation.",
    beforeResume: "Responsible for backend tasks.",
    afterResume:
      "Developed Node.js REST endpoints with request validation and PostgreSQL queries for application data.",
    beforeLetter: "I have the skills required for this backend position.",
    afterLetter:
      "The API development in your role is closely related to my experience building Node.js endpoints, validating requests, and working with PostgreSQL data.",
  },
  {
    label: "Early career",
    evidence:
      "A personal Python project that reads CSV files and validates input data.",
    beforeResume: "Made a Python project.",
    afterResume:
      "Built a Python project to read CSV files and validate input data, with a focus on the data-processing workflow.",
    beforeLetter:
      "Although I do not have much experience, I am a fast learner.",
    afterLetter:
      "My Python project gave me hands-on experience reading CSV files and validating data. I would like to develop that foundation further in an engineering team.",
  },
];
