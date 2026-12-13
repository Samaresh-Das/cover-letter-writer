// # Shared field definitions keep onboarding and account editing in sync.
export const ROLES = [
  "Frontend Engineer",
  "Backend Engineer",
  "Full Stack Engineer",
  "DevOps / Cloud Engineer",
  "AI / ML Engineer",
  "Mobile App Developer",
];
export const YOE_OPTIONS = [
  "0 - 1 years",
  "1 - 3 years",
  "3 - 5 years",
  "5 - 8 years",
  "8+ years",
];
export const COMMON_OPTIONAL_LINKS = [
  "GitHub",
  "Portfolio Website",
  "Personal Blog",
];
export const ROLE_OPTIONAL_LINKS = {
  "Frontend Engineer": ["Dribbble", "Behance", "Live Projects URL"],
  "Backend Engineer": ["API Documentation URL", "Open Source Contributions"],
  "Full Stack Engineer": ["Deployed Projects"],
  "DevOps / Cloud Engineer": ["Docker Hub", "Cloud Certifications"],
  "AI / ML Engineer": ["Kaggle", "HuggingFace", "Research Papers"],
  "Mobile App Developer": ["Play Store Apps", "App Store Apps"],
};

export function profileFields(user) {
  return {
    linkedInUrl: user.linkedInUrl || "",
    yearsOfExperience: YOE_OPTIONS.includes(user.yearsOfExperience)
      ? user.yearsOfExperience
      : YOE_OPTIONS[0],
    jobRole: ROLES.includes(user.jobRole) ? user.jobRole : ROLES[0],
    optionalLinks:
      user.optionalLinks && typeof user.optionalLinks === "object"
        ? { ...user.optionalLinks }
        : {},
    resumeLink: user.resumeLink || "",
    customInstructions: user.customInstructions || "",
  };
}

function isUrl(value) {
  try {
    const url = new URL(value);
    return (
      ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

// # Client checks provide immediate feedback. The API independently validates
// # every changed field before persistence; browser validation is never trusted.
export function profileFieldError(field, value) {
  if (field === "jobRole")
    return ROLES.includes(value) ? "" : "Choose a technical role.";
  if (field === "yearsOfExperience")
    return YOE_OPTIONS.includes(value) ? "" : "Choose an experience level.";
  const text = typeof value === "string" ? value.trim() : "";
  if (field === "customInstructions")
    return text && text.length <= 10000
      ? ""
      : "Add your default instructions (up to 10,000 characters).";
  if (field.startsWith("optionalLinks.") && !text) return "";
  if (!text || text.length > 2048 || !isUrl(text))
    return "Enter a complete http:// or https:// URL.";
  if (
    field === "linkedInUrl" &&
    !/(^|\.)linkedin\.com$/.test(new URL(text).hostname)
  )
    return "Enter a LinkedIn profile URL.";
  return "";
}
