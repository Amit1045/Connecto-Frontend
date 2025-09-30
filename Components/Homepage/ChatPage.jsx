import React, { useState, useRef, useEffect } from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle"; // MUI user icon

function ChatPage() {
  const [messages, setMessages] = useState([
    { sender: "Amit", text: "Hey! How are you?" },
    { sender: "Rahul", text: "I am good, thanks! How about you?" },
    { sender: "Amit", text: "Doing well! Are you free this weekend?" },
    { sender: "Rahul", text: "I am good, thanks! How about you?" },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Scroll to bottom when a new message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (newMessage.trim() === "") return;
    setMessages([...messages, { sender: "Amit", text: newMessage }]);
    setNewMessage("");
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gray-800 text-white p-4 font-bold text-lg">
        Chat with Rahul
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, index) => {
          const isCurrentUser = msg.sender === "Amit";
          return (
            <div
              key={index}
              className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}
            >
              {!isCurrentUser && (
                <div className="flex flex-col items-center mr-2 text-gray-700">
                  <AccountCircleIcon fontSize="large" />
                  <span className="text-xs mt-1">{msg.sender}</span>
                </div>
              )}

              <div
                className={`px-4 py-2 rounded-lg max-w-xs break-words ${
                  isCurrentUser
                    ? "bg-fuchsia-500 text-white rounded-br-none"
                    : "bg-gray-300 text-gray-900 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>

              {isCurrentUser && (
                <div className="flex flex-col items-center ml-2 text-gray-700">
                  <AccountCircleIcon fontSize="large" />
                  <span className="text-xs mt-1">{msg.sender}</span>
                </div>
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input box */}
      <div className="flex p-4 border-t border-gray-300 bg-white">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="ml-2 bg-fuchsia-500 hover:bg-fuchsia-600 text-white px-4 py-2 rounded-full transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatPage;
