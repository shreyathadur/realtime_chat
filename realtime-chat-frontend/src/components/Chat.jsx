import { useState, useEffect, useRef } from "react";
import { connectWebSocket, sendMessage, sendTypingEvent, isConnected, disconnectWebSocket } from "../services/websocket.js";

function Chat({ user }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [activeUsers, setActiveUsers] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const [error, setError] = useState(null);
  
  // Typing indicators: map of { username: timeoutId }
  const [typingUsers, setTypingUsers] = useState({});
  const typingUserTimeoutsRef = useRef({});
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUsers]);

  useEffect(() => {
    console.log("🎯 Chat component loaded for user:", user);
    let connectionTimeout;
    let mounted = true;

    const handleMessageReceived = (msg) => {
      console.log("✅ Message received:", msg);
      if (mounted) {
        setMessages((prev) => [...prev, msg]);
        
        // Update active users if present in the message payload
        if (msg.activeUsers) {
          setActiveUsers(msg.activeUsers);
        }
      }
    };

    const handleTypingReceived = (sender) => {
      if (!mounted || sender === user) return;
      
      setTypingUsers((prev) => {
        const newTyping = { ...prev };
        newTyping[sender] = true;
        return newTyping;
      });

      // Clear existing timeout for this user
      if (typingUserTimeoutsRef.current[sender]) {
        clearTimeout(typingUserTimeoutsRef.current[sender]);
      }

      // Hide typing indicator after 2 seconds of inactivity
      typingUserTimeoutsRef.current[sender] = setTimeout(() => {
        if (mounted) {
          setTypingUsers((prev) => {
            const newTyping = { ...prev };
            delete newTyping[sender];
            return newTyping;
          });
        }
      }, 2000);
    };

    const handleError = (err) => {
      console.error("🔴 Connection error:", err?.message || err);
      if (mounted) {
        setError("Connection error: " + (err?.message || "Check console"));
        setConnectionStatus("disconnected");
      }
    };

    console.log("🔌 Starting WebSocket connection...");
    connectWebSocket(user, handleMessageReceived, handleTypingReceived, handleError);

    const interval = setInterval(() => {
      if (!mounted) return;
      const connected = isConnected();
      if (connected) {
        setConnectionStatus("connected");
        setError(null);
        if (connectionTimeout) clearTimeout(connectionTimeout);
      } else {
        setConnectionStatus("connecting");
      }
    }, 300);

    connectionTimeout = setTimeout(() => {
      if (mounted && !isConnected()) {
        setError("Connection timeout - please refresh and try again");
        setConnectionStatus("disconnected");
      }
    }, 60000);

    return () => {
      mounted = false;
      clearInterval(interval);
      if (connectionTimeout) clearTimeout(connectionTimeout);
      disconnectWebSocket();
      
      // Clear all typing timeouts
      Object.values(typingUserTimeoutsRef.current).forEach(clearTimeout);
    };
  }, [user]);

  const handleSend = () => {
    if (message.trim() !== "") {
      sendMessage(user, message);
      setMessage("");
    }
  };

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
    // Throttle typing events: send one every time user types, but backend handles noise
    sendTypingEvent(user);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = (msg, i) => {
    if (msg.type === "JOIN" || msg.type === "LEAVE") {
      const isJoin = msg.type === "JOIN";
      return (
        <div key={i} style={{ 
          margin: "16px 0", 
          textAlign: "center",
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center" 
        }}>
          <span style={{
            backgroundColor: isJoin ? "rgba(40, 167, 69, 0.1)" : "rgba(220, 53, 69, 0.1)",
            color: isJoin ? "#28a745" : "#dc3545",
            padding: "4px 12px",
            borderRadius: "16px",
            fontSize: "0.8rem",
            fontWeight: "500",
            display: "inline-flex",
            alignItems: "center",
            gap: "5px"
          }}>
            {isJoin ? "🚀" : "👋"} <strong>{msg.sender}</strong> {msg.content}
          </span>
        </div>
      );
    }

    const isMe = msg.sender === user;
    
    return (
      <div key={i} style={{ 
        display: "flex", 
        flexDirection: "column",
        alignItems: isMe ? "flex-end" : "flex-start",
        marginBottom: "16px" 
      }}>
        {!isMe && (
          <span style={{ fontSize: "0.75rem", color: "#6c757d", marginLeft: "4px", marginBottom: "4px", fontWeight: "600" }}>
            {msg.sender}
          </span>
        )}
        <div style={{
          maxWidth: "75%",
          padding: "10px 14px",
          backgroundColor: isMe ? "#007AFF" : "#E9ECEF",
          color: isMe ? "white" : "#212529",
          borderRadius: "18px",
          borderBottomRightRadius: isMe ? "4px" : "18px",
          borderBottomLeftRadius: isMe ? "18px" : "4px",
          boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
          lineHeight: "1.4"
        }}>
          {msg.content}
        </div>
        <span style={{ fontSize: "0.65rem", color: "#adb5bd", marginTop: "4px", marginColor: isMe ? "marginRight" : "marginLeft" }}>
          {formatTime(msg.timestamp)}
        </span>
      </div>
    );
  };

  return (
    <div style={{ 
      display: "flex", 
      height: "100vh", 
      width: "100vw", 
      backgroundColor: "#f8f9fa",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    }}>
      
      {/* Sidebar - Active Users */}
      <div style={{
        width: "280px",
        backgroundColor: "white",
        borderRight: "1px solid #dee2e6",
        display: "flex",
        flexDirection: "column",
        boxShadow: "2px 0 5px rgba(0,0,0,0.02)"
      }}>
        <div style={{ padding: "20px", borderBottom: "1px solid #dee2e6", backgroundColor: "#007AFF" }}>
          <h2 style={{ margin: 0, fontSize: "1.2rem", color: "white", fontWeight: "600" }}>
            Group Chat
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "8px" }}>
            <div style={{
              width: "8px", height: "8px", borderRadius: "50%",
              backgroundColor: connectionStatus === "connected" ? "#4cd964" : (connectionStatus === "connecting" ? "#ffcc00" : "#ff3b30")
            }} />
            <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.9)", fontWeight: "500" }}>
              {connectionStatus === "connected" ? "Connected" : (connectionStatus === "connecting" ? "Connecting..." : "Disconnected")}
            </span>
          </div>
        </div>
        
        <div style={{ padding: "16px 20px", flex: 1, overflowY: "auto" }}>
          <h3 style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "#6c757d", letterSpacing: "1px", marginBottom: "16px" }}>
            Online Users ({activeUsers.length})
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {activeUsers.map((activeUser, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                 <div style={{ 
                   width: "36px", height: "36px", 
                   borderRadius: "50%", 
                   backgroundColor: activeUser === user ? "#e6f2ff" : "#f1f3f5",
                   color: activeUser === user ? "#007AFF" : "#495057",
                   display: "flex", justifyContent: "center", alignItems: "center",
                   fontWeight: "bold", fontSize: "14px"
                 }}>
                   {activeUser.charAt(0).toUpperCase()}
                 </div>
                 <div>
                   <span style={{ fontWeight: activeUser === user ? "600" : "500", color: "#343a40" }}>
                     {activeUser} {activeUser === user && "(You)"}
                   </span>
                   {typingUsers[activeUser] && (
                     <div style={{ fontSize: "0.7rem", color: "#007AFF", fontStyle: "italic", marginTop: "2px" }}>
                       typing...
                     </div>
                   )}
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        
        {/* Error Banner */}
        {error && (
          <div style={{ padding: "10px", backgroundColor: "#ff3b30", color: "white", textAlign: "center", fontSize: "0.9rem" }}>
            {error}
          </div>
        )}

        {/* Message History */}
        <div style={{ 
          flex: 1, 
          overflowY: "auto", 
          padding: "24px 40px",
          display: "flex",
          flexDirection: "column"
        }}>
          {messages.length === 0 ? (
             <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", color: "#adb5bd" }}>
               <div style={{ fontSize: "3rem", marginBottom: "16px" }}>💬</div>
               <p style={{ fontSize: "1.1rem", fontWeight: "500" }}>It's quiet in here...</p>
               <p style={{ fontSize: "0.9rem" }}>Send a message to start the conversation.</p>
             </div>
          ) : (
            messages.map((msg, i) => renderMessage(msg, i))
          )}
          
          {/* Typing Indicator Bubble */}
          {Object.keys(typingUsers).length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <div style={{
                padding: "8px 14px",
                backgroundColor: "#E9ECEF",
                borderRadius: "18px",
                borderBottomLeftRadius: "4px",
                color: "#6c757d",
                fontSize: "0.85rem",
                fontStyle: "italic"
              }}>
                <span style={{ fontWeight: "600" }}>{Object.keys(typingUsers).join(", ")}</span> {Object.keys(typingUsers).length > 1 ? "are" : "is"} typing...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div style={{ 
          padding: "20px 40px", 
          backgroundColor: "white", 
          borderTop: "1px solid #dee2e6"
        }}>
          <div style={{ 
            display: "flex", 
            gap: "12px", 
            backgroundColor: "#f1f3f5", 
            padding: "8px 12px", 
            borderRadius: "24px",
            alignItems: "center"
          }}>
            <input
              type="text"
              value={message}
              onChange={handleMessageChange}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
              disabled={connectionStatus !== "connected"}
              style={{ 
                flex: 1, 
                padding: "8px 12px", 
                backgroundColor: "transparent",
                border: "none", 
                outline: "none",
                fontSize: "1rem",
                color: "#212529"
              }}
            />
            <button 
              onClick={handleSend}
              disabled={connectionStatus !== "connected" || !message.trim()}
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: message.trim() && connectionStatus === "connected" ? "#007AFF" : "transparent",
                color: message.trim() && connectionStatus === "connected" ? "white" : "#adb5bd",
                border: "none",
                borderRadius: "50%",
                cursor: message.trim() && connectionStatus === "connected" ? "pointer" : "default",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                transition: "all 0.2s ease"
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
