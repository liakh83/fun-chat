import '@/pages/chat/chat-list-users/list-users.scss';
import { createDiv, createInput } from '@/components/base-components';

export const createListUsers = (user: string): HTMLDivElement => {
  const searchUser = createInput({
    className: ['search-user'],
  });

  const addUser = (user: string): HTMLDivElement => {
    return createDiv({
      className: ['user'],
      textContent: user,
    });
  };

  const wrapperUsers = createDiv({
    className: ['wrapper-users'],
    children: [addUser(user)],
  });

  const wrapperList = createDiv({
    className: ['wrapper-list-user'],
    children: [searchUser, wrapperUsers],
  });

  return wrapperList;
};
