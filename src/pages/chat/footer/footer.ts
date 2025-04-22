import '@/pages/chat/footer/footer.scss';
import { createSpan } from '@/components/base-components';
import { createElement } from '@/utils/create-element';

export const createFooter = (): HTMLElement => {
  const logo = createElement('a', {
    className: ['logo'],
    attributes: {
      href: 'https://rs.school/',
      target: '_blank',
    },
  });

  const linkGit = createElement('a', {
    className: ['link-git'],
    attributes: {
      href: 'https://github.com/liakh83',
      target: '_blank',
    },
    textContent: 'liakh83',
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
