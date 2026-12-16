import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const base = (process.env.PORTFOLIO_BASE ?? "/").replace(/\/?$/, "/");
const origin = "https://vin9381-triv.github.io";
const readPage = (path) => readFile(new URL(path, dist), "utf8");
const homepage = await readPage("index.html");
const resume = await readPage("resume/index.html");

const projects = [
  [
    "socioeconomic-research",
    "Temporal Analysis of the Impact of Global Socio-Economic News on the Indian Economy",
    "socioeconomic-research.webp",
  ],
  ["place-recommender", "Place Recommender V2", "place-recommender.webp"],
  [
    "next-word-prediction",
    "RNN Next-Word Prediction V2",
    "rnn-prediction.webp",
  ],
  [
    "airline-delay-analysis",
    "NC-SC Airline Delay Analysis",
    "airline-delay.webp",
  ],
];

const featured = [
  ...homepage.matchAll(/href="[^"]*\/projects\/([^/"]+)\/"/g),
].map((match) => match[1]);
assert.deepEqual(
  featured,
  projects.map(([slug]) => slug),
  "Unexpected featured projects",
);
assert(homepage.includes(`href="${base}resume/"`), "Missing résumé link");
for (const page of [homepage, resume]) {
  assert(page.includes(`href="${base}vineet-trivedi-resume.pdf" download`));
  assert(page.includes('href="mailto:vintriv2004@gmail.com"'));
}
assert(
  resume.includes("November 2024 – Present") && resume.includes("8.84/10"),
  "Missing résumé credentials",
);

const pages = await Promise.all(
  projects.map(async ([slug, title, cover]) => {
    const route = `projects/${slug}/`;
    assert(
      homepage.includes(`href="${base}${route}"`),
      `Missing link to ${route}`,
    );
    const page = await readPage(`${route}index.html`);
    assert(page.includes(title), `Missing case study title on ${route}`);
    assert(
      page.includes(`href="${base}#projects"`),
      `Missing back link on ${route}`,
    );
    for (const html of [homepage, page]) {
      assert(
        html.includes(`src="${base}images/${cover}" alt="`),
        `Missing cover or alternative text for ${route}`,
      );
    }
    assert(
      page.includes(
        `property="og:image" content="${origin}${base}images/${cover}"`,
      ),
    );
    await access(new URL(`images/${cover}`, dist));
    return page;
  }),
);

const [research, place, language, airline] = pages;
assert(
  homepage.includes(
    `property="og:image" content="${origin}${base}images/socioeconomic-research.webp"`,
  ),
);
for (const page of [research, place, language]) {
  assert(
    page.includes('id="interpretation-title"') &&
      page.includes('id="limitations-title"'),
  );
}
for (const [page, diagram] of [
  [place, "place-retrieval.svg"],
  [language, "lstm-architecture.svg"],
]) {
  assert(page.includes(`src="${base}images/${diagram}"`));
  assert(!homepage.includes(diagram));
}
for (const [index, page] of [homepage, resume, ...pages].entries()) {
  const route = [
    "",
    "resume/",
    ...projects.map(([slug]) => `projects/${slug}/`),
  ][index];
  const canonical = `${origin}${base}${route}`;
  assert(page.includes(`rel="canonical" href="${canonical}"`));
  assert(page.includes(`property="og:url" content="${canonical}"`));
  assert(page.includes(`rel="icon" href="${base}favicon.svg"`));
}
const chartValues = (html) =>
  [...html.matchAll(/<figure\b[^>]*>(.*?)<\/figure>/gs)].map(([, chart]) =>
    chart.replace(/<[^>]+>/g, " ").match(/\b\d+\.\d+\b/g),
  );
assert.deepEqual(chartValues(homepage), [
  ["0.221", "0.481", "0.492"],
  ["307.15", "138.95"],
]);
assert.deepEqual(chartValues(place), [
  ["0.221", "0.250", "0.325", "0.300", "0.481", "0.492"],
]);
assert.match(place, /Legacy baseline<\/th>\s*<td[^>]*>0\.221<\/td>/);
assert.doesNotMatch(place, /\b0\.239\b/);
assert.deepEqual(chartValues(language), [["307.15", "138.95"]]);
assert(
  research.includes("161,166") &&
    research.includes("Findings are being prepared for academic publication."),
);
assert(
  airline.includes("covering 2016–2022") &&
    airline.includes("View original Tableau story") &&
    airline.includes(
      "Some external reference embeds in the original Tableau story may no longer load.",
    ) &&
    !airline.includes("github.com/vin9381-triv/") &&
    !airline.includes("<iframe"),
);
assert(place.includes("1,609") && place.includes("20-query"));
assert(language.includes("19,724"));
for (const score of ["15.00%", "34.47%", "15.90%", "34.17%"]) {
  assert(language.includes(score), `Missing held-out score: ${score}`);
}
assert(
  place.includes("<span>(0 to 1)</span>") && place.includes("width:49.2%"),
);
assert(
  language.includes("<span>(0 to 350)</span>") && language.includes("54.76%"),
);

for (const page of [homepage, resume, ...pages]) {
  assert(
    !/case study placeholder|pending verification|pending approval/i.test(page),
  );
}

await access(new URL(".nojekyll", dist));
await access(new URL("licenses/inter.txt", dist));
await access(new URL("licenses/playfair-display.txt", dist));
for (const path of [
  "favicon.svg",
  "images/place-retrieval.svg",
  "images/lstm-architecture.svg",
  "images/portfolio-preview.png",
]) {
  await access(new URL(path, dist));
}
const resumePdf = await readFile(new URL("vineet-trivedi-resume.pdf", dist));
assert.equal(resumePdf.subarray(0, 5).toString(), "%PDF-");

console.log(
  "Static routes, chart values, page metadata and launch assets verified.",
);
