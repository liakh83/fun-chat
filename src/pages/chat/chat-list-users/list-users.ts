import '@/pages/chat/chat-list-users/list-users.scss';
import { createDiv, createInput } from '@/components/base-components';
import type { User } from '@/types/interfaces';

export const createListUsers = (): {
  element: HTMLDivElement;
  updateUserList: (users: User[]) => void;
} => {
  const searchUser = createInput({
    className: ['search-user'],
  });

  const wrapperUsers = createDiv({
    className: ['wrapper-users'],
  });

  const updateUserList = (users: User[]): void => {
    wrapperUsers.replaceChildren(
      ...users.map((user) =>
        createDiv({
          className: ['user'],
          textContent: user.login,
        }),
      ),
    );
  };

  const wrapperList = createDiv({
    className: ['wrapper-list-user'],
    children: [searchUser, wrapperUsers],
  });

  return {
    element: wrapperList,
    updateUserList,
  };
};
