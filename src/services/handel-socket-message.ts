import { navigate } from '@/core/router';

export const handelSocketMessage = (event: MessageEvent): void => {
  try {
    const data = JSON.parse(event.data);
    console.log(data);
    console.log('id', data.id);
    if (data.type === 'USER_LOGIN') {
      const userPayload = data.payload.user;

      if (userPayload.isLogined) {
        navigate('/chat');
      }
    }
  } catch (error) {
    console.log('no message on server', error);
  }
};
