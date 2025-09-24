import LoginPage from "../component/LoginPage.jsx"
import SignupPage from "../component/SignupPage.jsx"
import Dashboard from "../component/Dashboard.jsx"
import AuthPage from "../component/AuthPage.jsx"
import { Routes, Route } from "react-router-dom";
import Chatbot from "../component/Chatbot.jsx";
import ChatSoc from "../component/ChatSoc.jsx";
import StateChat from "../context/chat/StateChat.jsx";

function App() {

  return (
    <>
      <StateChat>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/" element={<AuthPage />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/soc" element={<ChatSoc />} />
        </Routes>
      </StateChat>
    </>
  )
}

export default App