import { generateId } from '@/utils/generate-id';
import { getSocket } from '@/core/web-socket';

export const sendLoginRequest = (login: string, password: string): void => {
  const socket = getSocket();

  if (socket && socket.readyState === WebSocket.OPEN) {
    sessionStorage.setItem('currentUser', JSON.stringify({ login, password }));
    const loginPayload = {
      id: generateId(),
      type: 'USER_LOGIN',
      payload: {
        user: {
          login: login,
          password: password,
        },
      },
    };
    socket.send(JSON.stringify(loginPayload));
  }
};
