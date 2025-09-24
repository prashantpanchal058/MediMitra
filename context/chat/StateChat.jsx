import ChatContext from "./chatContext";
import { useState } from "react";

const StateChat = (props) => {
    const host = "http://localhost:8007/chat";  // ✅ corrected base path

    const [chats, setChats] = useState([]);  // ✅ correct state naming

    // 1. Create a new chat session
    const createChat = async () => {
        const response = await fetch(`${host}/create`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem("token"),
            },
        });
        const chat = await response.json();
        console.log(chat);
        setChats([...chats, chat]); // ✅ append new chat
    };

    // 2. Add a message to a chat
    const addMessage = async (chatId, sender, text) => {
        const response = await fetch(`${host}/${chatId}/message`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem("token"),
            },
            body: JSON.stringify({ sender, text }),
        });
        const updatedChat = await response.json();

        // ✅ update chat in state
        setChats(
            chats.map((chat) =>
                chat._id === chatId ? updatedChat : chat
            )
        );
    };

    // 3. Get all chats of the logged-in user
    const getChats = async (userId) => {
        const response = await fetch(`${host}/user/${userId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem("token"),
            },
        });
        const data = await response.json();
        setChats(data);
    };

    // 4. Get all messages of a specific chat
    const getMessages = async (chatId) => {
        const response = await fetch(`${host}/${chatId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth-token": localStorage.getItem("token"),
            },
        });
        const chat = await response.json();

        // ✅ update state with the full updated chat
        setChats(
            chats.map((c) =>
                c._id === chatId ? chat : c
            )
        );

        return chat.messages;  // return just messages if you need them in UI
    };

    return (
        <ChatContext.Provider
            value={{ chats, createChat, addMessage, getChats, getMessages }}
        >
            {props.children}
        </ChatContext.Provider>
    );
};

export default StateChat;
