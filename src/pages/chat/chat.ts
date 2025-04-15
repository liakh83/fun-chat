import { createElement } from '@/utils/create-element';

export const chatPage = (): HTMLElement => {
  const element = createElement('div', {
    textContent: 'chat page',
  });
  return element;
};
