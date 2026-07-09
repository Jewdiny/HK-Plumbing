/* HK Plumbing — Eleventy config (CommonJS). Outputs pure static HTML to _site/. */
const { EleventyHtmlBasePlugin } = require("@11ty/eleventy");

module.exports = function (eleventyConfig) {
  // Rewrites root-relative URLs to respect pathPrefix (used for subfolder staging
  // builds, e.g. --pathprefix=/preview/). Production build uses the default "/".
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

  // Static assets (css/js/img) live in src/assets and ship to /assets
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  // Root files served as-is if present
  eleventyConfig.addPassthroughCopy({ "src/.well-known": ".well-known" });

  // --- Inline SVG icon system (usable in any template: {% icon "phone" %}) ---
  const ICONS = {
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    pin: '<path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/>',
    facebook: '<path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    bolt: '<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/>',
    star: '<path d="m12 2 2.4 7.4H22l-6 4.6 2.3 7.4-6.3-4.6L5.7 21.4 8 14 2 9.4h7.6Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4M12 17h.01"/>',
    building: '<path d="M3 21h18M6 21V8l6-4 6 4v13"/><path d="M10 21v-5h4v5M9 11h.01M15 11h.01"/>',
    heater: '<path d="M12 2s5 5.5 5 9a5 5 0 0 1-10 0c0-3.5 5-9 5-9Z"/>',
    drain: '<path d="M4 4h6v6a3 3 0 0 1-3 3H4zM14 20v-6a3 3 0 0 1 3-3h3M7 13v7M17 11V4"/>',
    leak: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    gas: '<path d="M14 2v6h6M9 13s1 1 3 1 3-1 3-1"/><path d="M5 22V4a2 2 0 0 1 2-2h7l6 6v14H7a2 2 0 0 1-2-2Z"/>',
    water: '<path d="M3 7h6l2 3h10M3 7v10h18M3 12h6"/>',
    repair: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
    truck: '<path d="M10 17h4V5H2v12h2M14 9h4l3 3v5h-3M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'
  };
  eleventyConfig.addShortcode("icon", function (name) {
    const fill = name === "facebook";
    return `<svg viewBox="0 0 24 24" fill="${fill ? "currentColor" : "none"}" stroke="${fill ? "none" : "currentColor"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  });

  // --- Filters / shortcodes ---
  eleventyConfig.addFilter("absUrl", function (path, base) {
    try { return new URL(path, base).toString(); } catch (e) { return path; }
  });
  eleventyConfig.addFilter("slugify", function (s) {
    return String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  });
  eleventyConfig.addShortcode("year", function () { return String(new Date().getFullYear()); });
  eleventyConfig.addFilter("buildDate", function () { return new Date().toISOString().slice(0, 10); });

  // Avoid clashing with the user's python http.server on :8080
  eleventyConfig.setServerOptions({ port: 8082 });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html"]
  };
};
