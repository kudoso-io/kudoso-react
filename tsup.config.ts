import { defineConfig } from 'tsup';
import { readFile, writeFile } from 'node:fs/promises';

// Files that must carry the `'use client'` directive.
const CLIENT_BUNDLES = ['dist/index.js', 'dist/index.cjs'];

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  treeshake: true,
  minify: false,
  sourcemap: true,
  external: ['react', 'react-dom'],
  outExtension: ({ format }) => ({ js: format === 'cjs' ? '.cjs' : '.js' }),
  // The package is client-only (React hooks + effects). esbuild strips
  // module-level directives while bundling, so the `'use client'` directive is
  // prepended to the finished bundles here instead. This keeps the published
  // package importable directly from Next.js Server Components.
  async onSuccess() {
    for (const file of CLIENT_BUNDLES) {
      const code = await readFile(file, 'utf8');
      if (!code.startsWith("'use client'")) {
        await writeFile(file, `'use client';\n${code}`);
      }
    }
  },
});
