import { createElement } from '@/utils/create-element';

export const aboutPage = (): HTMLElement => {
  const element = createElement('div', {
    textContent: 'about page',
  });
  return element;
};
