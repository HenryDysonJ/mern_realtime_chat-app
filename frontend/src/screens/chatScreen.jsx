import { useEffect, useState } from "react"
import UsersCards from "../components/usersCards"
import useApis from "../hooks/useApis";
import { apiEndPoints } from "../apis/endPoints";
import { getUser } from "../utils/getUserId";
import { formatMessageTime } from "../utils/formatMessageTime";
import socket from "../services/socket";

const ChatScreen = () => {
    const { request } = useApis();
    const user = getUser();

    const [sender, setSender] = useState({ reciverId: "", text: "", name: "" });
    const [sendError, setSendError] = useState("");
    const [allUsers, setAllUsers] = useState([])
    const [curentUser, setCurentUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const roomId = curentUser && user?.id
        ? `chat:${[String(user.id), String(curentUser)].sort().join(":")}`
        : null;

    const handleChange = (key, value) => {
        setSender((prev) => ({ ...prev, [key]: value }))
    }

    const fetchAllUsers = async () => {
        try {
            const data = await request("GET", `${apiEndPoints.auth.GETALL}`);
            const filterData = data.data.data.filter((item) => String(item._id) !== String(user.id));

            setAllUsers(filterData)

        } catch (error) {
            console.log(error);
        }
    }

    const fetchUser = async (curent) => {
        try {
            const data = await request("GET", `${apiEndPoints.auth.GETME}/${curent}`);
            setSender((prev) => ({ ...prev, reciverId: data?.data?.data?._id, name: data?.data?.data?.name }));

        } catch (error) {
            console.log(error);
        }
    };

    const fetchUserChat = async (curent) => {
        try {
            const data = await request("GET", `${apiEndPoints.chats.USERCHAT}/${curent}`);
            setMessages(data.data);
        } catch (error) {
            console.log(error);
        }
    }

    const handleSend = async (e) => {
        e.preventDefault();
        if (!sender.reciverId) {
            setSendError("Select a user to send a message.");
            return;
        }

        const text = sender.text.trim();
        if (!text) {
            setSendError("Enter a message.");
            return;
        }

        const payload = {
            chatId: roomId,
            senderId: user.id,
            text
        };
        const messageData = {
            roomId,
            chatId: roomId,
            senderId: user.id,
            text
        };

        try {
            setSendError("");
            const data = await request("POST", apiEndPoints.chats.ADDMESG, payload);
            if (data) {
                setMessages((prev) => prev.some((message) => message._id === data.data._id)
                    ? prev
                    : [...prev, data.data]);
                socket.emit("send-message", {
                    ...messageData,
                    _id: data.data._id,
                    createdAt: data.data.createdAt
                });
                setSender((prev) => ({ ...prev, text: "" }))
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        if (curentUser) {
            fetchUser(curentUser);
            fetchUserChat(roomId)
        }
    }, [curentUser, roomId]);

    useEffect(() => {
        fetchAllUsers();
    }, []);

    useEffect(() => {
        const token = localStorage.getItem("token");
        socket.auth = { token };
        socket.connect();

        const handleConnect = () => {
            console.log("Connected", socket.id);
            if (roomId) socket.emit("join-room", roomId);
        };

        const handleReceiveMessage = (data) => {
            if (data.chatId !== roomId) return;
            setMessages((prev) => prev.some((message) => message._id === data._id)
                ? prev
                : [...prev, data]);
        };

        socket.on("connect", handleConnect);
        socket.on("receive-message", handleReceiveMessage);
        return () => {
            socket.off("connect", handleConnect);
            socket.off("receive-message", handleReceiveMessage);
            socket.disconnect();
        };
    }, [roomId])

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 p-4 text-white sm:p-8">
            <section className="flex min-h-[calc(100vh-2rem)] rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-violet-950/50 sm:min-h-[calc(100vh-4rem)]">
                <aside className="hidden w-80 border-r border-white/10 p-6 md:block">
                    <div className="flex items-center gap-3">
                        <div className="grid size-10 place-items-center rounded-xl bg-violet-500 font-bold">
                            C
                        </div>
                        <div>
                            <p className="font-semibold">Chat App</p>
                            <p className="text-sm text-slate-400">Your conversations</p>
                        </div>
                    </div>

                    <div className="mt-8 space-y-2 h-[calc(65vh-.1rem)] scrollbar-none overflow-auto">
                        {allUsers?.map((user, index) => (
                            <UsersCards
                                key={user.id}
                                index={index}
                                name={user.name}
                                profilePic={user.profilePic}
                                isSelected={sender.name === user.name}
                                onSelect={() => (handleChange("reciver", user.name), setCurentUser(user._id))}
                            />
                        ))}
                    </div>
                </aside>

                <div className="flex min-w-0 flex-1 flex-col">
                    {sender.name &&
                        <header className="flex items-center gap-3 border-b border-white/10 px-6 py-4">
                            <span className="grid size-10 place-items-center rounded-full bg-violet-500 text-sm font-bold">
                                {sender.name[0]}
                            </span>
                            <div>
                                <p className="font-semibold">{sender.name}</p>
                                <p className="text-sm text-emerald-400">Online</p>
                            </div>
                        </header>
                    }

                    <div className="flex flex-1 flex-col justify-end gap-4 p-6 h-[calc(49vh-.5rem)] scrollbar-none overflow-auto">
                        {messages?.map((msg) => (
                            <>
                                {
                                    msg.senderId === curentUser ?
                                        <div className="max-w-sm rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-slate-100">
                                            <p className="px-2 pb-1 text-xl">{msg.text}</p>
                                            <p className="px-2 pb-1 text-sm text-end">{formatMessageTime(msg.createdAt)}</p>
                                        </div> :
                                        <div className="ml-auto max-w-sm rounded-2xl rounded-br-md bg-violet-500 px-4 py-3 text-white">
                                            <p className="px-2 pb-1 text-xl">{msg.text}</p>
                                            <p className="px-2 pb-1 text-sm text-end">{formatMessageTime(msg.createdAt)}</p>
                                        </div>
                                }

                            </>

                        ))}
                    </div>

                    <form className="flex gap-3 border-t border-white/10 p-4 sm:p-6">
                        <input
                            value={sender.text}
                            type="text"
                            placeholder="Type a message..."
                            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-400"
                            onChange={(e) => handleChange('text', e.target.value)}
                        />
                        <button
                            onClick={handleSend}
                            type="submit"
                            className="rounded-xl bg-violet-500 px-5 py-3 font-semibold transition hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
                        >
                            Send
                        </button>
                    </form>
                    {sendError && (
                        <p className="px-6 pb-4 text-sm text-red-300">{sendError}</p>
                    )}
                </div>
            </section>
        </main>
    )
}

export default ChatScreen