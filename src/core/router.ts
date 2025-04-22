import type { Route } from '@/types/types.ts';
import { createElement } from '@/utils/create-element';

let container: HTMLDivElement;
let routes: Route[] = [];
let currentPath = '';

export const initRouter = (routeList: Route[], appContainer: HTMLDivElement): void => {
  routes = routeList;
  container = appContainer;

  window.addEventListener('hashchange', () => {
    renderRoute(getHashPath());
  });
  renderRoute(getHashPath());
};

const getHashPath = (): string => {
  return window.location.hash.replace('#', '') || '/login';
};

const renderRoute = (path: string): void => {
  const userData = sessionStorage.getItem('user');
  const isLogin = userData ? JSON.parse(userData).isLogined === true : false;
  const route = routes.find((route) => route.path === path);

  if (path === '/login' && isLogin) {
    navigate('/chat', true);
    return;
  }

  if (!isLogin && path !== '/login' && path !== '/about') {
    navigate('/login', true);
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

export const navigate = (path: string, replace = false): void => {
  if (replace) {
    window.location.replace(`#${path}`);
  } else {
    window.location.hash = path;
  }
};
