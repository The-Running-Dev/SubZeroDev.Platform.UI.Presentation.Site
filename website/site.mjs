// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "ui-presentation", title: "UI Presentation", projects: "Platform.UI.Presentation", group: "Developer Tools",
  card: "Turns deck data into slides in the browser.",
  headline: "Write the Deck as Data, Get the Slides",
  licence: "MIT", source: "https://www.npmjs.com/package/subzerodev-platform-ui-presentation", sourceLabel: "Package on npm",
  intro: "A framework-neutral presentation component. It takes structured deck data and renders slides in the browser.",
  picture: (h) => h.shot("slides.png", "Three slides from a made-up bakery deck: a title, a four-step flow and three cards", "A made-up deck, rendered by version 0.0.1"),
  overview: (h) => h.part("Built", ["Composition and slides.", "A stylesheet themed through --deck-* custom properties.", "A slide controller with full screen and reading mode.", "A SubZeroDev preset."]) + h.part("Not Built Yet", ["Printing to PDF.", "PowerPoint export."]),
  docs: (h) => h.head("Install") + h.code("npm install subzerodev-platform-ui-presentation") + h.head("Render") + h.code('import { compose, renderSlides, presentationCss, mountStage } from "subzerodev-platform-ui-presentation";\nimport { subZeroDevTheme } from "subzerodev-platform-ui-presentation/presets/subzerodev";\n\nconst html = renderSlides(compose(deck), { version, words });\n// Put the HTML in <div data-deck>, with presentationCss(subZeroDevTheme.dark) in a stylesheet.\nmountStage(document.querySelector("[data-deck]"), { words: stageWords });')
    + h.head("Theme") + h.p("Set --deck-bg, --deck-fg, --deck-muted, --deck-rule, --deck-accent, --deck-font and --deck-text-base. Declare a second set under your own selector to switch colour mode.") };
