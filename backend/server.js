
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
dotenv.config();

const mongoServer = require("./config/db");

const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const msgRoutes = require("./routes/message.routes");
const chatsRoutes = require('./routes/chats.routes');

const PORT = process.env.PORT || 8000;
const allowedOrigins = [
    "http://localhost:5173",
    "https://mernchat-app.vercel.app",
    ...(process.env.FRONTEND_URL || "")
        .split(",")
        .map((origin) => origin.trim().replace(/\/+$/, ""))
        .filter(Boolean)
];

const app = express();

app.use(cors({
    origin: allowedOrigins,
    credentials:true,
    methods: ["GET", "POST", "PUT", "DELETE"]
}));

app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true
    }
});

const jwt = require("jsonwebtoken");

io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Authentication required"));

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || process.env.JWT_TOKEN);
        socket.user = { id: decoded.id };
        return next();
    } catch (error) {
        return next(new Error("Invalid token"));
    }
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/message", msgRoutes);
app.use("/api/chat", chatsRoutes);

// Socket.IO logic
io.on("connection", (socket)=>{
    console.log("User connected", socket.id);

    socket.on('join-room', (roomId)=>{
        if (typeof roomId !== "string") return;
        const memberIds = roomId.startsWith("chat:")
            ? roomId.slice(5).split(":")
            : [];
        if (!memberIds.includes(socket.user.id)) return;

        socket.rooms.forEach((joinedRoom) => {
            if (joinedRoom !== socket.id && joinedRoom.startsWith("chat:")) {
                socket.leave(joinedRoom);
            }
        });
        socket.join(roomId);
        console.log('User joined', roomId);
    });

    socket.on('send-message', (data)=>{
        if (!data || typeof data.roomId !== "string" || typeof data.text !== "string") return;
        const memberIds = data.roomId.startsWith("chat:")
            ? data.roomId.slice(5).split(":")
            : [];
        if (!memberIds.includes(socket.user.id)) return;

        io.to(data.roomId).emit('receive-message', {
            _id: data._id,
            chatId: data.chatId,
            senderId: socket.user.id,
            text: data.text,
            createdAt: data.createdAt
        });
    });

    socket.on('disconnect',()=>{
        console.log("User disconnected", socket.id);        
    });
})

// Start server after MongoDB connects
const connectServer = async () => {
    try {
        await mongoServer();

        server.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

connectServer();
