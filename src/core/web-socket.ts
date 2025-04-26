import { appContainer } from '@/app/app';
import { handelSocketMessage } from '@/services/handel-socket-message';
import { reloginUser } from '@/services/relogin-user';
import { showMessage } from '@/view/show-message';

const WS_URL = import.meta.env.VITE_WS_URL;

let socket: WebSocket | null = null;

const connectSocket = (): void => {
  socket = new WebSocket(WS_URL);

  socket.onopen = (): void => {
    reloginUser(socket!);
  };

  socket.onmessage = (event): void => {
    handelSocketMessage(event);
  };

  socket.onclose = (): void => {
    showMessage('Connection to the server lost. Reconnecting...', appContainer);

    setTimeout(() => {
      connectSocket();
    }, 1000);
  };

  socket.onerror = (err): void => {
    showMessage(`${err}`, appContainer);
  };
};

connectSocket();
export const getSocket = (): WebSocket | null => socket;
