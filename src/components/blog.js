import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { timeAgo } from "../utils/fetch.js";

const MEDIUM_PROFILE = "https://vinaysomawat.medium.com/";

const blogSkeleton = () => html`
  <div class="blog-card card" aria-hidden="true">
    <div class="skeleton" style="height:12px;width:30%;margin-bottom:16px"></div>
    <div class="skeleton" style="height:20px;width:85%;margin-bottom:12px"></div>
    <div class="skeleton" style="height:14px;width:95%;margin-bottom:6px"></div>
    <div class="skeleton" style="height:14px;width:70%"></div>
  </div>
`;

const blogTemplate = () => html`
  <div class="container">
    <div class="section-heading">
      <p class="section-eyebrow" data-reveal>Writing</p>
      <h2 class="section-title" id="blog-title" data-reveal>
        Notes on frontend architecture.
      </h2>
      <p class="section-subtitle" data-reveal>
        Posts from
        <a href="${MEDIUM_PROFILE}" target="_blank" rel="noopener noreferrer">Medium</a>
        on frontend architecture and shipping at scale.
      </p>
    </div>
    <div class="blog-grid" id="blogs">
      ${[0, 1, 2].map(() => blogSkeleton())}
    </div>
    <div class="section-cta" data-reveal>
      <a class="btn btn-dark ripple" href="${MEDIUM_PROFILE}" target="_blank" rel="noopener noreferrer">
        Read more on Medium <span class="btn-arrow" aria-hidden="true">→</span>
      </a>
    </div>
  </div>
`;

export function mountBlog() {
  return mount("blog", blogTemplate());
}

const blogCard = (item, index) => html`
  <a
    class="blog-card card glass-interactive"
    href="${item.link}"
    target="_blank"
    rel="noopener noreferrer"
    data-reveal
    style="--reveal-index: ${index}"
  >
    <div class="blog-card-top">
      <span class="kicker">${item.categories?.[0] ?? "Article"}</span>
      <span class="blog-date">${timeAgo(item.pubDate)}</span>
    </div>
    <h3 class="blog-title">${item.title}</h3>
    <p class="blog-excerpt">${item.content.replace(/<[^>]*>/g, "").trim()}</p>
    <span class="blog-read">Read article <span aria-hidden="true">→</span></span>
  </a>
`;

export function blogListTemplate(items) {
  return html`${items.slice(0, 3).map((item, i) => blogCard(item, i))}`;
}
