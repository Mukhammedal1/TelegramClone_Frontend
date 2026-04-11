import { io, Socket } from "socket.io-client";

export const socket: Socket = io("http://localhost:3002", {
  transports: ["websocket", "polling"],
  withCredentials: true,
  autoConnect: false, 
});

socket.on("connect", () => console.log("Socket connected:", socket.id));
socket.on("connect_error", (err) => console.log("Socket connect error:", err));
