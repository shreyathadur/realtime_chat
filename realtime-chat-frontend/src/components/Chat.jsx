import { useState, useEffect } from "react";
import { connectWebSocket, sendMessage, isConnected, disconnectWebSocket } from "../services/websocket.js";

function Chat({ user }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("🎯 Chat component loaded for user:", user);
    let connectionTimeout;
    let mounted = true;

    const handleMessageReceived = (msg) => {
      console.log("✅ Message received:", msg);
      if (mounted) {
        setMessages((prev) => [...prev, msg]);
      }
    };

    const handleError = (err) => {
      console.error("🔴 Connection error:", err?.message || err);
      if (mounted) {
        setError("Connection error: " + (err?.message || "Check console"));
        setConnectionStatus("disconnected");
      }
    };

    console.log("🔌 Starting WebSocket connection...");
    connectWebSocket(user, handleMessageReceived, handleError);

    // Check connection every 300ms
    const interval = setInterval(() => {
      if (!mounted) return;
      
      const connected = isConnected();
      if (connected) {
        console.log("✅ NOW CONNECTED!");
        setConnectionStatus("connected");
        setError(null);
        if (connectionTimeout) clearTimeout(connectionTimeout);
      } else {
        console.log("⏳ Still connecting...");
        setConnectionStatus("connecting");
      }
    }, 300);

    // Timeout after 60 seconds
    connectionTimeout = setTimeout(() => {
      if (mounted && !isConnected()) {
        console.error("❌ Connection timeout after 60 seconds");
        setError("Connection timeout - please refresh and try again");
        setConnectionStatus("disconnected");
      }
    }, 60000);

    return () => {
      console.log("🧹 Cleaning up chat component");
      mounted = false;
      clearInterval(interval);
      if (connectionTimeout) clearTimeout(connectionTimeout);
      disconnectWebSocket();
    };
  }, [user]);

  const handleSend = () => {
    if (message.trim() !== "") {
      sendMessage(user, message);
      setMessage("");
    }
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case "connected": return "#d4edda";
      case "connecting": return "#fff3cd";
      default: return "#f8d7da";
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case "connected": return "✅ Connected to Chat";
      case "connecting": return "⏳ Connecting to Chat...";
      default: return "❌ Disconnected";
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  const renderMessage = (msg, i) => {
    if (msg.type === "JOIN") {
      return (
        <div key={i} style={{ marginBottom: "8px", textAlign: "center", fontStyle: "italic", color: "#28a745" }}>
          <small>ℹ️ {msg.content}</small>
        </div>
      );
    }

    if (msg.type === "LEAVE") {
      return (
        <div key={i} style={{ marginBottom: "8px", textAlign: "center", fontStyle: "italic", color: "#dc3545" }}>
          <small>ℹ️ {msg.content}</small>
        </div>
      );
    }

    return (
      <div key={i} style={{ marginBottom: "8px" }}>
        <strong>{msg.sender}</strong> <small style={{ color: "#999" }}>({formatTime(msg.timestamp)})</small>
        <div style={{ marginLeft: "10px", paddingLeft: "10px", borderLeft: "2px solid #ddd" }}>
          {msg.content}
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h3>Welcome {user}!</h3>
      
      <div style={{ 
        padding: "10px", 
        backgroundColor: getStatusColor(),
        marginBottom: "10px",
        borderRadius: "4px",
        textAlign: "center"
      }}>
        {getStatusText()}
      </div>

      {error && (
        <div style={{
          padding: "10px",
          backgroundColor: "#f8d7da",
          marginBottom: "10px",
          borderRadius: "4px",
          color: "#721c24"
        }}>
          {error}
        </div>
      )}

      <div style={{
        border: "1px solid #ccc",
        height: "300px",
        overflowY: "auto",
        padding: "10px",
        marginBottom: "10px",
        backgroundColor: "#f9f9f9",
        borderRadius: "4px"
      }}>
        {messages.length === 0 ? (
          <p style={{ color: "#666", textAlign: "center" }}>No messages yet. Start the conversation!</p>
        ) : (
          messages.map((msg, i) => renderMessage(msg, i))
        )}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type message..."
          disabled={connectionStatus !== "connected"}
          style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button 
          onClick={handleSend}
          disabled={connectionStatus !== "connected" || !message.trim()}
          style={{
            padding: "8px 16px",
            backgroundColor: connectionStatus === "connected" ? "#007bff" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: connectionStatus === "connected" ? "pointer" : "not-allowed"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;

