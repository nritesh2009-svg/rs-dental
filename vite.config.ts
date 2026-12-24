import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

/**
 * Produces a completely self-contained dist/index.html by inlining generated
 * JS and CSS bundles directly into the HTML so it works both on GitHub Pages
 * and when opened directly via file:// with zero external file dependencies.
 */
function inlineSingleFilePlugin(): Plugin {
  return {
    name: 'inline-single-file-html',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset') {
        return;
      }

      let html = String(htmlAsset.source);
      const jsChunks: string[] = [];
      const cssAssets: string[] = [];

      for (const [fileName, item] of Object.entries(bundle)) {
        if (item.type === 'chunk' && fileName.endsWith('.js')) {
          jsChunks.push(fileName);
          const safeCode = item.code.replace(/<\/script>/gi, '<\\/script>');
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const scriptRegex = new RegExp(
            `<script[^>]*src="(?:\\./|/)?${escaped}"[^>]*></script>`,
            'i'
          );
          if (scriptRegex.test(html)) {
            html = html.replace(
              scriptRegex,
              () => `<script type="module">${safeCode}</script>`
            );
          }
          delete bundle[fileName];
        } else if (item.type === 'asset' && fileName.endsWith('.css')) {
          cssAssets.push(fileName);
          const cssSource = String(item.source).replace(/<\/style>/gi, '<\\/style>');
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkRegex = new RegExp(
            `<link[^>]*href="(?:\\./|/)?${escaped}"[^>]*>`,
            'i'
          );
          if (linkRegex.test(html)) {
            html = html.replace(linkRegex, () => `<style>${cssSource}</style>`);
          }
          delete bundle[fileName];
        }
      }

      // Remove any leftover modulepreload tags pointing to inlined chunks
      html = html.replace(/<link[^>]*rel="modulepreload"[^>]*>/gi, '');

      // Ensure scripts/styles are cleanly present
      htmlAsset.source = html;
      void jsChunks;
      void cssAssets;
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      inlineSingleFilePlugin(),
      // Copies src/assets into dist/ so root-relative URLs still resolve if present.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      assetsInlineLimit: 100_000_000,
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
        },
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
