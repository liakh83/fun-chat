import '@/pages/chat/header/header.scss';
import { createElement } from '@/utils/create-element';
import { createButton, createSpan, createDiv } from '@/components/base-components';

export const createHeader = (login: string, onLogout: () => void, onNavigateAbout: () => void): HTMLElement => {
  const appName = createElement('h1', {
    className: ['app-title'],
    textContent: 'Fun Chat',
  });

  const user = createSpan({
    className: ['user-name'],
    textContent: `${login}`,
  });

  const btnAbout = createButton({
    className: ['button', 'about-header-btn'],
    textContent: 'About',
    onclick: () => {
      onNavigateAbout();
    },
  });

  const btnLogout = createButton({
    className: ['button', 'btn-logout'],
    textContent: 'Logout',
    onclick: () => {
      onLogout();
    },
  });

  const btnWrapper = createDiv({
    className: ['btn-wrapper'],
    children: [btnAbout, btnLogout],
  });

  const header = createElement('header', {
    className: ['header-chat'],
    children: [appName, user, btnWrapper],
  });

  return header;
};
