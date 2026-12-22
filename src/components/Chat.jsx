
import { useState, useEffect, useRef } from "react";
import Message from "./Message";
import "./Chat.css";

function Chat() {

  // Store messages
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chatMessages");

    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        text: "Hello! Welcome to our chat.",
        sender: "received",
        time: new Date().toLocaleTimeString()
      }
    ];
  });

  // Store input text
  const [input, setInput] = useState("");

  // Reference for automatic scrolling
  const bottomRef = useRef(null);

  // Save messages in localStorage
  useEffect(() => {
    localStorage.setItem(
      "chatMessages",
      JSON.stringify(messages)
    );
  }, [messages]);

  // Automatically scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  // Generate reply based on user message
  const receiveMessage = (userMessage) => {

    const msg = userMessage.toLowerCase().trim();

    let reply = "";

    if (msg.includes("hello") || msg.includes("hi")) {
      reply = "Hello! How are you?";
    }
    else if (msg.includes("good")) {
      reply = "That's great! What are you doing?";
    }
    else if (msg.includes("how are you")) {
      reply = "I'm doing great! Thanks for asking.";
    }
    else if (msg.includes("bye")) {
      reply = "Goodbye! Have a nice day!";
    }
    else if (msg.includes("thank")) {
      reply = "You're welcome!";
    }
    else if (msg.includes("name")) {
      reply = "I'm your chat assistant!";
    }
    else if (msg.includes("help")) {
      reply = "Sure! How can I help you?";
    }
    else if (msg.includes("what")) {
      reply = "That's an interesting question!";
    }
    else {
      reply = "Interesting! Tell me more.";
    }

    const newMessage = {
      id: Date.now(),
      text: reply,
      sender: "received",
      time: new Date().toLocaleTimeString()
    };

    setMessages((prev) => [...prev, newMessage]);
  };

  // Send message
  const sendMessage = () => {

    if (input.trim() === "") return;

    const userText = input.trim();

    const newMessage = {
      id: Date.now(),
      text: userText,
      sender: "sent",
      time: new Date().toLocaleTimeString()
    };

    setMessages((prev) => [...prev, newMessage]);

    setInput("");

    // Generate automatic reply after 1 second
    setTimeout(() => {
      receiveMessage(userText);
    }, 1000);
  };

  // Clear chat
  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="chat-container">

      {/* Chat Header */}
      <div className="chat-header">
        <div>
          <h2>Real-Time Chat</h2>
          <p>● Online</p>
        </div>

        <button onClick={clearChat}>
          Clear Chat
        </button>
      </div>

      {/* Display Messages */}
      <div className="messages">

        {messages.map((msg) => (
          <Message
            key={msg.id}
            message={msg}
          />
        ))}

        <div ref={bottomRef}></div>

      </div>

      {/* Message Input */}
      <div className="chat-input">

        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>
  );
}

export default Chat;
