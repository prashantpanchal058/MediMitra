import React from "react";
import openIcon from "../src/assets/open.svg";

const Sidebar = ({ isOpen, toggleSidebar, isMobile, chatHistory, activeChatId, setActiveChatId }) => {
    const Icon = <img src={openIcon} alt="toggle" width="20" height="20" />;

    const toggleBtnStyle = {
        width: "40px",
        height: "40px",
        padding: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(17, 42, 78, 0.5)",
        border: "none",
        borderRadius: "6px",
        position: "fixed",
        top: "20px",
        left: "10px",
        zIndex: 3100,
    };

    return (
        <>
            <div
                className="text-white vh-100 d-flex flex-column"
                style={{
                    width: isMobile ? (isOpen ? "280px" : "0") : isOpen ? "280px" : "70px",
                    position: "fixed",
                    top: 0,
                    left: 0,
                    backgroundColor: "rgba(17, 42, 78, 0.8)",
                    transition: "width 0.3s ease, left 0.3s ease",
                    overflow: "hidden",
                    zIndex: 3000,
                    boxShadow: isMobile && isOpen ? "2px 0 12px rgba(0,0,0,0.3)" : "none",
                }}
            >
                {isOpen && (
                    <div className="d-flex flex-column flex-grow-1 h-100">
                        {/* Menu */}
                        <div className="p-3 border-bottom">
                            <ul className="nav flex-column" style={{ marginTop: "60px" }}>
                                <li className="nav-item mb-2"><a href="#" className="nav-link text-white">Home</a></li>
                                <li className="nav-item mb-2"><a href="#" className="nav-link text-white">Connectivity</a></li>
                                <li className="nav-item mb-2"><a href="#" className="nav-link text-white">Features</a></li>
                                <li className="nav-item mb-2"><a href="#" className="nav-link text-white">Service</a></li>
                            </ul>
                        </div>

                        {/* Chat History */}
                        <div
                            className="flex-grow-1 p-3"
                            style={{ overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px" }}
                        >
                            <h5 className="mb-2">Chat History</h5>
                            <ul className="list-unstyled">
                                {chatHistory.map((chat) => (
                                    <li
                                        key={chat.id}
                                        onClick={() => setActiveChatId(chat.id)}
                                        style={{
                                            background: chat.id === activeChatId ? "rgba(17, 42, 78, 0.9)" : "rgba(17, 42, 78, 0.5)",
                                            color: "#e5e5e5",
                                            borderRadius: "8px",
                                            padding: "8px 12px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        {chat.title}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>

            {/* Toggle Button */}
            <button onClick={toggleSidebar} style={toggleBtnStyle}>
                {Icon}
            </button>
        </>
    );
};

export default Sidebar;
