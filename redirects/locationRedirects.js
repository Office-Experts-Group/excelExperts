// redirects/locationRedirects.js
// /excel-consultants-{city} and /excel-programmers-{city} -> the matching Office Experts city hub,
// /microsoft-consultants-{city}.
// Not listed on purpose: Cairns (Excel Experts never had a Cairns page).

const { permanent } = require("./helpers.js");

// Every city that had an /excel-consultants-{city} page. Each one has a live Office Experts hub.
const CONSULTANT_CITIES = [
  "adelaide",
  "brisbane",
  "canberra",
  "central-coast-nsw",
  "darwin",
  "gold-coast",
  "melbourne",
  "northern-rivers-nsw",
  "perth",
  "richmond",
  "sydney",
  "wollongong",
];

// Only these cities also had an /excel-programmers-{city} page.
const PROGRAMMER_CITIES = [
  "brisbane",
  "central-coast-nsw",
  "gold-coast",
  "melbourne",
  "northern-rivers-nsw",
  "perth",
  "sydney",
];

module.exports = [
  ...CONSULTANT_CITIES.map((city) =>
    permanent(`/excel-consultants-${city}`, `/microsoft-consultants-${city}`),
  ),
  ...PROGRAMMER_CITIES.map((city) =>
    permanent(`/excel-programmers-${city}`, `/microsoft-consultants-${city}`),
  ),
];
