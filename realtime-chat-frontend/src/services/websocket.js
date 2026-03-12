import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient = null;
let connectionCallback = null;
let errorCallback = null;
let typingCallback = null;
let currentUser = null;
let subscribed = false;

function getWebSocketUrl() {
  const protocol = window.location.protocol === "https:" ? "https:" : "http:";
  const host = window.location.host;
  
  if (window.location.hostname === "localhost" && window.location.port === "5173") {
    return "http://localhost:8080/ws";
  }
  
  return `${protocol}//${host}/ws`;
}

export const connectWebSocket = (username, onMessageReceived, onTypingReceived, onError) => {
  currentUser = username;
  connectionCallback = onMessageReceived;
  typingCallback = onTypingReceived;
  errorCallback = onError;
  subscribed = false;

  console.log("🔌 Connecting WebSocket for:", username);
  const wsUrl = getWebSocketUrl();
  console.log("📡 URL:", wsUrl);

  try {
    const socket = new SockJS(wsUrl);

    stompClient = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: (frame) => {
        console.log("✅ STOMP Connected!");
        
        // Subscribe first
        const subscription = stompClient.subscribe("/topic/messages", (message) => {
          try {
            const body = JSON.parse(message.body);
            console.log("📬 Message:", body);
            if (body.type === "TYPING") {
              if (typingCallback) typingCallback(body.sender);
            } else {
              if (connectionCallback) connectionCallback(body);
            }
          } catch (e) {
            console.error("❌ Parse error:", e);
          }
        });

        subscribed = true;
        console.log("✅ Subscribed & ready");

        // Send join after subscription
        setTimeout(() => {
          if (stompClient && stompClient.connected) {
            stompClient.publish({
              destination: "/app/join",
              body: JSON.stringify({ sender: username, type: "JOIN" }),
            });
          }
        }, 100);
      },
      onStompError: (frame) => {
        console.error("❌ STOMP Error:", frame);
        if (errorCallback) {
          errorCallback(new Error(frame.body || "STOMP error"));
        }
      },
      onWebSocketError: (error) => {
        console.error("❌ WebSocket Error:", error);
        if (errorCallback) {
          errorCallback(error);
        }
      },
    });

    console.log("🚀 Activating...");
    stompClient.activate();
  } catch (error) {
    console.error("❌ Connection error:", error);
    if (errorCallback) {
      errorCallback(error);
    }
  }
};

export const sendMessage = (sender, content) => {
  if (!stompClient?.connected || !subscribed) {
    console.error("❌ Not connected");
    return;
  }

  try {
    console.log("📤 Sending:", { sender, content });
    stompClient.publish({
      destination: "/app/chat",
      body: JSON.stringify({ sender, content, type: "CHAT" }),
    });
  } catch (error) {
    console.error("❌ Send error:", error);
  }
};

export const sendTypingEvent = (sender) => {
  if (!stompClient?.connected || !subscribed) return;

  try {
    stompClient.publish({
      destination: "/app/typing",
      body: JSON.stringify({ sender, content: "", type: "TYPING" }),
    });
  } catch (error) {
    console.error("❌ Typing send error:", error);
  }
};

export const disconnectWebSocket = () => {
  try {
    if (stompClient?.connected && subscribed) {
      stompClient.publish({
        destination: "/app/leave",
        body: JSON.stringify({ sender: currentUser, type: "LEAVE" }),
      });
    }
    if (stompClient) {
      stompClient.deactivate();
      stompClient = null;
      subscribed = false;
    }
  } catch (error) {
    console.error("❌ Disconnect error:", error);
  }
};

export const isConnected = () => {
  return stompClient?.connected && subscribed;
};


