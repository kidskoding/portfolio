import { onCleanup, onMount } from 'solid-js';
import { LAUNCHED_KEY, OPENED_KEY, PENDING_TIMEOUT } from '../../lib/nvim-store';

const KEEP_KEYS = new Set(['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Enter', ':', '?']);
const LEADER_PREFIXES = new Set(['f', 'b']);

export default function IntroGate() {
  onMount(() => {
    if (document.documentElement.dataset.intro !== 'on') return;
    let leaderAt = -Infinity;
    const dismiss = () => {
      document.removeEventListener('keydown', onKeyDown);
      delete document.documentElement.dataset.intro;
      try {
        sessionStorage.setItem(LAUNCHED_KEY, 'true');
        const opened: string[] = JSON.parse(sessionStorage.getItem(OPENED_KEY) || '[]');
        if (!opened.includes('/')) sessionStorage.setItem(OPENED_KEY, JSON.stringify([...opened, '/']));
      } catch {}
    };
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || KEEP_KEYS.has(e.key)) return;
      if ((e.target as Element | null)?.closest?.('input, textarea')) return;
      if (e.key === ' ') {
        leaderAt = e.timeStamp;
        return;
      }
      if (e.timeStamp - leaderAt < PENDING_TIMEOUT) {
        leaderAt = LEADER_PREFIXES.has(e.key) ? e.timeStamp : -Infinity;
        return;
      }
      dismiss();
    }
    document.addEventListener('keydown', onKeyDown);
    onCleanup(() => document.removeEventListener('keydown', onKeyDown));
  });
  return null;
}
