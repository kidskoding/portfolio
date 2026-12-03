import { renderMermaidSVG } from 'beautiful-mermaid';

const colors = {
  bg: 'var(--color-nvim-bg-hard)',
  fg: 'var(--color-nvim-fg)',
  line: 'var(--color-nvim-gray)',
  accent: 'var(--color-nvim-orange)',
  muted: 'var(--color-nvim-fg2)',
  surface: 'var(--color-nvim-bg1)',
  border: 'var(--color-nvim-bg3)',
};

const numericKeys = ['padding', 'nodeSpacing', 'layerSpacing', 'edgeNodeSpacing'];
const alignments = ['BALANCED', 'LEFTUP', 'RIGHTUP', 'LEFTDOWN', 'RIGHTDOWN'];

function layoutFromMeta(meta) {
  const layout = {};
  for (const [, key, value] of (meta ?? '').matchAll(/(\w+)=(\w+)/g)) {
    if (numericKeys.includes(key) && /^\d+$/.test(value)) layout[key] = Number(value);
    if (key === 'alignment' && alignments.includes(value)) layout.alignment = value;
  }
  return layout;
}

export const mermaidPlugin = {
  name: 'mermaid',
  code(node, ctx) {
    if (node.lang !== 'mermaid') return;

    const svg = renderMermaidSVG(node.value, {
      ...colors,
      font: 'JetBrains Mono',
      transparent: true,
      padding: 16,
      ...layoutFromMeta(node.meta),
    })
      .replace(/<style>[\s\S]*?<\/style>/, '')
      .replace(/\s*\n\s*/g, ' ');

    ctx.replaceNode(node, { rawHtml: `<figure class="mermaid-diagram">${svg}</figure>` });
  },
};
