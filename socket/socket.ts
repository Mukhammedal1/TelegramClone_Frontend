import { io, Socket } from "socket.io-client";

const userId =
  typeof window !== "undefined" ? localStorage.getItem("user_id") : null;

export const socket: Socket = io("http://localhost:3001", {
  transports: ["websocket", "polling"],
  withCredentials: true,
  query: { userId },
  // autoConnect: false,
});

socket.on("connect", () => console.log("Socket connected:", socket.id));
socket.on("connect_error", (err) => console.log("Socket connect error:", err));
