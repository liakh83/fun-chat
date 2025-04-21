import type { Route } from '@/types/types.ts';
import { createElement } from '@/utils/create-element';

let container: HTMLDivElement;
let routes: Route[] = [];
let currentPath = '';

export const initRouter = (routeList: Route[], appContainer: HTMLDivElement): void => {
  routes = routeList;
  container = appContainer;

  window.addEventListener('popstate', () => {
    renderRoute(window.location.pathname);
  });
  renderRoute(window.location.pathname);
};

const renderRoute = (path: string): void => {
  const userData = sessionStorage.getItem('user');
  const isLogin = userData ? JSON.parse(userData).isLogined === true : false;
  const route = routes.find((route) => route.path === path);

  if (path === '/login' && isLogin) {
    window.history.pushState({}, '', '/chat');
    renderRoute('/chat');
    return;
  }

  container.replaceChildren();
  if (route) {
    const page = route.render();
    container.append(page);
  } else {
    const notFound = createElement('div', {
      className: ['not-found'],
      textContent: '404 - page not found',
    });
    container.append(notFound);
  }
};

export const navigate = (path: string): void => {
  currentPath = path;

  window.history.pushState({}, '', path);
  renderRoute(path);
};
