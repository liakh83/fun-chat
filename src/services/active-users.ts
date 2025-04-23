import { getSocket } from '@/core/web-socket';
import { generateId } from '@/utils/generate-id';

export const requestActiveUsers = (): void => {
  const socket = getSocket();

  if (socket && socket.readyState === WebSocket.OPEN) {
    const message = {
      id: generateId(),
      type: 'USER_ACTIVE',
      payload: null,
    };

    socket.send(JSON.stringify(message));
  }
};
