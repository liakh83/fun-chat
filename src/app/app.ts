import '@/app/app.scss';
import { createDiv } from '@/components/base-components';
import { initRouter } from '@/core/router';
import { loginPage } from '@/pages/login/login';
import { chatPage } from '@/pages/chat/chat';
import { aboutPage } from '@/pages/about/about';
import { navigate } from '@/core/router';

export const appContainer = createDiv({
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

const user = sessionStorage.getItem('user');
if (user) {
  const userData = JSON.parse(user);
  console.log(userData.isLogined);
  navigate(userData.isLogined ? '/chat' : '/login');
} else {
  navigate('/login');
}
