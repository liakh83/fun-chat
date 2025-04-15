import { createElement } from '@/utils/create-element';
import { initRouter } from '@/core/router';
import { loginPage } from '@/pages/login/login';
import { chatPage } from '@/pages/chat/chat';
import { aboutPage } from '@/pages/about/about';
import { navigate } from '@/core/router';

export const appContainer = createElement('div', {
  className: ['app-container'],
});

initRouter(
  [
    { path: '/login', render: loginPage },
    { path: '/chat', render: chatPage },
    { path: '/about', render: aboutPage },
  ],
  appContainer,
);

navigate('/login');
