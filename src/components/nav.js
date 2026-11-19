import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { PROFILE_PHOTO } from "../constants/urls.js";

// Every section the scrollspy tracks (also listed in the mobile menu).
const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "blog", label: "Writing" },
  { id: "adventures", label: "Adventures" },
  { id: "contact", label: "Contact" },
];

// The desktop bar stays short and calm, like the reference design.
const PRIMARY_IDS = ["about", "experience", "skills", "projects", "blog"];

const linkItem = (link, mobile = false) => html`
  <li>
    <a
      href="#${link.id}"
      class="nav-link${mobile ? " nav-link-mobile" : ""}"
      data-nav-link="${link.id}"
    >
      ${link.label}
    </a>
  </li>
`;

const navTemplate = () => html`
  <header class="site-nav" id="siteNav">
    <div class="container nav-inner">
      <a href="#hero" class="nav-logo" aria-label="Vinay Somawat — back to top">
        ${PROFILE_PHOTO
          ? html`<img class="nav-avatar" src="${PROFILE_PHOTO}" alt="" width="36" height="36" />`
          : html`<img class="nav-avatar nav-logo-mark" src="./logo.svg" alt="" width="36" height="36" />`}
        <span>vinay somawat</span>
      </a>

      <nav class="nav-links" aria-label="Primary">
        <ul>
          ${NAV_LINKS.filter((link) => PRIMARY_IDS.includes(link.id)).map((link) => linkItem(link))}
        </ul>
      </nav>

      <div class="nav-actions">
        <button
          type="button"
          class="nav-icon-btn"
          id="commandPaletteToggle"
          aria-label="Open command palette"
          title="Command palette (⌘K)"
        >
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
        </button>
        <button
          type="button"
          class="nav-icon-btn"
          id="themeToggle"
          aria-label="Toggle color theme"
          title="Toggle theme"
        >
          <i class="fa-solid fa-moon" aria-hidden="true"></i>
        </button>
        <a href="#contact" class="btn btn-primary btn-sm ripple nav-cta">Get in Touch</a>
        <button
          type="button"
          class="nav-mobile-toggle"
          id="navMobileToggle"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="navMobileMenu"
        >
          <i class="fa-solid fa-bars" aria-hidden="true"></i>
        </button>
      </div>
    </div>

    <div class="nav-mobile-menu" id="navMobileMenu" aria-hidden="true">
      <ul>
        ${NAV_LINKS.map((link) => linkItem(link, true))}
      </ul>
    </div>
  </header>
`;

export function mountNav() {
  return mount("nav-root", navTemplate());
}

export { NAV_LINKS };
