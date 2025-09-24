import React, { useState, useEffect, useRef } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { FiSend } from "react-icons/fi";
import axios from "axios";

const Dashboard = () => {
  const [chatHistory, setChatHistory] = useState([]); // [{id, title, messages: []}]
  const [activeChatId, setActiveChatId] = useState(null);
  const [message, setMessage] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isWaitingForBot, setIsWaitingForBot] = useState(false);

  const chatContainerRef = useRef(null);
  const navbarHeight = 70;

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Get active chat
  const activeChat = chatHistory.find((c) => c.id === activeChatId);

  // Send message
  const sendMessage = async () => {
    if (!message.trim() || isWaitingForBot) return;

    // If no active chat, create one
    if (!activeChatId) {
      const newChat = {
        id: Date.now().toString(),
        title: "New Chat",
        messages: [],
      };
      setChatHistory((prev) => [...prev, newChat]);
      setActiveChatId(newChat.id);
    }

    // Add user message
    setChatHistory((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              title: chat.title === "New Chat" ? message : chat.title, // First message = title
              messages: [...chat.messages, { sender: "user", text: message }],
            }
          : chat
      )
    );

    setIsWaitingForBot(true);

    try {
      const res = await axios.post("http://localhost:5005/webhooks/rest/webhook", {
        sender: "user1",
        message: message,
      });

      const botResponses = res.data.map((msg) => ({
        sender: "bot",
        text: msg.text,
      }));

      // Append bot messages
      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, ...botResponses] }
            : chat
        )
      );
    } catch (err) {
      console.error("Error sending message:", err);
      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, { sender: "bot", text: "⚠️ Error connecting to Rasa server." }] }
            : chat
        )
      );
    } finally {
      setMessage("");
      setIsWaitingForBot(false);
    }
  };

  // Scroll to bottom whenever messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory, activeChatId]);

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsMobile(true);
        setIsSidebarOpen(false);
      } else {
        setIsMobile(false);
        setIsSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sidebarWidth = isMobile ? 0 : isSidebarOpen ? 280 : 70;

  return (
    <div
      style={{
        backgroundImage: "url('/background3.png')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        width: "100vw",
        minHeight: "100vh",
        display: "flex",
      }}
    >
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        isMobile={isMobile}
        chatHistory={chatHistory}
        activeChatId={activeChatId}
        setActiveChatId={setActiveChatId}
      />

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Navbar */}
        <div
          style={{
            marginLeft: !isMobile ? sidebarWidth : 0,
            position: "sticky",
            top: 0,
            zIndex: 2000,
            transition: "margin-left 0.3s ease",
            backgroundColor: "rgba(17, 42, 78,1)",
          }}
        >
          <Navbar />
        </div>

        {/* Chat area */}
        <div
          className="d-flex flex-column"
          style={{
            marginLeft: !isMobile ? sidebarWidth : 0,
            minHeight: `calc(100vh - ${navbarHeight}px)`,
            transition: "margin-left 0.3s ease",
            backgroundColor: "rgba(17, 42, 78, 0.2)",
            flex: 1,
          }}
        >
          {/* Chat container */}
          <div
            ref={chatContainerRef}
            className="flex-grow-1 overflow-auto"
            style={{
              padding: isMobile ? "5% 5%" : "5% 15%",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {(activeChat?.messages || []).map((msg, i) => (
              <div
                key={i}
                style={{
                  alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                  padding: "10px 15px",
                  background: "#1d5a97",
                  color: "#e5e5e5",
                  borderRadius: "12px",
                  maxWidth: "70%",
                  whiteSpace: "pre-wrap",
                }}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Sticky footer */}
          <footer
            style={{
              position: "sticky",
              bottom: 0,
              width: "100%",
              background: "rgba(17, 42, 78, 0.5)",
              borderTop: "1px solid #ddd",
              padding: "12px",
              borderRadius: "8px 8px 0 0",
            }}
          >
            <div
              style={{
                maxWidth: "700px",
                margin: "0 auto",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "#fff",
                borderRadius: "30px",
                padding: "6px 12px",
              }}
            >
              <input
                className="form-control border-0 shadow-none"
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{ flex: 1, outline: "none", boxShadow: "none", border: "none" }}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                disabled={isWaitingForBot}
              />
              <button
                onClick={sendMessage}
                disabled={isWaitingForBot}
                style={{
                  background: "rgba(17, 42, 78, 1)",
                  border: "none",
                  color: "#fff",
                  padding: "8px 12px",
                  borderRadius: "50%",
                  cursor: isWaitingForBot ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FiSend size={20} />
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
