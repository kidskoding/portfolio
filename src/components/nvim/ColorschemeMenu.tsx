import { createSignal, For, onCleanup, onMount } from 'solid-js';
import { runCommand } from '../../lib/nvim-actions';
import { flavor, setFlavor } from '../../lib/nvim-store';

const FLAVORS = ['latte', 'frappe', 'macchiato', 'mocha'];
const LABELS: Record<string, string> = { latte: 'Latte', frappe: 'Frappé', macchiato: 'Macchiato', mocha: 'Mocha' };

// Titlebar flavor picker: the mouse equivalent of :colorscheme catppuccin-<flavor>
export default function ColorschemeMenu() {
  const [open, setOpen] = createSignal(false);
  let root: HTMLDivElement | undefined;

  onMount(() => {
    setFlavor(FLAVORS.find((f) => document.documentElement.classList.contains(f)) ?? 'macchiato');
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !root?.contains(event.target as Node))
        setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    onCleanup(() => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    });
  });

  return (
    <div class="nvim-scheme" ref={root}>
      <button
        class="nvim-scheme-trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open() ? 'true' : 'false'}
        aria-label={`Color scheme: catppuccin ${LABELS[flavor()]}`}
        title=":colorscheme"
        onClick={() => setOpen(!open())}
      >
        <span class={`scheme-swatch ${flavor()}`} aria-hidden="true" />
        <span class="scheme-name">{flavor()}</span>
      </button>
      <ul class="nvim-scheme-menu" role="menu" aria-label="Color scheme" hidden={!open()}>
        <For each={FLAVORS}>
          {(name) => (
            <li role="none">
              <button
                type="button"
                role="menuitemradio"
                aria-checked={flavor() === name ? 'true' : 'false'}
                onClick={() => {
                  runCommand(`colorscheme catppuccin-${name}`);
                  setOpen(false);
                }}
              >
                {/* The flavor class scopes catppuccin's variables, so each row shows its own palette */}
                <span class={`scheme-chips ${name}`} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                <span>{LABELS[name]}</span>
              </button>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}
