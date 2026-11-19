import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { skills } from "../../user-data/data.js";

// Display-only grouping layered on top of the flat `skills` list in user-data/data.js
// (kept flat there so the JSON generator tool's multi-select keeps working).
const CATEGORIES = [
  {
    category: "Frontend",
    icon: "fa-solid fa-code",
    match: ["React", "Next.js", "Angular", "Signals", "TypeScript", "JavaScript", "RxJS", "NgRx", "Tailwind CSS"],
  },
  {
    category: "Architecture & UX",
    icon: "fa-solid fa-layer-group",
    match: ["Micro-frontends", "Design Systems", "Accessibility"],
  },
  {
    category: "Backend & Data",
    icon: "fa-solid fa-server",
    match: ["Node.js", "Express", "GraphQL", "WebSockets", "SSE", "PostgreSQL", "Python"],
  },
  { category: "AI", icon: "fa-solid fa-robot", match: ["Claude API", "OpenAI", "RAG", "LangChain"] },
  {
    category: "Quality & DevOps",
    icon: "fa-solid fa-vial",
    match: ["Vitest", "Jest", "Playwright", "Docker", "AWS", "GitHub Actions"],
  },
];

function groupSkills() {
  const remaining = new Set(skills);
  const groups = CATEGORIES.map(({ category, icon, match }) => {
    const items = match.filter((name) => remaining.has(name));
    items.forEach((name) => remaining.delete(name));
    return { category, icon, items };
  }).filter((group) => group.items.length);

  if (remaining.size) {
    groups.push({ category: "Other", icon: "fa-solid fa-star", items: [...remaining] });
  }
  return groups;
}

const skillGroup = (group, index) => html`
  <div class="skill-group card glass-interactive" data-reveal style="--reveal-index: ${index}">
    <span class="icon-tile"><i class="${group.icon}" aria-hidden="true"></i></span>
    <h3>${group.category}</h3>
    <ul class="skill-chip-list">
      ${group.items.map((item) => html`<li class="chip skill-chip">${item}</li>`)}
    </ul>
  </div>
`;

const skillsTemplate = () => html`
  <div class="container">
    <div class="section-heading">
      <p class="section-eyebrow" data-reveal>Toolbox</p>
      <h2 class="section-title" id="skills-title" data-reveal>
        The stack I reach for, every day.
      </h2>
      <p class="section-subtitle" data-reveal>
        Tools for turning ambiguous requirements into fast, resilient interfaces.
      </p>
    </div>
    <div class="skill-grid">
      ${groupSkills().map((group, i) => skillGroup(group, i))}
    </div>
  </div>
`;

export function mountSkills() {
  return mount("skills", skillsTemplate());
}
