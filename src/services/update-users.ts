import type { User } from '@/types/interfaces';

let updateUserList: ((users: User[]) => void) | null = null;

export const setUpdateUserList = (fn: (user: User[]) => void): void => {
  updateUserList = fn;
};

export const callUpdateUserList = (users: User[]): void => {
  if (updateUserList) {
    updateUserList(users);
  }
};
