import '@/pages/chat/chat-style.scss';
import { createDiv } from '@/components/base-components';
import { navigate } from '@/core/router';
import { logoutUser } from '@/services/logout-user';
import { createHeader } from './header/createHeader';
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

  const element = createDiv({
    className: ['chat-page'],
    children: [header],
  });

  return element;
};
