import esbuild from "esbuild";

const production = process.argv[2] === "production";
const ctx = await esbuild.context({
  entryPoints: ["src/main.ts"],
  bundle: true,
  external: ["obsidian", "electron", "@codemirror/*", "@lezer/*"],
  format: "cjs",
  target: "es2021",
  outfile: "main.js",
  logLevel: "info",
  treeShaking: true,
  minify: production,
  sourcemap: production ? false : "inline",
});
if (production) {
  await ctx.rebuild();
  await ctx.dispose();
} else {
  await ctx.watch();
}
