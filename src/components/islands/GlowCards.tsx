import { onCleanup, onMount } from 'solid-js';

export default function GlowCards() {
  onMount(() => {
    const onMove = (event: MouseEvent) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>('.glow-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
    };
    document.addEventListener('mousemove', onMove, { passive: true });
    onCleanup(() => document.removeEventListener('mousemove', onMove));
  });
  return null;
}
