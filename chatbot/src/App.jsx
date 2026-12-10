import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

function App() {
    const socketRef = useRef(null);

    const [userId, setUserId] = useState("");
    const [receiver, setReceiver] = useState("");
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [joined, setJoined] = useState(false);

    // Connect to server
    useEffect(() => {
        const socket = io("http://localhost:5000");

        socketRef.current = socket;

        socket.on("connect", () => {
            console.log("Connected to server:", socket.id);
        });

        // Receive private messages
        socket.on("private-message", (data) => {
            setMessages((prev) => [...prev, data]);
        });

        // Receive offline notification
        socket.on("user-offline", (user) => {
            alert(user + " is offline");
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    // Register user
    const joinChat = (e) => {
        e.preventDefault();

        if (!userId.trim()) return;

        socketRef.current.emit("register", userId);
        setJoined(true);
    };

    // Send message
    const handleSend = (e) => {
        e.preventDefault();

        if (!message.trim() || !receiver.trim()) return;

        socketRef.current.emit("private-message", {
            from: userId,
            to: receiver,
            message: message
        });

        setMessage("");
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Private Chat Application</h2>

            {!joined ? (
                <form onSubmit={joinChat}>
                    <input
                        placeholder="Enter your user ID"
                        value={userId}
                        onChange={(e) =>
                            setUserId(e.target.value)
                        }
                    />

                    <button type="submit">
                        Join Chat
                    </button>
                </form>
            ) : (
                <div>
                    <h3>Welcome {userId}</h3>

                    <form onSubmit={handleSend}>
                        <input
                            placeholder="Enter receiver ID"
                            value={receiver}
                            onChange={(e) =>
                                setReceiver(e.target.value)
                            }
                        />

                        <input
                            placeholder="Type your message"
                            value={message}
                            onChange={(e) =>
                                setMessage(e.target.value)
                            }
                        />

                        <button type="submit">
                            Send Message
                        </button>
                    </form>

                    <h3>Messages</h3>

                    {messages.map((item, index) => (
                        <div key={index}>
                            <p>
                                <b>{item.from}</b>
                                {" : "}
                                {item.message}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default App;
