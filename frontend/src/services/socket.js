import { io } from "socket.io-client";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8001/api";
const socketUrl = apiUrl.replace(/\/api\/?$/, "");

const socket = io(socketUrl, {
    autoConnect: false,
    withCredentials: true,
    auth: {
        token: localStorage.getItem("token")
    }
})

export default socket;