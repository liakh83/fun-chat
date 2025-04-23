import { getSocket } from '@/core/web-socket';
import { generateId } from '@/utils/generate-id';

export const requestInActiveUsers = (): void => {
  const socket = getSocket();

  if (socket && socket.readyState === WebSocket.OPEN) {
    const message = {
      id: generateId(),
      type: 'USER_INACTIVE',
      payload: null,
    };

    socket.send(JSON.stringify(message));
  }
};
