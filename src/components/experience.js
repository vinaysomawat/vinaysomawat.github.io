import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { experience, education } from "../../user-data/data.js";

const tagsTemplate = (tags) => html`
  <div class="timeline-tags">
    ${tags.map((tag) => html`<span class="chip">${tag}</span>`)}
  </div>
`;

const timelineEntry = (item, index) => html`
  <article class="timeline-entry" data-reveal style="--reveal-index: ${index % 6}">
    <div class="timeline-meta">
      ${item.logo
        ? html`<span class="logo-tile"><img src="${item.logo}" alt="${item.title} logo" width="44" height="44" loading="lazy" /></span>`
        : html`<span class="icon-tile"><i class="fa-solid fa-${item.icon}" aria-hidden="true"></i></span>`}
      <span class="timeline-duration">${item.duration}</span>
    </div>
    <div class="timeline-body">
      <p class="kicker">${item.subtitle}</p>
      <h3 class="timeline-title">${item.title}</h3>
      ${item.details.length
        ? html`<ul class="timeline-details">
            ${item.details.map((detail) => html`<li>${detail}</li>`)}
          </ul>`
        : ""}
      ${item.tags.length ? tagsTemplate(item.tags) : ""}
    </div>
  </article>
`;

const experienceTemplate = () => {
  const items = [...experience, ...education];
  return html`
    <div class="container">
      <div class="section-heading">
        <p class="section-eyebrow" data-reveal>Career</p>
        <h2 class="section-title" id="experience-title" data-reveal>
          Six years of shipping frontends at scale.
        </h2>
        <p class="section-subtitle" data-reveal>
          TypeScript products across fintech, logistics and healthtech — and the
          production AI built on top of them.
        </p>
      </div>
      <div class="timeline">
        ${items.map((item, i) => timelineEntry(item, i))}
      </div>
    </div>
  `;
};

export function mountExperience() {
  return mount("experience", experienceTemplate());
}
