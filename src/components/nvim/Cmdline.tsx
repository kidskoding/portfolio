import { createEffect, createSignal, For, on } from 'solid-js';
import { COLORSCHEMES, hideCmdline, openCmdline, runCommand } from '../../lib/nvim-actions';
import { cmd } from '../../lib/nvim-store';

type Item = { name: string; takesArg?: boolean; args?: string[]; label?: string };
const COMMANDS: Item[] = [
  { name: 'bdelete' },
  { name: 'bnext' },
  { name: 'bprevious' },
  { name: 'checkhealth' },
  { name: 'colorscheme', takesArg: true, args: COLORSCHEMES },
  { name: 'edit', takesArg: true },
  { name: 'help' },
  { name: 'intro' },
  { name: 'nohlsearch' },
  { name: 'qall' },
  { name: 'quit' },
  { name: 'write' },
  { name: 'Telescope' },
];

export default function Cmdline() {
  let input: HTMLInputElement | undefined;
  let pum: HTMLUListElement | undefined;
  const [typed, setTyped] = createSignal('');
  const [index, setIndex] = createSignal(-1);
  const [matches, setMatches] = createSignal<Item[]>([]);
  const [cycled, setCycled] = createSignal(false);

  function hidePum() {
    setMatches([]);
    setIndex(-1);
    setCycled(false);
  }
  function renderPum() {
    if (!input) return;
    setTyped(input.value);
    setIndex(-1);
    setCycled(false);
    const needle = input.value.toLowerCase();
    const withArg = input.value.match(/^(\S+)\s+(\S*)$/);
    if (withArg) {
      const [, typedCmd, partial] = withArg;
      const command = COMMANDS.find(({ name, args }) => args && typedCmd.length >= 4 && name.startsWith(typedCmd));
      setMatches(
        (command?.args ?? [])
          .filter((arg) => arg.startsWith(partial))
          .map((arg) => ({ name: `${typedCmd} ${arg}`, label: arg })),
      );
      return;
    }
    setMatches(/\s/.test(input.value) ? [] : COMMANDS.filter(({ name }) => name.toLowerCase().startsWith(needle)));
  }
  function selectPum(next: number) {
    const list = matches();
    if (!input || !list.length) return;
    const span = list.length + 1;
    const i = ((((next + 1) % span) + span) % span) - 1;
    setIndex(i);
    setCycled(true);
    input.value = i === -1 ? typed() : list[i].name;
    pum?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }
  function pickPum(i: number) {
    const match = matches()[i];
    if (!input || !match) return;
    if (!match.takesArg) return runCommand(match.name);
    input.value = `${match.name} `;
    input.focus();
    renderPum();
  }

  createEffect(
    on(
      () => cmd().kind,
      (kind) => {
        if (!input) return;
        if (kind === 'input') {
          input.value = '';
          input.focus();
          renderPum();
          return;
        }
        hidePum();
        if (document.activeElement === input) input.blur();
      },
      { defer: true },
    ),
  );

  function onKeyDown(event: KeyboardEvent) {
    const next = event.key === 'Tab' || event.key === 'ArrowDown' || (event.ctrlKey && event.key === 'n');
    const prev =
      (event.key === 'Tab' && event.shiftKey) || event.key === 'ArrowUp' || (event.ctrlKey && event.key === 'p');
    if (prev || next) {
      event.preventDefault();
      if (!matches().length) renderPum();
      selectPum(index() + (prev ? -1 : 1));
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(input?.value ?? '');
    } else if (event.key === 'Escape') {
      event.preventDefault();
      hideCmdline();
    }
  }

  const state = cmd;
  const message = () => {
    const s = state();
    return s.kind === 'message' ? s : null;
  };

  return (
    <div
      class="nvim-cmdline-row"
      onClick={(event) => {
        if ((event.target as Element).closest('.cmd-pum')) return;
        if (state().kind !== 'input') openCmdline();
      }}
    >
      <div class="nvim-cmdline" id="nvim-cmdline" hidden={state().kind === 'hidden'}>
        <span class="cmd-prompt" id="nvim-cmdline-prompt" aria-hidden="true" hidden={!!message()}>
          :
        </span>
        <input
          ref={input}
          id="nvim-cmdline-input"
          class="cmd-input"
          type="text"
          autocomplete="off"
          spellcheck={false}
          aria-label="Command line"
          hidden={!!message()}
          on:keydown={onKeyDown}
          on:input={renderPum}
        />
        <span class="cmd-msg" classList={{ error: !!message()?.error }} id="nvim-cmdline-msg" hidden={!message()}>
          {message()?.text ?? ''}
        </span>
        <ul
          ref={pum}
          class="cmd-pum"
          id="nvim-cmd-pum"
          role="listbox"
          aria-label="Command completion"
          hidden={!matches().length}
          onMouseDown={(event) => event.preventDefault()}
        >
          <For each={matches()}>
            {(match, i) => (
              <li
                role="option"
                data-pum-index={i()}
                aria-selected={cycled() ? i() === index() : undefined}
                onClick={() => pickPum(i())}
              >
                {match.label ?? match.name}
              </li>
            )}
          </For>
        </ul>
      </div>
    </div>
  );
}
