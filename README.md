# Vineet Trivedi Portfolio

The static Astro portfolio includes an analytical homepage, a professional résumé at `/resume/`, and four case studies. The case studies cover independent socioeconomic research, destination retrieval, next-word prediction and airline delay analysis.

## Local development

Use Node 26.15.0 (`.nvmrc`) and npm 11. Run the following commands from the repository root.

```sh
npm ci
npm run dev
```

Open `http://localhost:4321/`.

```sh
npm run format:check   # Verify formatting
npm run format         # Apply formatting
npm run check          # Astro and TypeScript diagnostics
npm run build          # Generate the static site in dist/
npm run check:build    # Verify routes, benchmarks and launch assets
npm run preview        # Serve the production build locally
```

## Structure

- `src/assets/theme.css` contains the Tailwind design tokens and font imports.
- `src/components/` and `src/layouts/` contain the shared navigation, footer and page layout, plus experience, project, methodology, metric, chart and results components.
- `src/pages/` contains the homepage, résumé and static project route template.
- `src/content/projects/` contains Markdown case studies. Each filename determines its route slug and the `order` field controls placement on the homepage.
- `src/content/profile.ts` contains the approved profile, credentials and centralized `commercialImpact` and `workflowImprovements` sections for publication review.
- `src/content/benchmarks.ts` and `src/content/research.ts` contain approved evaluation and research scope data. The charts and case-study tables share the benchmark values.
- `public/` holds the supplied résumé PDF, VT favicon, project covers, technical diagrams and résumé social preview image.

The site self-hosts Inter and Playfair Display through Fontsource. The npm build copies their SIL Open Font License notices to `dist/licenses/`. See [DESIGN.md](DESIGN.md) for the palette and layout.

## Content review

Review the commercial claims in `src/content/profile.ts` before any public release. The research page contains scope and methodology, with findings reserved for academic publication. The HTML résumé links to the supplied original PDF. Review both for disclosures and discrepancies before release. The airline case links to the original Tableau story.

## Static hosting

The default build uses `/` and emits canonicals and social metadata for `https://vin9381-triv.github.io/`. To test a GitHub Pages repository prefix locally, use the same base for the build, smoke check and preview.

```sh
export PORTFOLIO_BASE=/Personal-Portfolio
npm run build
npm run check:build
npm run preview
```

Open `http://localhost:4321/Personal-Portfolio/`. Astro writes directory-style HTML into `dist/`, and the shared navigation and project links use the configured base.
