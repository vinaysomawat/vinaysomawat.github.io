import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { projects } from "../../user-data/data.js";

// "Personal OS" → "Personal" + highlighted "OS"
const splitTitle = (title) => {
  const [first, ...rest] = title.split(" ");
  return rest.length ? html`${first} <span class="highlight highlight-terracotta">${rest.join(" ")}</span>` : title;
};

const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

const projectFeature = (item, index) => html`
  <article class="project-feature" data-reveal style="--reveal-index: ${index}">
    <div class="project-copy">
      <span class="project-pill"><span class="project-pill-dot" aria-hidden="true"></span>Featured project</span>
      <h3 class="project-title">${splitTitle(item.title)}.</h3>
      <p class="project-description">${item.description}</p>
      <ul class="project-checklist">
        ${item.tags.map(
          (tag) => html`<li><i class="fa-solid fa-check" aria-hidden="true"></i>${tag}</li>`
        )}
      </ul>
      <div class="project-links">
        ${item.demo
          ? html`<a class="btn project-btn ripple" href="${item.demo}" target="_blank" rel="noopener noreferrer">
              Live demo <span class="btn-arrow" aria-hidden="true">→</span>
            </a>`
          : ""}
        <a class="text-link project-source" href="${item.repo}" target="_blank" rel="noopener noreferrer">
          <i class="fa-brands fa-github" aria-hidden="true"></i> View source <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>

    <div class="project-visual" aria-hidden="true">
      <div class="project-window">
        <div class="project-window-bar">
          <span></span><span></span><span></span>
          <p>${hostOf(item.demo || item.repo)}</p>
        </div>
        <div class="project-window-body">
          <span class="project-window-icon"><i class="${item.icon}"></i></span>
          <p class="project-window-title">${item.title}</p>
          <div class="project-window-tags">
            ${item.tags.map((tag) => html`<span>${tag}</span>`)}
          </div>
        </div>
      </div>
    </div>
  </article>
`;

const projectsTemplate = () => html`
  <div class="container">
    <h2 class="visually-hidden" id="projects-title">Projects</h2>
    <div class="project-list">
      ${projects.map((item, i) => projectFeature(item, i))}
    </div>
  </div>
`;

export function mountProjects() {
  return mount("projects", projectsTemplate());
}
