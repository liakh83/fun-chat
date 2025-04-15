import { createElement } from '@/utils/create-element';

export const loginPage = (): HTMLElement => {
  const element = createElement('div', {
    textContent: 'login page',
  });
  return element;
};
