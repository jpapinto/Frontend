// .lighthouserc.js
const dotenv = require("dotenv"); // Use require()
dotenv.config({ path: ".env.evdriver" }); // Load environment variables from .env

const WEB_URL = process.env.WEB_URL;
const BEARER_TOKEN = process.env.BEARER_TOKEN;

var PAGES = process.env.PAGES ? process.env.PAGES.split(",") : [];

for (let i = 0; i < PAGES.length; i++) {
  PAGES[i] = `${WEB_URL}${PAGES[i]}`.replace(/\/+$/, ""); // Ensure no trailing slashes
}

console.log("Pages to audit:", PAGES);

module.exports = { // Use module.exports
  ci: {
    collect: {
      url: PAGES,
      numberOfRuns: 1,
      settings: {
        formFactor: "desktop",
        screenEmulation: { disabled: true },
        emulatedUserAgent:
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
        extraHeaders: {
          Authorization: `Bearer ${BEARER_TOKEN}`,
        },
        chromeFlags: ["--headless=new"],
      },
    },
    assert: {
      assertions: {
        "categories.performance": [
          "error",
          { minScore: parseFloat(process.env.PERFORMANCE_THRESHOLD) },
        ],
        "categories.accessibility": [
          "error",
          { minScore: parseFloat(process.env.ACCESSIBILITY_THRESHOLD) },
        ],
        "categories.best-practices": [
          "error",
          { minScore: parseFloat(process.env.BEST_PRACTICES_THRESHOLD) },
        ],
        "categories.seo": [
          "error",
          { minScore: parseFloat(process.env.SEO_THRESHOLD) },
        ],
      },
    },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
