import { appContainer } from '@/app/app';
import { navigate } from '@/core/router';
import { showMessage } from '@/view/show-message';

export const handelSocketMessage = (event: MessageEvent): void => {
  try {
    const data = JSON.parse(event.data);
    if (data.type === 'ERROR') {
      showMessage(data.payload.error, appContainer);
    }
    if (data.type === 'USER_LOGIN') {
      const userPayload = data.payload.user;

      if (userPayload.isLogined) {
        sessionStorage.setItem('isLogin', userPayload.isLogined);
        navigate('/chat');
      }
    }
  } catch (error) {
    console.log('no message on server', error);
  }
};
