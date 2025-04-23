import { generateId } from '@/utils/generate-id';

export const reloginUser = (socket: WebSocket): void => {
  const userData = sessionStorage.getItem('user');
  if (!userData) return;

  try {
    const user = JSON.parse(userData);
    const loginMessage = {
      id: generateId(),
      type: 'USER_LOGIN',
      payload: {
        user: {
          login: user.login,
          password: user.password,
        },
      },
    };
    socket.send(JSON.stringify(loginMessage));
    console.log('Relogin sent');
  } catch (error) {
    console.error('Invalid user data in sessionStorage:', error);
  }
};
