import { getSocket } from '@/core/web-socket';
import { generateId } from '@/utils/generate-id';

export const logoutUser = (login: string, password: string): void => {
  const socket = getSocket();

  if (socket && socket.readyState === WebSocket.OPEN) {
    const logoutPayload = {
      id: generateId(),
      type: 'USER_LOGOUT',
      payload: {
        user: {
          login: login,
          password: password,
        },
      },
    };
    socket.send(JSON.stringify(logoutPayload));
  }
  sessionStorage.removeItem('user');
};
