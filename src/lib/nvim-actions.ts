import { navigate } from 'astro:transitions/client';
import { prefetch } from 'astro/virtual-modules/prefetch.js';
import { batch, createSignal } from 'solid-js';
import {
  cmd,
  drawerOpen,
  introOn,
  isDrawer,
  opened,
  openDrawer,
  OPENED_KEY,
  PENDING_TIMEOUT,
  readOpened,
  RELAUNCH_KEY,
  setCmd,
  setFlavor,
  setHelpOpen,
  setMode,
  setOpened,
  setPendingKeys,
  setTelescopeOpen,
  telescopeOpen,
  toggleTree,
  treeHidden,
  TREE_HIDDEN_KEY,
} from './nvim-store';

const COLORSCHEME_KEY = 'nvim:colorscheme';
export const COLORSCHEMES = [
  'catppuccin',
  'catppuccin-latte',
  'catppuccin-frappe',
  'catppuccin-macchiato',
  'catppuccin-mocha',
];
const FLAVORS = ['latte', 'frappe', 'macchiato', 'mocha'];

export interface Tab {
  path: string;
  file: string;
  icon: 'astro' | 'mdx' | 'json' | 'checkhealth';
  dir?: string;
}

const MESSAGE_TIMEOUT = 4000;

export const [tabs, setTabs] = createSignal<Tab[]>([]);
export const [currentPath, setCurrentPath] = createSignal('');

export const isTyping = (el: EventTarget | null) =>
  el instanceof Element && (el.matches('input, textarea, select') || (el as HTMLElement).isContentEditable);

export function refreshMode() {
  if (cmd().kind === 'input') return setMode('COMMAND');
  if (isTyping(document.activeElement)) return setMode('INSERT');
  const sel = window.getSelection();
  if (sel && !sel.isCollapsed && sel.toString().trim()) return setMode('VISUAL');
  setMode('NORMAL');
}

let pendingTimer: number | undefined;
export function setPending(keys: string) {
  setPendingKeys(keys);
  window.clearTimeout(pendingTimer);
  if (keys) pendingTimer = window.setTimeout(() => setPending(''), PENDING_TIMEOUT);
}

let msgTimer: number | undefined;
export function hideCmdline() {
  window.clearTimeout(msgTimer);
  setCmd({ kind: 'hidden' });
  refreshMode();
}
export function openCmdline() {
  window.clearTimeout(msgTimer);
  setCmd({ kind: 'input' });
  setMode('COMMAND');
}
export function showMessage(text: string, error = false) {
  setCmd({ kind: 'message', text, error });
  window.clearTimeout(msgTimer);
  msgTimer = window.setTimeout(hideCmdline, MESSAGE_TIMEOUT);
  refreshMode();
}

export const toggleHelp = (force?: boolean) => setHelpOpen((open) => force ?? !open);
export const openTelescope = () => setTelescopeOpen(true);

export function visiblePaths() {
  const known = new Set(tabs().map((t) => t.path));
  const list = opened().filter((p) => known.has(p));
  const current = currentPath();
  return list.includes(current) || !known.has(current) ? list : [...list, current];
}

export function syncBuffers() {
  const path = location.pathname.replace(/\/$/, '') || '/';
  const list = readOpened();
  const onIntro = path === '/' && introOn();
  batch(() => {
    setCurrentPath(path);
    if (onIntro) setOpened(list.filter((p) => p !== '/'));
    else if (tabs().some((t) => t.path === path) && !list.includes(path)) setOpened([...list, path]);
    else setOpened(list);
  });
}

export function keepScroll(el: HTMLElement) {
  let left = 0;
  let top = 0;
  const save = () => {
    left = el.scrollLeft;
    top = el.scrollTop;
  };
  const restore = () => el.scrollTo({ left, top, behavior: 'instant' });
  document.addEventListener('astro:before-swap', save);
  document.addEventListener('astro:after-swap', restore);
  return () => {
    document.removeEventListener('astro:before-swap', save);
    document.removeEventListener('astro:after-swap', restore);
  };
}

export function switchBuffer(dir: 1 | -1) {
  const list = visiblePaths();
  if (list.length < 2) return;
  const i = list.indexOf(currentPath());
  navigate(list[(i + dir + list.length) % list.length]);
}

function neighborOf(path: string) {
  const list = visiblePaths();
  const i = list.indexOf(path);
  return list[i + 1] ?? list[i - 1];
}

export function prefetchClose(path: string) {
  if (path === currentPath()) prefetch(neighborOf(path) ?? '/');
}

export function closeBuffer(path = currentPath()) {
  if (!path || (path === '/' && introOn())) return;
  const neighbor = neighborOf(path);
  const rest = readOpened().filter((p) => p !== path);
  if (neighbor && path !== currentPath()) return setOpened(rest);
  sessionStorage.setItem(OPENED_KEY, JSON.stringify(rest));
  if (!neighbor) sessionStorage.setItem(RELAUNCH_KEY, 'true');
  navigate(neighbor ?? '/');
}

export function focusTree() {
  const open = isDrawer() ? drawerOpen() : !treeHidden();
  if (!open) toggleTree();
  (
    document.querySelector<HTMLAnchorElement>('.tree-file.tree-active') ??
    document.querySelector<HTMLAnchorElement>('.tree-file')
  )?.focus();
}

function fuzzyOpen(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    showMessage('E471: Argument required', true);
    return;
  }
  const scored = tabs()
    .map((tab) => {
      const file = (tab.dir ? `${tab.dir}/${tab.file}` : tab.file).toLowerCase();
      const path = tab.path.toLowerCase();
      const stem = file.replace(/\.[a-z]+$/, '');
      let score = 0;
      if (stem === needle) score = 5;
      else if (file.startsWith(needle)) score = 4;
      else if (path.startsWith(`/${needle}`)) score = 3;
      else if (file.includes(needle) || path.includes(needle)) score = 2;
      else {
        let i = 0;
        for (const ch of file) if (ch === needle[i]) i += 1;
        if (i === needle.length) score = 1;
      }
      return { tab, score, length: file.length };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.length - b.length);
  const best = scored[0]?.tab;
  if (!best) {
    showMessage(`E345: Can't find file "${query.trim()}" in path`, true);
    return;
  }
  hideCmdline();
  navigate(best.path);
}

function colorscheme(name: string) {
  const html = document.documentElement;
  if (!name) return showMessage(`catppuccin-${FLAVORS.find((f) => html.classList.contains(f)) ?? 'macchiato'}`);
  if (!COLORSCHEMES.includes(name)) return showMessage(`E185: Cannot find color scheme '${name}'`, true);
  const flavor = name === 'catppuccin' ? 'macchiato' : name.slice('catppuccin-'.length);
  html.classList.remove(...FLAVORS);
  html.classList.add(flavor);
  setFlavor(flavor);
  try {
    if (flavor === 'macchiato') localStorage.removeItem(COLORSCHEME_KEY);
    else localStorage.setItem(COLORSCHEME_KEY, flavor);
  } catch {}
  hideCmdline();
}

export function runCommand(raw: string) {
  const line = raw.trim();
  const [command = '', ...rest] = line.split(/\s+/);
  const arg = rest.join(' ');
  switch (command) {
    case '':
      hideCmdline();
      break;
    case 'q':
    case 'quit':
    case 'q!':
    case 'wq':
    case 'x':
    case 'bd':
    case 'bdelete':
      hideCmdline();
      closeBuffer();
      break;
    case 'qa':
    case 'qa!':
    case 'qall':
    case 'wqa':
      sessionStorage.removeItem(OPENED_KEY);
      sessionStorage.setItem(RELAUNCH_KEY, 'true');
      sessionStorage.setItem(TREE_HIDDEN_KEY, 'true');
      if (drawerOpen()) openDrawer(false);
      hideCmdline();
      navigate('/');
      break;
    case 'w':
    case 'write':
      showMessage("E45: 'readonly' option is set (add ! to override)", true);
      break;
    case 'w!':
      showMessage('"portfolio" is read-only, nothing written', true);
      break;
    case 'e':
    case 'edit':
    case 'find':
      fuzzyOpen(arg);
      break;
    case 'bn':
    case 'bnext':
      hideCmdline();
      switchBuffer(1);
      break;
    case 'bp':
    case 'bprev':
    case 'bprevious':
      hideCmdline();
      switchBuffer(-1);
      break;
    case 'h':
    case 'help':
      hideCmdline();
      toggleHelp(true);
      break;
    case 'Telescope':
    case 'Tel':
      hideCmdline();
      if (!telescopeOpen()) openTelescope();
      break;
    case 'NvimTreeToggle':
    case 'Ex':
    case 'Explore':
      hideCmdline();
      toggleTree();
      break;
    case 'NvimTreeOpen':
    case 'NvimTreeFocus':
      hideCmdline();
      focusTree();
      break;
    case 'che':
    case 'checkh':
    case 'checkhealth':
      hideCmdline();
      navigate('/checkhealth');
      break;
    case 'int':
    case 'intro':
      sessionStorage.setItem(RELAUNCH_KEY, 'true');
      hideCmdline();
      navigate('/');
      break;
    case 'colo':
    case 'color':
    case 'colorscheme':
      colorscheme(arg);
      break;
    case 'noh':
    case 'nohlsearch':
      hideCmdline();
      break;
    default:
      showMessage(`E492: Not an editor command: ${line}`, true);
  }
}
