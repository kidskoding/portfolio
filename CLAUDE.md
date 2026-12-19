# CLAUDE.md — Portfolio

Personal portfolio site for Anirudh Konidala. Built with Astro, Tailwind CSS v4, GSAP, MDX, and SolidJS (islands). Font: self-hosted JetBrains Mono.

## Commands

```sh
bun run dev       # dev server at localhost:4321; restart it after editing astro.config.mjs (the auto-restart drops MDX compilation: every .mdx page 500s with "Failed to parse source for import analysis")
bun run build     # production build to ./dist/
bun run preview   # preview production build
bun run check     # astro check (type check; needs TypeScript 6.x, TS 7 lacks the API)
bun run format    # prettier --write . (format:check in CI)

nix develop       # dev shell with bun (flake.nix); .envrc (`use flake`) loads it via direnv
nix run           # bun install --frozen-lockfile + bun run dev; also .#build, .#preview
nix fmt           # alejandra on the Nix files
```

## Project Structure

```
src/
├── assets/           # Images and static assets
├── components/
│   ├── NvimChrome.astro        # Neovim-style shell: server-rendered titlebar, winbar and editor slot; mounts the nvim/ islands and holds their (global) CSS
│   ├── nvim/                   # Solid islands for the shell: Bufferline, Explorer (tree + drawer), TreeTrigger, ColorschemeMenu (titlebar flavor picker), Statusline, Cmdline (+ completion popup), Help, VimLayer (renderless key layer and card cursor)
│   ├── islands/                # Renderless/page islands: IntroGate (clears the home intro), ProjectNavKeys ([[ ]] -), GlowCards (one delegated .glow-card listener, in Layout), ProjectsGallery (tabs, filter, tile cursor; tiles come in as named slots)
│   ├── Telescope.astro         # Fuzzy-finder overlay for pages, blog posts, and projects
│   ├── TelescopePalette.tsx    # Solid island Telescope.astro mounts (client:load + transition:persist); owns the ctrl+k listener; open state is `telescopeOpen` in lib/nvim-store.ts, which the leader keys and other islands read
│   ├── NvimIntro.astro         # Home hero styled as Neovim's :intro splash; rows run commands via data-nvim-cmd
│   ├── GitLog.astro            # Career milestones rendered as `git log` (data/milestones.ts)
│   ├── ExperienceCard.astro    # Work experience timeline card
│   ├── EducationCard.astro     # Education timeline card
│   ├── ExperienceSection.astro # Resume page section (work + education timelines)
│   ├── ProjectCard.astro       # Gallery tile linking to /projects/<slug>
│   ├── CertCard.astro          # Certificate card, uses IssuerLogo.astro
│   ├── TweetEmbed.astro        # Twitter/X embed for blog posts
│   ├── VimMode.astro           # Inline lualine-style mode chip for blog prose (<VimMode mode="normal" />)
│   ├── charts/Chart.astro      # Chart.js figure for blog posts (kind: hbar | dumbbell | scatter | simulator); MDX imports this, it mounts charts/ChartFigure.tsx, drawn by lib/charts.ts
│   ├── diagrams/               # Hand-drawn SVG figures for blog posts (box-and-arrow, Vimjoyer style): outlined boxes on bg-hard, gray edges, one accent color per role; shared .diagram* classes in global.css, colors via fill-/stroke-nvim-* utilities so they follow the colorscheme
│   ├── Navigation.astro        # Top nav + sidebar (unused: nothing imports it)
│   └── SkillCard.astro
├── content/
│   ├── blog/         # MDX blog posts
│   └── projects/     # MDX case study per project; frontmatter drives the gallery tile
├── data/
│   ├── experience.ts   # Work experience entries
│   ├── education.ts    # Education entries
│   ├── language-colors.ts # GitHub language hex per language (fixed colors, never themed)
│   ├── devicons.ts     # nvim-web-devicons glyphs for file icons (tree, tabs, statusline, Telescope)
│   ├── project-sort.ts # Shared gallery and case-study ordering
│   ├── certificates.ts # Certificates; `files` holds the certificate's own file (at most one, served from public/certs/, shown as View Certificate), `courses` the sub-course certificates of a professional certificate, shown in CertCard.astro as linked boxes on a tree line. certificates.astro groups Meta and Anthropic cards under plain (non-collapsible) issuer headers
│   └── milestones.ts   # Career milestones shown by GitLog.astro
├── lib/
│   ├── charts.ts     # Chart.js setup + per-kind config builders; colors are names resolved from --color-nvim-* at runtime, so charts follow the theme. Reads the DOM at import, so ChartFigure imports it inside onMount
│   ├── nvim-store.ts # Solid signals the shell islands share (mode, pending keys, cmdline, help, telescope, tree, opened buffers) + sessionStorage keys; module-level, so state survives soft navigation while islands remount
│   ├── nvim-actions.ts # Ex commands (runCommand), buffer switching/closing, :e fuzzy open, mode refresh
│   ├── mermaid.mjs   # Sätteri mdast plugin: ```mermaid fences → inline SVG at build time (beautiful-mermaid)
│   ├── nix-snippet.mjs # Shiki transformer: a ```nix fence whose first non-comment line is a binding (`a.b = …`) is tokenized as if inside `{`, so snippet keys color like the full file instead of falling into invalid scopes
│   └── shell-prompt.mjs # Shiki transformer: `$ `/`PS> ` lines in shell and ansi fences colored like fish (sh-* classes in global.css)
├── layouts/
│   ├── Layout.astro  # Root HTML shell, global GSAP animation
│   └── BlogLayout.astro
├── pages/
│   ├── index.astro    # Home: NvimIntro splash on launch, cleared by the first action to reveal photo card and GitLog
│   ├── about.astro
│   ├── experience.astro   # Resume page (routed at /experience)
│   ├── projects.astro     # Gallery tabs, filter, and vim keys
│   ├── projects/[...id].astro # Project case-study page
│   ├── skills.astro
│   ├── certificates.astro
│   ├── contact.astro
│   ├── package-json.astro # Renders the real package.json (imported at build time) as a JSON buffer (/package-json)
│   ├── rss.xml.ts         # RSS feed of non-draft blog posts; full post HTML rendered with the container API, root-relative src/href made absolute
│   ├── credits.astro      # Credits and license (routed at /credits; /license redirects here): reuse cards (code MIT (LICENSE), writing CC BY 4.0 (LICENSE-CONTENT), photos all rights reserved), then credit cards grouped Built with / Design / Inspired by; logos live in src/assets/credits/ (named after the GitHub org) and load via import.meta.glob; add a card when you add a library, font or icon set
│   ├── checkhealth.astro  # Colophon (font, theme, inspiration, stack) styled as nvim's :checkhealth report; opens as the health:// scratch buffer, not in the explorer; versions read from package.json
│   └── blog/
└── styles/
    └── global.css

patches/              # bun patchedDependencies; beautiful-mermaid measures labels as monospace (0.6em/char, JetBrains Mono's advance width) so label text fits its boxes, and takes edgeNodeSpacing/alignment options. Edit with `bun patch beautiful-mermaid` then `bun patch --commit`, and drop the `.bun-tag-*` hunk it adds
LICENSE               # MIT, for the code (kept verbatim so GitHub detects it)
LICENSE-CONTENT       # CC BY 4.0 legal code, for blog posts and project write-ups (verbatim, same reason)
flake.nix             # Nix dev shell + `nix run` apps wrapping bun scripts
.github/workflows/ci.yml # GitHub Actions: format, alejandra, astro check, build. Vercel Git integration deploys (master to production, PRs to previews)
.github/dependabot.yml # weekly grouped PR bumping GitHub Actions versions (actions only, not npm)
vendor/gruvbox/       # ellisonleao/gruvbox.nvim git subtree from the old gruvbox theme (not built, no longer the palette source)
```

## Key Conventions

### Adding work experience
Edit `src/data/experience.ts`. Each entry has a `company`, `companyLogo`, date range, and one or more `roles`. Duration is auto-calculated via `calculateDuration()`. A company with 2+ roles stacks them on a gray dot timeline.

### Adding education
Edit `src/data/education.ts`. `startDate` is optional — if omitted, the card shows only `endDate`.

### Adding blog posts
Add `src/content/blog/<slug>/index.mdx` or use `/blog-post`. Any prose change to a post, even one new sentence or caption, ends by invoking the `humanizer` skill on the post file, then `bun run build` (the finish steps in `/blog-post`'s `SKILL.md`). Screenshots and other post assets go in `src/content/blog/<slug>/screenshots/` (or beside `index.mdx`) and are referenced with relative paths from the MDX. Frontmatter fields: `title`, `pubDate`, and optional `description`, `updatedDate`, `coverImage` (URL under `public/blog/`), `coverCaption` (gray line under the cover), `coverCaptionLink` (`{ text, href }`: links that phrase of the caption, e.g. the photo source), `draft`, `pinned` (sorts the post to the top of `/blog`, with a yellow pin icon and `pinned` label after the date in its byline; RSS and the explorer keep date order), `titleLink` (`{ text, href }`: links that phrase in the post's h1 only; titles are otherwise plain text) (no `tags`; unknown keys are silently stripped). `draft: true` posts and projects show on the dev server (`import.meta.env.DEV || !data.draft` in every `getCollection` filter) but are left out of `bun run build`, so production, `/blog` and the RSS feed never include them; keep that check in any new `getCollection` call. Dates are formatted with `timeZone: 'UTC'` (a bare `2026-10-16` parses as UTC midnight and would show a day early locally). Diagrams: for a figure that should look designed, write an SVG component in `src/components/diagrams/` and import it in the MDX (the NixOS post's figures); a ```` ```mermaid ```` fence renders to a catppuccin SVG at build time, and its meta can tune the layout (```` ```mermaid edgeNodeSpacing=28 alignment=RIGHTDOWN padding=24 ````: also `nodeSpacing`, `layerSpacing`; keep the SVG under about 744px wide so it isn't scaled down); ASCII in ```` ```text ```` fences still works. Code blocks have their own margin, so never add `<br />` after them. Figures, tables and code listings get numbered captions underneath (`<p class="text-sm text-nvim-gray -mt-4 text-center"><strong>Table 1.1:</strong> …</p>`), one counter per type in reading order. An illustrative mockup that recreates something from the story (the notes-app list in `daily-driving-nixos`: plain HTML with `nvim-*` token classes) gets no caption; the sentence before introduces it. A listing captions only the code (The Rust Book's style); the command output after it gets a plain lead-in ("Here's the error:") and no number. Listing captions use `-mt-2`, because code blocks have a 1rem bottom margin where tables, images and diagrams have 1.5rem. Numbered lists show their numbers (`[&_ol]:list-decimal` in `src/pages/blog/[...id].astro`, with `pl-[4ch]` so two-digit markers line up with the heading above). A post that cites with `<sup>[N](#references)</sup>` ends with a numbered `## References` list in first-citation order, so [N] is item N; posts without footnotes use bullets. Tables: first-column links never wrap and, from 768px up, last-column inline code stays on one line (`global.css`); every inline code chip clones its padding across wrapped lines. Command output goes in ```` ```ansi ```` fences (plain text, plus the real ANSI escapes the tool prints, e.g. pacman's blue `::`), never `sh`, which colors output as code. Terminal samples in `sh`/`bash` fences prefix each command line with `$ ` (`PS> ` in `powershell` fences); comments, `\` continuation lines and output get no prompt. `src/lib/shell-prompt.mjs` colors those lines like the author's fish shell: prompt bold green (starship's `▶`), options and quotes green, command blue, arguments flamingo (`fish_color_param`), `&&`/`||` pink, `|`/`;` peach, comments overlay1; these are catppuccin/fish's macchiato colors, checked with `fish_indent --ansi`. For `why-i-use-neovim-with-ai`, keep shots in sync with nvimforge UI (catppuccin macchiato, lualine Terminal pink `#f5bde6`, Claude panel, lazygit, splash, etc.) and mirror every PNG into both `public/blog/why-i-use-neovim-with-ai/` and `src/content/blog/why-i-use-neovim-with-ai/screenshots/`.

Markdown and MDX run on Astro 7's default Sätteri processor, so remark/rehype plugins (`markdown.remarkPlugins`, `mdx({ remarkPlugins })`) are rejected or ignored; extend the pipeline with `satteri({ mdastPlugins, hastPlugins })` in `astro.config.mjs` (see `src/lib/mermaid.mjs`). Raw HTML a plugin emits gets smart punctuation (`--` → `–`, curly quotes), so keep CSS out of it.

Technical posts should read dense and demo-led (No Boilerplate / Vimjoyer energy): show the edit or config first, cut throat-clearing, put installs in an appendix, teach keys at the point of use. Keep flowing sentences — density is not staccato slogan headings.

### Adding projects
Add an `.mdx` file to `src/content/projects/` or use `/add-project`. Frontmatter fields: `title`, `description`, `category` (`project` | `hackathon` | `agentic`), `repo`, `language`, `stack`, `date`, and optional `cover`, `event`, `placement`, `order`, and `draft`. Tiles sort by `order` then newest `date`. A project with a cover lives at `src/content/projects/<slug>/index.mdx` with `cover.png` beside it. Projects open as `<slug>.mdx` buffers and appear in the explorer and Telescope automatically.

### Colors
Catppuccin Macchiato palette by role, like a colorscheme. `<html class="macchiato">` pins macchiato whatever the OS theme; `:colorscheme` (or the titlebar flavor button, `nvim/ColorschemeMenu.tsx`, whose rows set each flavor class on themselves to preview its palette) swaps that class for `latte`, `frappe` or `mocha` (the package's flavor classes), and an `is:inline` script in `Layout.astro` reapplies the stored choice before paint and after every soft navigation (the swap resets `<html>` attributes). Code blocks follow it too: Shiki renders all four catppuccin themes (`codeThemes` in `astro.config.mjs`, macchiato inline, the rest as `--shiki-<flavor>` variables that `global.css` swaps in under `html.<flavor>`, skipping the `sh-*` shell spans). Charts pick up a new flavor on their next mount. The palette comes from `@catppuccin/tailwindcss` (`--catppuccin-color-*`), mapped onto the role tokens `--color-nvim-*` in `global.css` (bg = base, bg-hard = mantle, bg1-3 = surface0-2, fg3 = overlay0, orange and yellow-dim = peach, aqua = teal, purple = mauve, plus pink and flamingo); keep the old token names. Page h1 uses `gradient-text`, now solid lavender (the name is historical; it was a lavender-to-peach fade); section titles, card titles and eyebrow labels green; dates aqua on blog and projects; on experience/education cards only the icons take color (calendar aqua, location pin orange) and the date and location text stay muted; links blue, aqua on hover (the blog byline name too: underlined on post pages, plain blue in the list, where the whole card is the link); tags yellow; blog and project prose follows catppuccin's style guide (`docs/style-guide.md`: links Blue, Red only for errors) and, where it is silent, catppuccin/nvim's Markdown highlights: `##` peach, `###` yellow, `####` green, bold and italic mauve (not red: red reads as an error), inline code green (the guide's string color) on bg-hard, links blue (aqua on hover), list bullets teal, blockquotes pink; code blocks use Shiki's catppuccin themes, macchiato by default (`astro.config.mjs`; diff deletions overridden to each flavor's red, `#ed8796` in macchiato, and italics stripped so code stays upright); mermaid diagrams on bg-hard: subgraph titles green, edge labels yellow, node borders yellow-dim, arrowheads orange, lines gray, text fg (`global.css` overrides on `.mermaid-diagram`); event badges orange; placement badges purple; prompts red; separators, icons and hints gray/fg3; cursor and active tab yellow, timeline dot lavender; statusline mode follows catppuccin's lualine (NORMAL blue, INSERT green, VISUAL mauve, COMMAND peach); the home intro copies nvim's own intro under catppuccin macchiato (logo pink first column then green, header green, `:` and commands flamingo, `<Enter>` and separators overlay0/fg3). Use `text-nvim-*` utilities, never raw hex. Fixed colors (GitHub language colors, brand icons, company logos, file-type icons use their nvim-web-devicons default via `--color-devicon-*` tokens in `global.css`) stay unchanged.

### Keyboard layer
The vim layer (`nvim/VimLayer.tsx`, state in `lib/nvim-store.ts`, commands in `lib/nvim-actions.ts`) binds site-wide keys: `j`/`k`/arrows scroll the editor pane, `ctrl+d`/`ctrl+u`, `gg`/`G`, `]b`/`[b` switch buffers, `space e` toggles the tree (same as the `☰ Explorer` titlebar button: a drawer at 760px and below, the sidebar column above), `space space`, `space ff` or `ctrl+k` opens Telescope (centered, about 70% x 65% of the window, capped at 820x600), `space bd` closes the buffer, `:` opens a command line (`:q`, `:e <file>`, `:bn`, `:bp`, `:help`, `:checkhealth` (opens `/checkhealth`), `:NvimTreeFocus`, which opens the tree if closed and focuses it, never hiding it; the intro's `☰ Explorer` chip runs `:NvimTreeToggle`, so a second click closes it; the sidebar is labelled Explorer after snacks.nvim's explorer (the author's real config), and `:NvimTreeFocus`/`:NvimTreeToggle` stay as aliases left out of the completion popup; `:checkhealth`; `:intro`, which shows the splash again without closing buffers; `:colorscheme` (`:colo`), which takes catppuccin.nvim's names `catppuccin` (the default, macchiato) and `catppuccin-latte`/`-frappe`/`-macchiato`/`-mocha`, echoes the current one with no name, completes the names after a space (a `COMMANDS` entry's `args`), and keeps the choice in localStorage `nvim:colorscheme`), `?` opens the help sheet. The command line has nvim's completion popup (`wildoptions=pum`, `Pmenu`/`PmenuSel` colors): it lists the `COMMANDS` array in `nvim/Cmdline.tsx` as soon as `:` opens, filters by prefix, `Tab`/`Shift+Tab`/arrows/`ctrl+n`/`ctrl+p` cycle (past either end returns to the typed text), and clicking an item runs it (`edit` fills `edit ` and waits for a file). Add new ex commands to both `runCommand` (`lib/nvim-actions.ts`) and `COMMANDS` (`nvim/Cmdline.tsx`). The `cmdheight=1` row (`.nvim-cmdline-row`) always shows under the statusline and opens `:` on click; only the inner `#nvim-cmdline` toggles `hidden`, because Tailwind preflight's layered `[hidden] { display: none !important }` can't be overridden from component CSS. A page can claim keys with `data-vim-layer="grid"` on its `<main>` (projects gallery does). Cards marked `data-vim-item` turn `h`/`j`/`k`/`l` into a card cursor (`Enter` opens, `gg`/`G` jump); the cursor carries the `.vim-cursor` class, which the `hover` variant in `global.css` treats like a real hover. The home intro behaves like nvim's: it shows only on launch, meaning a fresh document load of `/` with no `nvim:launched` sessionStorage key (a reload clears it), or after `:qa` or closing the last buffer (they set `nvim:relaunch`; `:qa` also closes the tree by setting `nvim:tree-hidden`, like quitting nvim closes the explorer). Any page load sets `nvim:launched`, so soft navigation to `/` (tree, `:e index.astro`) opens the buffer directly. A key press clears the intro, except leader mappings (`space e`, `space space`, `space ff`, `space bd`), which run without clearing it; scrolling and clicking do nothing, like an empty nvim buffer. While it shows, `html[data-intro='on']` turns the index tab, titlebar and statusline into a `[No Name]` buffer (SVG file icon in `--color-devicon-default`) and hides the winbar and file info; `[No Name]` has no close button and `:q`/`:bd`/`space bd` leave it open. `[No Name]` is not recorded as an opened buffer: opening a file from it replaces it (like `:e` from an untouched nvim launch), and only a key press that clears the intro records `/` in `nvim:opened-buffers`. Closing the last buffer keeps its tab in place until the swap to `[No Name]`, so the bufferline never empties. On touch screens (`hover: none`) the intro rows read `tap :cmd` without `<Enter>`, and the `:help` row is hidden. Every tab can be closed; there are no pinned tabs. Any element with `data-nvim-cmd="<command>"` runs that command on click, the same as typing it after `:` (the home intro rows use this). Every key has a mouse equivalent. Statusline mode reflects NORMAL / INSERT / VISUAL / COMMAND.

### Adding a page
New routes need an entry in the `buffers` list in `src/components/NvimChrome.astro` so the tab and explorer entry show up, and in the `pages` list in `Telescope.astro` for the finder. Blog posts and `/package-json` become tabs automatically.

### Animations
All `[data-animate]` elements are animated on page load via GSAP in `Layout.astro` — staggered fade+slide-in (`opacity: 0 → 1`, `y: 40 → 0`, `scale: 0.98 → 1`). Every page uses it, including blog posts and project case studies (back link + article), so loading feels the same everywhere; mark new page content with `data-animate` and don't add other load animations. Do not add scroll-triggered animations; page-entry only. Never put `transition-all` (or a transform/opacity transition) on a `[data-animate]` element: every GSAP frame restarts the CSS transition and the entry stutters. Use `transition-colors` or move the transition to a child. On soft navigation `astro:before-swap` sets `html[data-entering]`, which holds `[data-animate]` at opacity 0 from the swap until GSAP starts at `astro:page-load`; without it the view-transition snapshot shows the new page fully visible, then it blinks to 0 and fades back in. Under `prefers-reduced-motion: reduce`, `initAnimations` skips GSAP and shows every `[data-animate]` element at once, so headless Chromium with `--force-prefers-reduced-motion` screenshots pages fully drawn.

### Font and file icons
The whole site uses JetBrains Mono 2.304, self-hosted in `public/fonts/` as variable woff2 (wght 100-800, upright and italic; `JetBrainsMono-OFL.txt` beside them). The files are latin, latin-ext, symbols and symbols2 subsets cut with `pyftsubset --flavor=woff2 --layout-features='*'` from the variable TTFs in the official JetBrains Mono release zip (keeps the ligature tables, but `html` sets `font-variant-ligatures: none`, so `-->`, `=>` and `!=` render as typed, in code and prose alike; keep it off), each `@font-face` in `global.css` carrying its subset's `unicode-range` so only the needed files load. symbols2 holds box drawing (U+2500-259F). File icons use the real nvim-web-devicons glyph from `src/data/devicons.ts`, rendered from `jetbrains-nerd-icons.woff2` (JetBrains Mono Nerd Font Propo subset: glyphs scaled to JetBrains Mono's metrics, full size rather than squeezed into one cell; `jetbrains-nerd-OFL.txt` beside it), and color from the `--color-devicon-*` tokens. A new icon glyph outside that subset falls back to `ui-monospace`: re-subset `JetBrainsMonoNerdFontPropo-Regular.ttf` from the Nerd Fonts `JetBrainsMono.tar.xz` release with `pyftsubset --flavor=woff2 --unicodes=...`, passing the existing subset's codepoints plus the new one (fontTools isn't installed system-wide: `nix-shell -p "python3.withPackages (ps: [ ps.fonttools ps.brotli ])"`). Type scale in `global.css`: `text-base` 16px (body), `text-sm` 14px (chrome + secondary), up to `text-5xl` 42px (page heroes). Hardcoded chrome sizes use `var(--text-sm)` / `var(--text-base)` so they track the scale.

### No code comments
Don't write comments in code: TypeScript, TSX, `.mjs`, CSS, and Astro files, including template comments (`<!-- -->`, `{/* */}`) and `astro.config.mjs`. Name things so the code reads on its own, and put the reasoning behind a non-obvious choice in the commit message or in this file. The only exceptions are directives the tooling reads, such as `// @ts-check` in `astro.config.mjs`. When a parameter needs a type in a checked `.mjs` file, give it a default value rather than a JSDoc comment.

### Formatting and CI
Prettier (`.prettierrc.json`, with `prettier-plugin-astro`): 2-space indent, single quotes, 120 columns. `src/content/` and Markdown files are ignored so prose stays as written. Nix files use alejandra. CI on GitHub Actions (`.github/workflows/ci.yml`) fails on unformatted code, `astro check` errors or a broken build; run `bun run format` and `bun run check` before pushing.

### Versioning
`version` in `package.json` is the site's version; `NvimIntro.astro` imports it for the home splash, and each release gets an annotated `vX.Y.Z` tag. History: v1 was the February 2026 launch, v2 the Neovim shell redesign (2026-04-25). Before any push to `master`, look at the commits it carries (`git log origin/master..HEAD`) and bump once, at the highest level any of them earns: major for a full redesign or a new shell, minor for a `feat` (a new page, feature or ex command), patch for a site `fix`, `style` or `perf`. Blog posts, project write-ups, `docs`, `chore`, `ci`, and `fix` commits that only edit post content get no bump. A minor bump resets patch to 0, a major resets both. Release steps: edit `package.json`, commit `chore: release vX.Y.Z`, `git tag -a vX.Y.Z -m vX.Y.Z`, then `git push origin master vX.Y.Z`. Never retag or move a tag that is already pushed.

### SolidJS islands
`@astrojs/solid-js` is the only UI framework (`integrations: [mdx(), solidJs()]`; `tsconfig.json` sets `jsxImportSource: "solid-js"`, so all `.tsx` is Solid). Pages and static components stay `.astro`; every interactive script is a Solid island (`client:load`), and pages keep only the `is:inline` pre-paint intro check (`index.astro`), the pre-paint colorscheme script (`Layout.astro`), the GSAP entry (`Layout.astro`, it must start at `astro:page-load`, outside the view-transition callback) and the Twitter widget loader. Islands remount on soft navigation unless they carry `transition:persist` (only Telescope does), so cross-page state goes in `lib/nvim-store.ts`, never in an island. Solid-rendered elements don't get Astro's `data-astro-cid-*` attribute, so CSS for them must be `<style is:global>` (NvimChrome, projects tabs, charts); island output must match the old markup exactly (classes, attributes, order), and an island that must sit directly under a `>` selector renders the parent too (Cmdline renders `.nvim-cmdline-row`). Content that needs Astro (images via `astro:assets`) passes into an island as named slots: `<Fragment slot="panel-projects">` arrives as the `panelProjects` prop. A module that touches the DOM at import (`lib/charts.ts`) is imported inside `onMount`, or the build fails. `rss.xml.ts` renders posts with the container API, so it loads the Solid container renderer next to MDX's. `astro add` installs with npm: run `bun install` afterwards and delete `package-lock.json`, or CI's `bun install --frozen-lockfile` fails.

### Styling
Tailwind CSS v4. Design tokens (colors, spacing) are defined as CSS variables in `global.css`. Use semantic token names like `text-text-primary`, `bg-bg-card`, `border-border-default`, `text-accent`.

### Skills used with Claude Code
- `/add-experience` skill — appends a new entry to `src/data/experience.ts`
- `/add-project` skill — fetches GitHub repo metadata and scaffolds `src/content/projects/<slug>.mdx`
- `/add-role` skill — adds a new role to an existing company entry in `src/data/experience.ts`
- `/blog-post` skill — technical editor for developer posts: extract → thesis candidates → narrative → visual plan → draft → edit, plus critique mode, DEV.to import, and news analysis. Portfolio specifics (frontmatter, build check, rendering limits) are in its `portfolio.md`
- `/update-claude-md` skill — audits and updates CLAUDE.md when project structure or conventions change; auto-triggered on every prompt via hook
- `/commit`, `/modular-commits`, `/creating-pull-requests`, `/diagnosing-bugs`, `/frontend-design` — general workflow skills

`blog-post`, `update-claude-md` and the general workflow skills are copies of global skills from `~/anikonistack/skills/` (frontend-design from the Anthropic plugin), kept in `.claude/cloud-skills/` for Claude Code cloud sessions, which clone the repo and have no `~/.claude`. A `SessionStart` hook in `.claude/settings.json` copies them into `~/.claude/skills/` only when `CLAUDE_CODE_REMOTE=true`; they stay out of `.claude/skills/` so local sessions don't list each skill twice. They are real files, not symlinks: a symlink to a home path is dangling in the clone. When the global copy changes, re-copy it with `cp -rL ~/.claude/skills/<name> .claude/cloud-skills/`.
