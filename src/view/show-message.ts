import '@/view/show-message.scss';
import { createButton, createDiv } from '@/components/base-components';

let currentOverlay: HTMLDivElement | null = null;
export const showMessage = (message: string, container: HTMLDivElement): void => {
  if (currentOverlay) {
    currentOverlay.remove();
    currentOverlay = null;
  }

  const overlay = createDiv({ className: ['overlay'] });
  const popup = createDiv({
    className: ['message-container'],
  });

  const content = createDiv({
    className: ['message-content'],
    textContent: message,
  });

  const btnClose = createButton({
    className: ['button', 'btn-close'],
    textContent: 'Close',
    onclick: () => {
      overlay.remove();
      currentOverlay = null;
    },
  });

  popup.append(content, btnClose);
  overlay.append(popup);
  container.append(overlay);

  currentOverlay = overlay;
};
