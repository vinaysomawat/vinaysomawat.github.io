import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { URLs } from "../constants/urls.js";

const repoSkeleton = () => html`
  <div class="repo-card card" aria-hidden="true">
    <div class="skeleton" style="height:12px;width:35%;margin-bottom:14px"></div>
    <div class="skeleton" style="height:18px;width:70%;margin-bottom:12px"></div>
    <div class="skeleton" style="height:14px;width:90%"></div>
  </div>
`;

const githubTemplate = () => html`
  <div class="container">
    <div class="section-heading">
      <p class="section-eyebrow" data-reveal>Open Source</p>
      <h2 class="section-title" id="github-title" data-reveal>
        Code in the open, on GitHub.
      </h2>
      <p class="section-subtitle" data-reveal>
        Live stats and pinned repositories, pulled directly from
        <a href="${URLs.githubProfile}" target="_blank" rel="noopener noreferrer">github.com/vinaysomawat</a>.
      </p>
    </div>

    <div class="profile-stats-row" data-reveal>
      <div class="profile-card-shell card" data-github-card data-username="vinaysomawat">
        <div class="skeleton" style="height:80px"></div>
      </div>
      <div class="profile-card-shell card" data-stack-card data-user-id="8461233">
        <div class="skeleton" style="height:80px"></div>
      </div>
    </div>

    <figure class="contribution-graph card" data-reveal>
      <figcaption class="kicker">Contribution activity</figcaption>
      <img
        src="${URLs.gitContributionGraph}"
        alt="GitHub contribution graph for vinaysomawat"
        loading="lazy"
        width="880"
        height="110"
      />
    </figure>

    <div class="repo-grid" id="repos">
      ${[0, 1, 2, 3].map(() => repoSkeleton())}
    </div>

    <div class="section-cta" data-reveal>
      <a class="btn btn-dark ripple" href="${URLs.githubProfile}" target="_blank" rel="noopener noreferrer">
        See all repositories <span class="btn-arrow" aria-hidden="true">→</span>
      </a>
    </div>
  </div>
`;

export function mountGithub() {
  return mount("github", githubTemplate());
}

const repoCard = (item, index) => html`
  <a
    class="repo-card card glass-interactive"
    href="https://github.com/${item.author}/${item.name}"
    target="_blank"
    rel="noopener noreferrer"
    data-reveal
    style="--reveal-index: ${index}"
  >
    <div class="repo-card-top">
      <span class="kicker">${item.language || "Repository"}</span>
      <span class="repo-stars"><i class="fa-regular fa-star" aria-hidden="true"></i>${item.stars ?? 0}</span>
    </div>
    <h3 class="repo-name">${item.name}</h3>
    <p class="repo-description">${item.description || "No description provided."}</p>
    <div class="repo-stats">
      <span class="repo-stat"><i class="fa-solid fa-code-fork" aria-hidden="true"></i>${item.forks ?? 0} forks</span>
    </div>
  </a>
`;

export function repoListTemplate(items) {
  return html`${items.slice(0, 4).map((item, i) => repoCard(item, i))}`;
}
