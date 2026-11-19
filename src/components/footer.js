import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { contact, footer } from "../../user-data/data.js";
import { NAV_LINKS } from "./nav.js";
import { RESUME_URL } from "../constants/urls.js";

const copyrightText = footer.find((item) => item.label === "copyright-text")?.data?.[0] ?? "";

const socialLabel = (item) => (item.label.includes("@") ? "Email" : item.label);

const footerTemplate = () => html`
  <div class="container footer-inner">
    <div class="footer-brand">
      <p class="footer-logo">vinay somawat</p>
      <p class="footer-tagline">
        Senior Frontend Engineer · React, Next.js, Angular &amp; TypeScript · Shipping fast
        interfaces and production AI.
      </p>
      <p class="footer-copy">© ${new Date().getFullYear()} ${copyrightText}</p>
      <p class="footer-visitors">
        <span class="visitor-label">Visitors</span>
        <span id="visitorCount" class="visitor-number">—</span>
      </p>
    </div>

    <div class="footer-col">
      <p class="footer-col-title">Social</p>
      <ul>
        ${contact.map(
          (item) => html`
            <li>
              <a href="${item.link}" target="_blank" rel="noopener noreferrer">${socialLabel(item)}</a>
            </li>
          `
        )}
      </ul>
    </div>

    <div class="footer-col">
      <p class="footer-col-title">Site</p>
      <ul>
        ${NAV_LINKS.filter((link) => ["about", "experience", "projects", "blog", "contact"].includes(link.id)).map(
          (link) => html`<li><a href="#${link.id}">${link.label}</a></li>`
        )}
        <li><a href="${RESUME_URL}" target="_blank" rel="noopener noreferrer">Resume</a></li>
      </ul>
    </div>
  </div>
`;

export function mountFooter() {
  return mount("footer", footerTemplate());
}
