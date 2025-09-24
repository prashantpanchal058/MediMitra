import React, { useState } from "react";
import axios from "axios";

const Chatbot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const sendMessage = async () => {
        if (!input.trim()) return;

        // Add user message
        setMessages([...messages, { sender: "user", text: input }]);

        try {
            const res = await axios.post("http://localhost:5005/webhooks/rest/webhook", {
                sender: "user1",
                message: input,
            });

            const botResponses = res.data.map((msg) => ({
                sender: "bot",
                text: msg.text,
            }));

            setMessages((prev) => [...prev, ...botResponses]);
        } catch (err) {
            console.error(err);
        }

        setInput("");
    };

    return (
        <div>
            <div style={{ border: "1px solid #ccc", height: 300, overflowY: "auto" }}>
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
