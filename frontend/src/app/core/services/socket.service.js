import { io } from 'socket.io-client';

class SocketService {
    socket;

    constructor() {
        this.socket = null;
    }

    connect() {
        if (!this.socket) {
            // Assuming backend is on localhost:3000 based on index.js
            this.socket = io('http://localhost:3000');
        }
        return this.socket;
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    getSocket() {
        return this.socket;
    }
}

export default new SocketService();
