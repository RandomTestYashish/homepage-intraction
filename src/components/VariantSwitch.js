import { el } from "../lib/dom.js";

// Red variant: two states of the home page, both built on V5's top nav. V1 is the
// default home with the "Data Alert" NBA; V2 is the special-NBA home with Claim Rewards.
const ALL_VARIANTS = [
  { id: "1", name: "V1", text: "Default" },
  { id: "2", name: "V2", text: "Special NBA" },
];
const PUBLISHED = ["1", "2"];
const VARIANTS = ALL_VARIANTS.filter((variant) => PUBLISHED.includes(variant.id));

/**
 * Preview control for switching between versions of the prototype. The choice
 * lives in the URL (`?v=2`), so a link opens on the same version. On desktop it
 * is a labelled list beside the phone; on phones CSS turns it into a small pill
 * floating at the right edge that shows only "V1 / V2".
 */
export function VariantSwitch({ onChange }) {
  const params = new URLSearchParams(location.search);
  let current = VARIANTS.some((variant) => variant.id === params.get("v")) ? params.get("v") : "1";

  const group = el(`
    <fieldset class="variant-switch" aria-label="Prototype version">
      ${VARIANTS.map(
        (variant) => `
        <button class="variant-switch__button" type="button" data-variant="${variant.id}"
          aria-pressed="${variant.id === current}" aria-label="${variant.name}: ${variant.text}">
          <strong>${variant.name}</strong><span class="variant-switch__text">${variant.text}</span>
        </button>`,
      ).join("")}
    </fieldset>
  `);

  group.hidden = VARIANTS.length < 2; // nothing to switch between
  const buttons = [...group.querySelectorAll("button")];
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      current = button.dataset.variant;
      buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));

      const url = new URL(location.href);
      if (current === "1") url.searchParams.delete("v");
      else url.searchParams.set("v", current);
      history.replaceState(null, "", url);

      onChange(current);
    });
  });

  onChange(current);
  return group;
}
