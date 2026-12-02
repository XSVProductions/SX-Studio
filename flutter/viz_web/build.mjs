import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../ui/web/viz');
const isWatch = process.argv.includes('--watch');

fs.mkdirSync(outDir, { recursive: true });

function copyStaticFiles() {
  fs.copyFileSync(
    path.join(__dirname, 'index.html'),
    path.join(outDir, 'index.html')
  );
  const assetsSrc = path.join(__dirname, 'assets');
  if (fs.existsSync(assetsSrc)) {
    fs.cpSync(assetsSrc, path.join(outDir, 'assets'), { recursive: true });
  }
}

const buildOptions = {
  entryPoints: [path.join(__dirname, 'src/main.ts')],
  bundle: true,
  format: 'iife',
  target: ['es2020', 'chrome100', 'safari15'],
  minify: !isWatch,
  sourcemap: isWatch,
  outfile: path.join(outDir, 'viz.js'),
  metafile: true,
  logLevel: 'info',
  define: {
    'process.env.NODE_ENV': isWatch ? '"development"' : '"production"',
  },
};

copyStaticFiles();

if (isWatch) {
  const ctx = await esbuild.context(buildOptions);
  await ctx.watch();
  console.log('Watching viz_web ->', outDir);
} else {
  const result = await esbuild.build(buildOptions);
  const jsPath = path.join(outDir, 'viz.js');
  const htmlPath = path.join(outDir, 'index.html');
  const jsSize = fs.statSync(jsPath).size;
  const htmlSize = fs.statSync(htmlPath).size;
  console.log(
    `Built offline bundle: viz.js ${(jsSize / 1024).toFixed(1)} KB, index.html ${(htmlSize / 1024).toFixed(1)} KB`
  );
  if (result.metafile) {
    const analysis = await esbuild.analyzeMetafile(result.metafile, {
      verbose: false,
    });
    console.log(analysis);
  }
}
