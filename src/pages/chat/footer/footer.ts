import '@/pages/chat/footer/footer.scss';
import { createSpan } from '@/components/base-components';
import { createElement } from '@/utils/create-element';

export const createFooter = (): HTMLElement => {
  const logo = createElement('a', {
    className: ['logo'],
  });

  const linkGit = createElement('a', {
    className: ['link-git'],
  });

  const year = createSpan({
    className: ['year'],
    textContent: '2025',
  });

  const footer = createElement('footer', {
    className: ['footer'],
    children: [logo, linkGit, year],
  });

  return footer;
};
