import { html } from "https://unpkg.com/lit-html?module";
import { mount } from "../utils/dom.js";
import { adventures } from "../../user-data/data.js";
import { circuitsTemplate } from "./circuits.js";

// A deliberately quiet section: small heading, then one wrapping row of compact pills per group.
// Every detail stays visible inline (height · state · duration · level) without list chrome.

const shortName = (name) => name.replace(/\s+(Trek|Pass)$/i, "");

const adventurePill = (item) => {
  const meta = [item.height, item.state, item.duration, item.level].filter(Boolean).join(" · ");
  return html`
    <li class="adventure-pill">
      <span class="adventure-pill-name">${shortName(item.name)}</span>
      <span class="adventure-pill-meta">${meta}</span>
    </li>
  `;
};

const adventureRow = (group, index) => html`
  <div class="adventure-row" data-reveal style="--reveal-index: ${index}">
    <p class="adventure-row-label">
      <i class="${group.icon} adventure-accent-${group.accent}" aria-hidden="true"></i>
      <span>${group.title}</span>
      <span class="adventure-row-count">${group.items.length}</span>
    </p>
    <ul class="adventure-pills">
      ${group.items.map((item) => adventurePill(item))}
    </ul>
  </div>
`;

const adventuresTemplate = () => html`
  <div class="container">
    <div class="adventure-head" data-reveal>
      <p class="section-eyebrow">Off the Clock</p>
      <h2 class="adventure-title" id="adventures-title">
        When I'm not shipping, I'm driving the Himalayas.
      </h2>
    </div>
    ${circuitsTemplate()}
    <div class="adventure-rows">
      ${adventures.map((group, i) => adventureRow(group, i))}
    </div>
  </div>
`;

export function mountAdventures() {
  return mount("adventures", adventuresTemplate());
}
