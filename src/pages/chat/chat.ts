import '@/pages/chat/chat-style.scss';
import { createDiv } from '@/components/base-components';
import { navigate } from '@/core/router';
import { logoutUser } from '@/services/logout-user';
import { createHeader } from './header/createHeader';
import { createListUsers } from '@/pages/chat/chat-list-users/list-users';
import { createListMessage } from './chat-list-message/chat-message';
import { createElement } from '@/utils/create-element';
import { createFooter } from './footer/footer';
export const chatPage = (): HTMLElement => {
  const userData = sessionStorage.getItem('user');

  const { login, password } = userData !== null ? JSON.parse(userData) : { login: '', password: '' };

  const onLogout = (): void => {
    logoutUser(login, password);
    navigate('/login');
  };

  const onNavigateAbout = (): void => {
    navigate('/about');
  };

  const header = createHeader(login, onLogout, onNavigateAbout);
  const chatListUsers = createListUsers(login);
  const messagesList = createListMessage(login);
  const footer = createFooter();

  const main = createElement('main', {
    className: ['chat-wrapper'],
    children: [chatListUsers, messagesList],
  });

  const element = createDiv({
    className: ['chat-page'],
    children: [header, main, footer],
  });

  return element;
};
