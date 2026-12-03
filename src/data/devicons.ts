export const devicons = {
  astro: '',
  mdx: '',
  json: '',
  checkhealth: '󰓙',
} as const;

export type Devicon = keyof typeof devicons;
