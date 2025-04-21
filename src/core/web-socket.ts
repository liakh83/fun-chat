import { handelSocketMessage } from '@/services/handel-socket-message';

const WS_URL = import.meta.env.VITE_WS_URL;

let socket: WebSocket | null = null;
let errorSocket: HTMLDivElement | null = null;

const connectSocket = (): void => {
  console.log('start connect');
  socket = new WebSocket(WS_URL);

  socket.onopen = (): void => {
    console.log('connect is open');
    // socket?.send(JSON.stringify('massage'))
  };

  socket.onmessage = (event): void => {
    handelSocketMessage(event);
    console.log('get message', event.data);
  };

  socket.onclose = (): void => {
    console.log('connect is close');

    setTimeout(() => {
      console.log('try start connect');
      connectSocket();
    }, 1000);
  };

  socket.onerror = (err): void => {
    console.log('show error', err);
  };
};

export const getSocket = (): WebSocket | null => socket;

connectSocket();
