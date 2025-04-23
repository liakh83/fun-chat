import { appContainer } from '@/app/app';
import { navigate } from '@/core/router';
import { showMessage } from '@/view/show-message';
import { callUpdateUserList } from '@/services/update-users';
import { requestActiveUsers } from './active-users';
import { requestInActiveUsers } from './inactive-users';
import type { User } from '@/types/interfaces';

export const handelSocketMessage = (event: MessageEvent): void => {
  try {
    const data = JSON.parse(event.data);
    if (data.type === 'ERROR') {
      showMessage(data.payload.error, appContainer);
      sessionStorage.removeItem('currentUser');
    }
    if (data.type === 'USER_LOGIN') {
      const userPayload = data.payload.user;

      if (userPayload.isLogined) {
        const userData = sessionStorage.getItem('currentUser');
        if (userData) {
          const currentUser = JSON.parse(userData);
          const user = {
            login: currentUser.login,
            password: currentUser.password,
            isLogined: true,
          };
          sessionStorage.setItem('user', JSON.stringify(user));
          sessionStorage.removeItem('currentUser');
        }

        navigate('/chat');
      }
    }

    if (data.type === 'USER_ACTIVE') {
      const payload = data.payload;
      console.log('USER_ACTIVE', payload.users);
      callUpdateUserList(payload.users);
    }
    if (data.type === 'USER_INACTIVE') {
      const payload = data.payload;
      console.log('USER_INACTIVE', payload.users);
    }

    if (data.type === 'USER_EXTERNAL_LOGIN' || data.type === 'USER_EXTERNAL_LOGOUT') {
      const payload = data.payload;
      console.log('USER_EXTERNAL_LOGIN or USER_EXTERNAL_LOGOUT', payload.user);
      requestActiveUsers();
      requestInActiveUsers();
    }
  } catch (error) {
    console.log('no message on server', error);
  }
};
