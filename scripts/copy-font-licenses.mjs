import { copyFile, mkdir } from "node:fs/promises";

const licenses = new URL("../dist/licenses/", import.meta.url);
await mkdir(licenses, { recursive: true });

for (const font of ["inter", "playfair-display"]) {
  await copyFile(
    new URL(
      `../node_modules/@fontsource-variable/${font}/LICENSE`,
      import.meta.url,
    ),
    new URL(`${font}.txt`, licenses),
  );
}
