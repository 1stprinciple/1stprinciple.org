import { build } from 'esbuild';
import { cpSync, mkdirSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

// Keep exports beside their posts. Only stage public assets for Astro.
rmSync('public/demos', {recursive:true, force:true});
// Classic scripts work inside the sandboxed iframes without cross-origin module imports.
const packages = ['mafs', 'preact', 'preact/hooks', 'preact/jsx-runtime'];
await build({
  stdin: {
    contents: packages.map((name, i) => `export * as lib${i} from '${name}';`).join('\n'),
    resolveDir: process.cwd(),
  },
  alias: {
    'react-dom/client': 'preact/compat/client',
    'react-dom': 'preact/compat',
    'react/jsx-runtime': 'preact/jsx-runtime',
    react: 'preact/compat',
  },
  globalName: 'SceneRuntime',
  bundle: true,
  minify: true,
  outfile: 'public/demos/runtime.js',
});

const sharedRuntime = {
  name: 'scene-runtime',
  setup(builder) {
    builder.onResolve({filter: /^(mafs|preact)(\/|$)/}, ({path}) => {
      if (packages.includes(path)) return { path, namespace: 'shared' };
    });
    builder.onLoad({filter: /.*/, namespace: 'shared'}, ({path}) => ({
      contents: `module.exports = SceneRuntime.lib${packages.indexOf(path)};`,
    }));
  },
};

for (const entry of readdirSync('posts', {withFileTypes:true})) {
  if (!entry.isDirectory()) continue;
  const root = 'posts/' + entry.name;
  const destination = 'public/demos/' + entry.name;
  for (const asset of ['demo.html', 'assets', 'theme.css', 'artifact']) {
    const source = root + '/' + asset;
    if (existsSync(source)) cpSync(source, destination + '/' + asset, {recursive:true});
  }

  if (existsSync(root + '/scene.tsx')) {
    mkdirSync(destination, {recursive:true});
    await build({
      stdin: {
        contents: `import { mount } from "../../src/experiments/scene";
                   import Scene from "./scene";
                   mount(Scene);`,
        resolveDir: root,
      },
      tsconfig: 'tsconfig.scenes.json',
      plugins: [sharedRuntime],
      bundle: true,
      minify: true,
      outfile: destination + '/scene.js',
    });
    writeFileSync(destination + '/demo.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Interactive experiment</title>
  <link rel="stylesheet" href="/assets/experiment.css">
  <script defer src="/demos/runtime.js"></script>
  <script defer src="scene.js"></script>
</head>
<body></body>
</html>`);
  }

  const file = destination + '/artifact/index.html';
  if (!existsSync(file)) continue;
  const custom = existsSync(destination + '/theme.css') ? '<link rel="stylesheet" href="../theme.css">' : '';
  const styles = `<link rel="stylesheet" href="/assets/theme.css">
    <link rel="stylesheet" href="/assets/artifact.css">${custom}
    <script defer src="/assets/measure.js"></script>`;
  const html = readFileSync(file,'utf8')
    .replace(/<html\b/i, '<html data-theme="light"')
    .replace(/<link[^>]+href="https:\/\/fonts\.googleapis\.com[^"]*"[^>]*>/gi, '')
    .replace(/<script\b|<\/body>/i, tag => styles + tag);
  if (!html.includes(styles)) throw Error('Expected a complete HTML document in ' + file);
  writeFileSync(file, html);
}
