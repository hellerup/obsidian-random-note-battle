// Builds the viewer for one character: node test/models.mjs wizard, then open /test/models.html?hero=wizard
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const hero = process.argv[2];
if (!/^[a-z]+$/.test(hero ?? "")) throw new Error("Usage: node test/models.mjs <hero>");
const name = `build${hero[0].toUpperCase()}${hero.slice(1)}`;
const root = fileURLToPath(new URL("..", import.meta.url));
await esbuild.build({
  stdin: { contents: `import { ${name} as build } from "./src/heroes/${hero}"; import { show } from "./test/models"; show(build);`, resolveDir: root },
  bundle: true, format: "iife", sourcemap: "inline", logLevel: "info", outfile: `${root}/test/.build/models-${hero}.js`,
});
