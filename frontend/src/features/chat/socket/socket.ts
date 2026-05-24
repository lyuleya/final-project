import { io, type Socket } from 'socket.io-client';
import { tokenStorage } from '../../../shared/utils/token-storage';
import { SOCKET_URL } from '../../../shared/config/api';

let socket: Socket | null = null;

export function getSocket() {
  if (!socket) {
    const token = tokenStorage.get();

    socket = io(SOCKET_URL, {
      autoConnect: false,
      auth: {
        token,
      },
    });
  }

  return socket;
}

export function connectSocket() {
  const currentSocket = getSocket();

  const token = tokenStorage.get();

  currentSocket.auth = { token };
  currentSocket.connect();

  return currentSocket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}