import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { URLs } from "../constants/urls.js";

// Centered call-to-action band (the "newsletter" block on the reference design).
const coffeeTemplate = () => html`
  <div class="container coffee-inner">
    <div class="section-heading section-heading-center">
      <p class="section-eyebrow" data-reveal>Support</p>
      <h2 class="section-title" id="coffee-title" data-reveal>Enjoying the site? Buy me a coffee.</h2>
      <p class="section-subtitle" data-reveal>
        If something here helped you out, saved you time, or you just liked poking around —
        it keeps me caffeinated for the next project.
      </p>
    </div>
    <div class="coffee-actions" data-reveal>
      <a
        href="${URLs.buyMeACoffee}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-dark ripple"
        aria-label="Buy me a coffee"
      >
        <i class="fa-solid fa-mug-hot" aria-hidden="true"></i>
        Buy me a coffee
      </a>
      <p class="coffee-note">Thank you — it genuinely helps.</p>
    </div>
  </div>
`;

export function mountCoffee() {
  return mount("coffee", coffeeTemplate());
}
