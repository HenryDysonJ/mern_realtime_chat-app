import { io } from "socket.io-client";

const defaultApiUrl = import.meta.env.PROD
    ? "https://mern-realtime-chat-app-3dum.onrender.com/api"
    : "http://localhost:8001/api";
    
const apiUrl = import.meta.env.VITE_API_URL || defaultApiUrl;
const socketUrl = apiUrl.replace(/\/api\/?$/, "");

const socket = io(socketUrl, {
    autoConnect: false,
    withCredentials: true,
    auth: {
        token: localStorage.getItem("token")
    }
})

export default socket;