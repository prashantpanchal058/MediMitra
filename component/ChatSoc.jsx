import React, { useEffect, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5005");

const Chatbot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    useEffect(() => {
        socket.on("bot_uttered", (data) => {
            setMessages((prev) => [...prev, { sender: "bot", text: data.text }]);
        });
        return () => socket.off("bot_uttered");
    }, []);

    const sendMessage = () => {
        socket.emit("user_uttered", { message: input, sender: "user1" });
        setMessages((prev) => [...prev, { sender: "user", text: input }]);
        setInput("");
    };

    return (
        <div>
            <div style={{ height: 300, border: "1px solid #ccc", overflowY: "auto" }}>
                {messages.map((m, i) => (
                    <div key={i} style={{ textAlign: m.sender === "user" ? "right" : "left" }}>
                        <b>{m.sender}:</b> {m.text}
                    </div>
                ))}
            </div>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
};

export default Chatbot;
