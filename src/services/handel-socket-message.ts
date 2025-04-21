import { appContainer } from '@/app/app';
import { navigate } from '@/core/router';
import { showMessage } from '@/view/show-message';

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
  } catch (error) {
    console.log('no message on server', error);
  }
};
