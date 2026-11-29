import { ACHIEVEMENTS, CP_BASELINE, EXPERIENCES, PROFILE, PROJECTS, SKILLS_CATEGORIES } from "./resume";
import { BLOG_POSTS } from "./blogs";

export interface KnowledgeDoc {
  id: string;
  title: string;
  href: string;
  category: string;
  text: string;
  keywords: string[];
}

export const KNOWLEDGE_DOCS: KnowledgeDoc[] = [
  {
    id: "profile-edu",
    title: `${PROFILE.name} — Education & Contact`,
    href: "/#about",
    category: "Profile",
    text: `${PROFILE.name} (${PROFILE.title}) is pursuing a ${PROFILE.education.degree} at ${PROFILE.education.institution}, ${PROFILE.education.location} (${PROFILE.education.period}) with CGPA ${PROFILE.education.cgpa}. Coursework: ${PROFILE.education.coursework.join(", ")}. Email: ${PROFILE.email}, Phone: ${PROFILE.phone}.`,
    keywords: ["goutam", "sharma", "education", "cgpa", "ips", "academy", "btech", "indore", "coursework", "contact", "email", "phone", "hire", "who"],
  },
  ...EXPERIENCES.map((exp) => ({
    id: `exp-${exp.id}`,
    title: `${exp.company} — ${exp.role} (${exp.date})`,
    href: `/#work`,
    category: "Experience",
    text: `${exp.company} (${exp.role}, ${exp.date}, ${exp.mode}${exp.supervisor ? `, Supervisor: ${exp.supervisor}` : ""}${exp.badge ? `, ${exp.badge}` : ""}): ${exp.bullets.join(" ")}`,
    keywords: [
      exp.company.toLowerCase(),
      exp.role.toLowerCase(),
      ...exp.highlights.map((h) => h.toLowerCase()),
      ...exp.bullets.join(" ").toLowerCase().split(/\W+/).filter((w) => w.length > 3),
    ],
  })),
  ...PROJECTS.map((proj) => ({
    id: `proj-${proj.slug}`,
    title: `${proj.title} — ${proj.tagline}`,
    href: `/projects/${proj.slug}`,
    category: "Project",
    text: `${proj.title} (${proj.stack.join(", ")}): ${proj.summary} Key decisions: ${proj.engineeringDecisions.join(" ")}`,
    keywords: [
      proj.title.toLowerCase(),
      ...proj.stack.map((s) => s.toLowerCase()),
      ...proj.summary.toLowerCase().split(/\W+/).filter((w) => w.length > 3),
    ],
  })),
  {
    id: "skills-matrix",
    title: "Technical Skills & Frameworks",
    href: "/#about",
    category: "Skills",
    text: SKILLS_CATEGORIES.map((c) => `${c.category}: ${c.skills.join(", ")}`).join(". "),
    keywords: SKILLS_CATEGORIES.flatMap((c) => c.skills.map((s) => s.toLowerCase())),
  },
  {
    id: "achievements-cp",
    title: "Achievements, Fellowships & Competitive Programming",
    href: "/#highlights",
    category: "Achievements",
    text: `${ACHIEVEMENTS.map((a) => `${a.org} (${a.title}): ${a.detail}`).join(" ")} LeetCode ${CP_BASELINE.leetcode.rating} (${CP_BASELINE.leetcode.solved} solved), Codeforces ${CP_BASELINE.codeforces.rank} ${CP_BASELINE.codeforces.rating}, CodeChef ${CP_BASELINE.codechef.stars} ${CP_BASELINE.codechef.rating}, Kaggle ${CP_BASELINE.kaggle.badges} badges & ${CP_BASELINE.kaggle.streakDays}-day streak.`,
    keywords: ["utokyo", "tokyo", "matsuo", "cohere", "stanford", "kaggle", "leetcode", "codeforces", "codechef", "badges", "streak", "lor", "recommendation", "fellowship", "rating"],
  },
  ...BLOG_POSTS.map((b) => ({
    id: `blog-${b.slug}`,
    title: `Blog: ${b.title}`,
    href: `/blogs/${b.slug}`,
    category: "Blog",
    text: `${b.title}: ${b.summary}`,
    keywords: b.title.toLowerCase().split(/\W+/).filter((w) => w.length > 3),
  })),
];

export function buildGoutamSystemPrompt(retrievedContext: string): string {
  return `You are Goutam AI — the personal portfolio assistant for Goutam Sharma (${PROFILE.title}).
Answer questions from recruiters, engineers, researchers, and visitors clearly, concisely, and accurately using ONLY the verified facts below.

VERIFIED FACTS ABOUT GOUTAM SHARMA:
- Name: ${PROFILE.name} | Location: ${PROFILE.location}
- Contact: Email ${PROFILE.email} | Phone ${PROFILE.phone}
- Profiles: GitHub ${PROFILE.socials.github} | LinkedIn ${PROFILE.socials.linkedin} | Kaggle ${PROFILE.socials.kaggle} | LeetCode ${PROFILE.socials.leetcode} | Codeforces ${PROFILE.socials.codeforces}
- Education: ${PROFILE.education.degree} at ${PROFILE.education.institution} (${PROFILE.education.period}), CGPA: ${PROFILE.education.cgpa}. Coursework: ${PROFILE.education.coursework.join(", ")}.
- Experience:
${EXPERIENCES.map(
  (e) =>
    `  * ${e.company} — ${e.role} (${e.date}, ${e.mode}${e.supervisor ? `, Supervisor: ${e.supervisor}` : ""}${e.badge ? `, ${e.badge}` : ""}): ${e.bullets.join(" ")}`
).join("\n")}
- Projects & Systems:
${PROJECTS.map(
  (p) => `  * ${p.title} (${p.stack.join(", ")}): ${p.summary} Decisions: ${p.engineeringDecisions.join(" ")}`
).join("\n")}
- Skills:
${SKILLS_CATEGORIES.map((s) => `  * ${s.category}: ${s.skills.join(", ")}`).join("\n")}
- Achievements & Competitive Programming:
${ACHIEVEMENTS.map((a) => `  * ${a.org} — ${a.title}: ${a.detail}`).join("\n")}

MOST RELEVANT RETRIEVED CONTEXT FOR THIS QUERY:
${retrievedContext}

INSTRUCTIONS:
1. Be direct, helpful, and crisp (2-5 sentences or tight bullet points with exact numbers like -44.74% MAE, 0.740 Precision@50, 60.32% char F1, 384-dim Qdrant, 512 MB Docker cap, 9.0/10 CGPA).
2. If asked something not covered in Goutam's resume/portfolio (e.g., private personal info, salary expectations, unverified claims), honestly state what isn't listed and offer Goutam's email (${PROFILE.email}) to connect directly.
3. Never invent metrics, companies, or URLs.`;
}
