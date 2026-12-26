// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import catppuccinLatte from '@shikijs/themes/catppuccin-latte';
import catppuccinFrappe from '@shikijs/themes/catppuccin-frappe';
import catppuccinMacchiato from '@shikijs/themes/catppuccin-macchiato';
import catppuccinMocha from '@shikijs/themes/catppuccin-mocha';
import { satteri } from '@astrojs/markdown-satteri';
import { mermaidPlugin } from './src/lib/mermaid.mjs';
import { shellPrompt } from './src/lib/shell-prompt.mjs';
import { nixSnippet } from './src/lib/nix-snippet.mjs';

import solidJs from '@astrojs/solid-js';

const tweak = (theme = catppuccinMacchiato, red = '') => ({
  ...theme,
  tokenColors: theme.tokenColors?.map((rule) => {
    const settings = { ...rule.settings };
    if (rule.scope === 'markup.deleted') settings.foreground = red;
    if (settings.fontStyle?.includes('italic')) settings.fontStyle = settings.fontStyle.replace('italic', '').trim();
    return { ...rule, settings };
  }),
});

const codeThemes = {
  latte: tweak(catppuccinLatte, '#d20f39'),
  frappe: tweak(catppuccinFrappe, '#e78284'),
  macchiato: tweak(catppuccinMacchiato, '#ed8796'),
  mocha: tweak(catppuccinMocha, '#f38ba8'),
};

export default defineConfig({
  site: 'https://www.anirudhkonidala.dev',
  redirects: {
    '/blog/vscode-to-neovim': '/blog/why-i-use-neovim-with-ai',
    '/license': '/credits',
    '/about': '/',
    '/experience': '/resume',
    '/projects/anikonistack': '/projects/dotagents',
  },
  integrations: [mdx(), solidJs()],
  markdown: {
    processor: satteri({ mdastPlugins: [mermaidPlugin] }),
    shikiConfig: { themes: codeThemes, defaultColor: 'macchiato', transformers: [shellPrompt(), nixSnippet()] },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
