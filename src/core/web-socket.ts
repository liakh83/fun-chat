import { appContainer } from '@/app/app';
import { handelSocketMessage } from '@/services/handel-socket-message';
import { reloginUser } from '@/services/relogi-user';
import { showMessage } from '@/view/show-message';

const WS_URL = import.meta.env.VITE_WS_URL;

let socket: WebSocket | null = null;
let errorSocket: HTMLDivElement | null = null;

const connectSocket = (): void => {
  console.log('start connect');
  socket = new WebSocket(WS_URL);

  socket.onopen = (): void => {
    console.log('connect is open');
    reloginUser(socket!);
  };

  socket.onmessage = (event): void => {
    handelSocketMessage(event);
    console.log('get message', event.data);
  };

  socket.onclose = (): void => {
    showMessage('Connection to the server lost. Reconnecting...', appContainer);

    setTimeout(() => {
      console.log('try start connect');
      connectSocket();
    }, 1000);
  };

  socket.onerror = (err): void => {
    console.log('show error', err);
  };
};

connectSocket();
export const getSocket = (): WebSocket | null => socket;
