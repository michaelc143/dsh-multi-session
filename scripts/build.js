import * as esbuild from 'esbuild';
import { execSync } from 'node:child_process';
import pkg from '../package.json' with { type: 'json' };

console.log('Running TypeScript type check and declaration emit...');
execSync('npx tsc --emitDeclarationOnly', { stdio: 'inherit' });

console.log('Bundling client bundle for DSH...');
await esbuild.build({
  entryPoints: ['src/client.ts'],
  bundle: true,
  format: 'cjs',
  target: 'es2022',
  outfile: 'lib/client.js',
  external: [
    'react',
    'react/jsx-runtime',
    'react-dom',
    'react-dom/client',
    '@deepseek-ai/cordis',
    '@deepseek-ai/dsh-client-ui-slots',
    '@deepseek-ai/dsh-client-runtime',
    '@deepseek-ai/dsh-client-ui-conversation',
    '@deepseek-ai/dsh-session',
  ],
  banner: {
    js: `window.__ModuleLoader__.load({\n\tid: ${JSON.stringify(pkg.name)},\n\tfactory: (require) => {\n\t\tvar module = { exports: {} };\n\t\tvar exports = module.exports;\n`,
  },
  footer: {
    js: `\n\t\treturn module.exports;\n\t}\n});`,
  },
  sourcemap: true,
});

console.log('Bundling host index for DSH...');
await esbuild.build({
  entryPoints: ['src/index.ts'],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  outfile: 'lib/index.js',
  external: ['@deepseek-ai/cordis'],
  sourcemap: true,
});

console.log('Build complete!');
