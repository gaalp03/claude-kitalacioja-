// Bundles src/ into build/game.js (three.js included, nothing from a CDN).
import * as esbuild from 'esbuild';
const watch = process.argv.includes('--watch');
const dev = watch || process.argv.includes('--dev');
const opts = {
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  target: ['es2020', 'safari15'],
  outfile: 'build/game.js',
  minify: !dev,
  sourcemap: dev ? 'inline' : false,
  define: { __DEV__: dev ? 'true' : 'false' },
  legalComments: 'none',
  logLevel: 'info',
};
if (watch) {
  const ctx = await esbuild.context(opts);
  await ctx.watch();
  console.log('watching src/ ...');
} else {
  await esbuild.build(opts);

}
