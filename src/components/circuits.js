import { html } from "https://unpkg.com/lit-html?module";
import { circuits } from "../../user-data/data.js";

const circuitCard = (circuit, index) => {
  const passes = circuit.stops.filter((s) => s.type === "pass");
  const start = circuit.stops[0]?.name;
  // Key stops along the way — the start/end city is already in the route line.
  const keyStops = circuit.stops.filter((s) => s.keyStop && s.name !== start);
  const [first, ...rest] = circuit.name.split(" ");
  return html`
    <article class="circuit-card" data-reveal style="--reveal-index: ${index}">
      <div class="circuit-top">
        <span class="circuit-badge"><i class="fa-solid fa-check" aria-hidden="true"></i>Completed</span>
        <span class="circuit-kind"><i class="fa-solid fa-route" aria-hidden="true"></i>Road expedition</span>
      </div>
      <h3 class="circuit-title">${first} <span>${rest.join(" ")}</span></h3>
      <p class="circuit-route">${circuit.route}</p>

      <dl class="circuit-stats">
        <div><dt>Distance</dt><dd>${circuit.distance}</dd></div>
        <div><dt>Highest point</dt><dd>${circuit.highest.height}</dd></div>
        <div><dt>${passes.length === 1 ? "Pass crossed" : "Passes crossed"}</dt><dd>${passes.length}</dd></div>
      </dl>

      <ul class="circuit-passes" aria-label="Passes crossed">
        ${passes.map(
          (p) => html`<li class=${p.name === circuit.highest.name ? "is-highest" : ""}>
            <span>${p.name}</span><span>${p.height}</span>
          </li>`
        )}
      </ul>
      ${keyStops.length
        ? html`<ul class="circuit-stops" aria-label="Key stops">
            ${keyStops.map((s) => html`<li><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${s.name}</li>`)}
          </ul>`
        : ""}

      <p class="circuit-region">${circuit.region}</p>
    </article>
  `;
};

export const circuitsTemplate = () =>
  circuits?.length
    ? html`<div class="circuit-grid">${circuits.map((circuit, i) => circuitCard(circuit, i))}</div>`
    : "";
