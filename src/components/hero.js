import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { RESUME_URL, PROFILE_PHOTO } from "../constants/urls.js";
import { contact, skills, experience, education } from "../../user-data/data.js";

// Icons for the scrolling stack strip under the hero (falls back to a generic code icon).
const STACK_ICONS = {
  React: "fa-brands fa-react",
  "Next.js": "fa-solid fa-n",
  Angular: "fa-brands fa-angular",
  Signals: "fa-solid fa-bolt",
  TypeScript: "fa-brands fa-js",
  JavaScript: "fa-brands fa-js",
  RxJS: "fa-solid fa-water",
  NgRx: "fa-solid fa-database",
  "Tailwind CSS": "fa-solid fa-wind",
  "Micro-frontends": "fa-solid fa-puzzle-piece",
  "Design Systems": "fa-solid fa-swatchbook",
  Accessibility: "fa-solid fa-universal-access",
  "Node.js": "fa-brands fa-node-js",
  Express: "fa-solid fa-server",
  GraphQL: "fa-solid fa-diagram-project",
  WebSockets: "fa-solid fa-plug",
  SSE: "fa-solid fa-tower-broadcast",
  PostgreSQL: "fa-solid fa-database",
  Python: "fa-brands fa-python",
  "Claude API": "fa-solid fa-wand-magic-sparkles",
  OpenAI: "fa-solid fa-robot",
  RAG: "fa-solid fa-magnifying-glass-chart",
  LangChain: "fa-solid fa-link",
  Vitest: "fa-solid fa-flask",
  Jest: "fa-solid fa-vial",
  Playwright: "fa-solid fa-masks-theater",
  Docker: "fa-brands fa-docker",
  AWS: "fa-brands fa-aws",
  "GitHub Actions": "fa-brands fa-github",
};

const socialIcon = (item) => html`
  <li>
    <a
      href="${item.link}"
      target="_blank"
      rel="noopener noreferrer"
      class="hero-social-link"
      aria-label="${item.label.includes("@") ? "Email" : item.label}"
      title="${item.label.includes("@") ? "Email" : item.label}"
    >
      <i class="${item.icon.replace("fa-solid fa-envelope", "fa-regular fa-envelope")}" aria-hidden="true"></i>
    </a>
  </li>
`;

const stackItem = (name) => html`
  <li class="stack-item">
    <i class="${STACK_ICONS[name] ?? "fa-solid fa-code"}" aria-hidden="true"></i>
    <span>${name}</span>
  </li>
`;

// Shown in the hero's tilted frame when no PROFILE_PHOTO is configured — built only from data.js.
const profileCard = () => {
  const [latest, ...previous] = experience;
  const isCurrent = /present/i.test(latest.duration);
  const rows = [
    { label: isCurrent ? "Currently" : "Latest", value: `${latest.subtitle} · ${latest.title}` },
    { label: "Previously", value: previous.map((item) => item.title.split(" ")[0]).join(" · ") },
    { label: "Education", value: education[0]?.subtitle ?? "" },
    { label: "Core stack", value: "React · Next.js · Angular · TypeScript" },
  ];
  return html`
    <div class="hero-card">
      <div class="hero-card-top">
        <span class="hero-card-monogram">VS</span>
        <span class="hero-card-status"><span class="hero-card-dot"></span>Open to interesting problems</span>
      </div>
      <dl class="hero-card-rows">
        ${rows.map(
          (row) => html`<div class="hero-card-row"><dt>${row.label}</dt><dd>${row.value}</dd></div>`
        )}
      </dl>
    </div>
  `;
};

const heroTemplate = () => html`
  <div class="container hero-inner">
    <div class="hero-copy">
      <p class="hero-eyebrow" data-reveal>Senior Frontend Engineer · React · Angular · AI</p>
      <h1 class="hero-title" data-reveal>
        Hey, I'm <span class="highlight">Vinay</span>.
      </h1>
      <p class="hero-description" data-reveal>
        I build TypeScript products in React, Next.js and Angular — and ship production AI
        on top of them. Six years across fintech, logistics and healthtech, on platforms
        used by 300K+ sellers.
      </p>
      <div class="hero-cta-row" data-reveal>
        <a class="btn btn-dark ripple" href="#experience">
          View my work <span class="btn-arrow" aria-hidden="true">→</span>
        </a>
        <a class="text-link" href="${RESUME_URL}" target="_blank" rel="noopener noreferrer">
          Download resume <span aria-hidden="true">→</span>
        </a>
      </div>
      <ul class="hero-socials" data-reveal aria-label="Social links">
        ${contact.map((item) => socialIcon(item))}
      </ul>
      <p class="hero-resume-updated" data-reveal>Resume updated Nov 2026</p>
    </div>

    <div class="hero-visual" data-reveal>
      <div class="hero-photo-frame">
        ${PROFILE_PHOTO
          ? html`<img
              class="hero-photo"
              src="${PROFILE_PHOTO}"
              alt="Portrait of Vinay Somawat"
              width="448"
              height="560"
            />`
          : profileCard()}
      </div>
    </div>
  </div>

  <div class="stack-strip" aria-label="Tech stack">
    <div class="stack-track">
      <ul class="stack-list">${skills.map((name) => stackItem(name))}</ul>
      <ul class="stack-list" aria-hidden="true">${skills.map((name) => stackItem(name))}</ul>
    </div>
  </div>
`;

export function mountHero() {
  return mount("hero", heroTemplate());
}
