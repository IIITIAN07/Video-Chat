import { io } from 'socket.io-client';

const socket = io('http://localhost:5000', {//It tells the browser:"Connect to the Socket.IO server running at http://localhost:5000."
    withCredentials: true,// This allows cookies or authentication credentials to be sent along with the connection.
});

socket.on('connect_error', (err) => {// this event listener is triggered when the client fails to connect to the server. It logs the error to the console for debugging purposes.
    console.error('Connection Error:', err);
});

export default socket;
