# 🚀 Real-Time Chat Application

A fully functional real-time chat application built with **React + Spring Boot WebSocket** that allows multiple users to chat in real-time across a local network.

## ✨ Features

- ✅ **Real-time messaging** - Messages delivered instantly using WebSocket/STOMP
- ✅ **Multi-user support** - Multiple users can connect from different devices
- ✅ **User join/leave notifications** - See who joins and leaves the chat
- ✅ **Message timestamps** - All messages show exact send time
- ✅ **Connection status** - Visual indicator showing connection state
- ✅ **Responsive UI** - Works on desktop, tablet, and mobile
- ✅ **Production-ready** - Frontend + backend bundled in single JAR
- ✅ **Network accessible** - Run on local network IP for multi-device access

---

## 🏗️ Architecture

```
┌─────────────────────────────────────┐
│  Frontend (React)                   │
│  - Real-time chat UI               │
│  - Message display                 │
│  - Connection management           │
└─────────────────────────────────────┘
           ↓ WebSocket ↓
┌─────────────────────────────────────┐
│  Backend (Spring Boot)              │
│  - WebSocket/STOMP server          │
│  - Message routing & broadcast     │
│  - Serves frontend static files    │
└─────────────────────────────────────┘
           ↓ TCP Port 8080 ↓
┌─────────────────────────────────────┐
│  Server (Fixed IP or Network IP)   │
│  - Local: http://localhost:8080    │
│  - Network: http://192.168.x.x:8080│
└─────────────────────────────────────┘
```

---

## 🚀 Quick Start

### **Option 1: Direct JAR (Fastest - Recommended)**

```bash
# Download or build the JAR file
java -jar realtime-chat-backend-0.0.1-SNAPSHOT.jar

# Open browser
# Local: http://localhost:8080
# Network: http://YOUR_IP:8080
```

### **Option 2: Development (Local Testing)**

```bash
# Terminal 1: Start Backend
cd realtime-chat-backend
mvn spring-boot:run

# Terminal 2: Start Frontend Dev Server
cd realtime-chat-frontend
npm install
npm run dev

# Open browser: http://localhost:5173
```

---

## 📦 Project Structure

```
realtime-chat/
├── realtime-chat-backend/          # Spring Boot backend
│   ├── src/main/java/com/chat/realtime_chat_backend/
│   │   ├── config/
│   │   │   ├── SecurityConfig.java     # CORS & security
│   │   │   └── WebSocketConfig.java    # WebSocket endpoints
│   │   ├── controller/
│   │   │   └── ChatController.java     # Message handling
│   │   ├── model/
│   │   │   └── Message.java            # Message POJO
│   │   └── RealtimeChatBackendApplication.java
│   ├── src/main/resources/
│   │   ├── application.properties      # Server config
│   │   └── static/                     # Frontend files (after build)
│   └── pom.xml                         # Maven config
│
├── realtime-chat-frontend/         # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Chat.jsx               # Chat interface
│   │   │   └── Login.jsx              # Login form
│   │   ├── services/
│   │   │   └── websocket.js           # WebSocket client
│   │   └── App.jsx & main.jsx
│   ├── vite.config.js                # Vite configuration
│   └── package.json                  # Dependencies
│
├── DEPLOYMENT.md                    # Detailed deployment guide
└── README.md                         # This file
```

---

## 🔧 Build from Source

### **Prerequisites**
- Java 17+ (Download from oracle.com)
- Node.js 16+ (Download from nodejs.org)
- Maven 3.6+ (Download from maven.apache.org)

### **Build Steps**

```bash
# 1. Build Frontend
cd realtime-chat-frontend
npm install
npm run build
cd ..

# 2. Copy Frontend to Backend
# Windows PowerShell:
Remove-Item -Force -Recurse realtime-chat-backend/src/main/resources/static/* -ErrorAction SilentlyContinue
Copy-Item -Recurse realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# macOS/Linux:
rm -rf realtime-chat-backend/src/main/resources/static/*
cp -r realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# 3. Build Backend
cd realtime-chat-backend
mvn clean package -DskipTests
cd ..

# 4. Run
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

**Output:** JAR file at `realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar`

---

## 🌐 Network Access

### **Find Your IP Address**

**Windows:**
```bash
ipconfig
# Look for "IPv4 Address" (usually 192.168.x.x or 10.x.x.x)
```

**macOS:**
```bash
ifconfig | grep "inet "
```

**Linux:**
```bash
hostname -I
```

### **Access from Different Devices**

1. **Device A:** Run JAR → `java -jar realtime-chat-backend-0.0.1-SNAPSHOT.jar`
2. **Device B:** Open browser → `http://DEVICE_A_IP:8080`
3. **Device C:** Open browser → `http://DEVICE_A_IP:8080`
4. All users login with different usernames and start chatting!

---

## 💬 How to Use

### **Login**
1. Enter your username
2. Click "Join Chat"
3. See notification that you joined

### **Send Messages**
1. Type message in input box
2. Press Enter or click Send button
3. Message appears instantly for all connected users

### **Connection Indicator**
- 🟢 **Green** - Connected and ready
- 🟡 **Yellow** - Connecting...
- 🔴 **Red** - Disconnected

### **System Messages**
- Info messages (green) show when users join
- Info messages (red) show when users leave

---

## 🔐 Security & Production

### **Features**
- ✅ CORS configured for network access
- ✅ WebSocket endpoint secured
- ✅ No authentication required (for local network)
- ✅ Session-based user tracking

### **For Production (Internet)**
If exposing to internet, add:
- JWT authentication
- IP whitelist
- SSL/TLS encryption
- Database for message persistence
- Load balancing

---

## 🛠️ Technologies Used

### **Frontend**
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19.2.0 | UI framework |
| Vite | 7.3.1 | Build tool |
| SockJS | 1.6.1 | WebSocket client |
| STOMP | 7.0.0 | Protocol for messaging |

### **Backend**
| Technology | Version | Purpose |
|-----------|---------|---------|
| Spring Boot | 3.5.11 | Application framework |
| Spring WebSocket | 3.5.11 | WebSocket support |
| Spring Security | 3.5.11 | Security |
| Maven | 3.6+ | Build automation |
| Tomcat | 10.1.52 | Application server |

---

## 📊 Message Protocol

### **Message Types**

**CHAT** - Regular user message
```json
{
  "sender": "Alice",
  "content": "Hello everyone!",
  "type": "CHAT",
  "timestamp": 1698765432123
}
```

**JOIN** - User joined notification
```json
{
  "sender": "Bob",
  "content": "Bob joined the chat",
  "type": "JOIN",
  "timestamp": 1698765432124
}
```

**LEAVE** - User left notification
```json
{
  "sender": "Charlie",
  "content": "Charlie left the chat",
  "type": "LEAVE",
  "timestamp": 1698765432125
}
```

### **WebSocket Endpoints**

| Endpoint | Purpose |
|----------|---------|
| `/ws` | Main WebSocket connection point |
| `/app/chat` | Send chat messages |
| `/app/join` | Send join notification |
| `/app/leave` | Send leave notification |
| `/topic/messages` | Subscribe to all messages |

---

## 🐛 Troubleshooting

### **"Cannot reach localhost:8080" or "Connection refused"**
- ✅ Ensure backend JAR is running
- ✅ Check firewall allows port 8080
- ✅ Verify Java is installed (try `java -version`)

### **"WebSocket connection failed"**
- ✅ Backend must be running
- ✅ Port 8080 must be accessible
- ✅ Check browser console (F12) for error messages
- ✅ Try refreshing the page

### **Messages not syncing across tabs/devices**
- ✅ Verify all users connected to **same IP:port**
- ✅ Check network connectivity
- ✅ Refresh browser if connection lost
- ✅ Check backend logs for errors

### **Can't connect from other devices**
- ✅ Find correct IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
- ✅ Try `http://192.168.1.x:8080` instead of `localhost:8080`
- ✅ Check firewall allows incoming connections on port 8080
- ✅ Ensure all devices on same WiFi network

---

## 📋 System Requirements

| Requirement | Minimum | Recommended |
|------------|---------|------------|
| Java | 17 | 17 LTS or newer |
| Node.js | 16 | 18 LTS or newer |
| RAM | 512 MB | 1+ GB |
| Disk | 200 MB | 500+ MB |
| Network | Local LAN | Gigabit LAN |

---

## 🚀 Deployment Options

### **Option 1: Local Machine (Development)**
- ✅ Fastest setup
- ✅ Best for testing
- ❌ Only accessible on same machine

```bash
java -jar realtime-chat-backend-0.0.1-SNAPSHOT.jar
# Access: http://localhost:8080
```

### **Option 2: Local Network**
- ✅ Multiple devices can access
- ✅ Easy to use
- ✅ Good for team collaboration
- ✅ No internet needed

```bash
java -jar realtime-chat-backend-0.0.1-SNAPSHOT.jar
# Access: http://YOUR_IP:8080
```

### **Option 3: Docker (Optional)**
Create `Dockerfile`:
```dockerfile
FROM openjdk:17-jdk-slim
COPY realtime-chat-backend/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app.jar"]
```

Build and run:
```bash
docker build -t realtime-chat .
docker run -p 8080:8080 realtime-chat
```

---

## 📝 Environment Variables (Optional)

Set custom port (override default 8080):
```bash
java -jar realtime-chat-backend-0.0.1-SNAPSHOT.jar --server.port=9000
```

---

## 📖 Full Documentation

See **DEPLOYMENT.md** for:
- Detailed step-by-step build instructions
- Configuration details
- Production checklist
- Advanced troubleshooting

---

## 🤝 Contributing

To improve the application:
1. Modify code in `realtime-chat-frontend/src/` or `realtime-chat-backend/src/`
2. Test locally with separate dev servers
3. Rebuild and test production JAR
4. Submit changes

---

## 📄 License

This project is provided as-is for educational and personal use.

---

## 🎉 Enjoy Real-Time Chatting!

Built with ❤️ using React & Spring Boot

**Questions?** Check DEPLOYMENT.md or review source code comments.

#   r e a l t i m e _ c h a t  
 