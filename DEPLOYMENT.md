# Real-Time Chat Application - Deployment Guide

## 📋 Overview

This guide explains how to build, deploy, and run the Real-Time Chat Application in production where both frontend and backend run as a single Java application on port 8080.

**Architecture:**
- Frontend: Built React app served by Spring Boot (static files)
- Backend: Spring Boot with WebSocket support
- Port: Single port 8080 for everything
- Accessible: Local network via IP address

---

## 🏗️ Final Folder Structure

```
realtime-chat/
├── realtime-chat-backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/chat/realtime_chat_backend/
│   │   │   │   ├── RealtimeChatBackendApplication.java
│   │   │   │   ├── config/
│   │   │   │   │   ├── SecurityConfig.java (updated for production)
│   │   │   │   │   └── WebSocketConfig.java (updated for production)
│   │   │   │   ├── controller/
│   │   │   │   │   └── ChatController.java
│   │   │   │   └── model/
│   │   │   │       └── Message.java
│   │   │   └── resources/
│   │   │       ├── application.properties (production config)
│   │   │       └── static/                    <-- Frontend built files here
│   │   │           ├── index.html
│   │   │           ├── assets/
│   │   │           │   ├── index-*.css
│   │   │           │   └── index-*.js
│   │   │           └── vite.svg
│   │   └── test/...
│   ├── pom.xml
│   └── target/
│       └── realtime-chat-backend-0.0.1-SNAPSHOT.jar  <-- Final JAR file
└── realtime-chat-frontend/
    ├── src/
    ├── dist/                     <-- Only created during build
    ├── package.json
    └── vite.config.js
```

---

## 🔧 Step-by-Step Build & Deployment Instructions

### **Prerequisites**
- Java 17+ installed
- Node.js 16+ and npm installed
- Maven 3.6+ installed

### **Step 1: Build Frontend (from project root)**

```bash
cd realtime-chat-frontend
npm install
npm run build
cd ..
```

**Output:** Creates `realtime-chat-frontend/dist/` folder with optimized React app

---

### **Step 2: Copy Frontend to Backend (from project root)**

```bash
# Windows PowerShell:
Remove-Item -Force -Recurse realtime-chat-backend/src/main/resources/static/* -ErrorAction SilentlyContinue
Copy-Item -Recurse realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# macOS/Linux bash:
rm -rf realtime-chat-backend/src/main/resources/static/*
cp -r realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/
```

**Result:** Frontend files now at `realtime-chat-backend/src/main/resources/static/`

---

### **Step 3: Build Backend JAR (from project root)**

```bash
cd realtime-chat-backend
mvn clean package -DskipTests
cd ..
```

**Output:** `realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar`

The JAR file contains:
- ✅ Spring Boot backend
- ✅ Embedded Tomcat server
- ✅ WebSocket support
- ✅ Frontend static files
- ✅ All configurations

---

### **Step 4a: Run on Local Machine**

```bash
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

**Access:**
- Browser: http://localhost:8080
- Terminal output: Shows "Tomcat started on port 8080"

---

### **Step 4b: Run on Network (Other Devices)**

Find your machine's IP address:

**Windows:**
```bash
ipconfig
# Look for "IPv4 Address" under your network adapter
# Example: 192.168.1.100
```

**macOS/Linux:**
```bash
ifconfig
# or
hostname -I
```

Then run the application:
```bash
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

**Access from other devices:**
- Browser: `http://YOUR_IP:8080`
- Example: `http://192.168.1.100:8080`

---

## 📱 Multi-User Testing

### **Test on Same Machine (Multiple Browsers)**
1. Open `http://localhost:8080` in Chrome
2. Open `http://localhost:8080` in Firefox
3. Login with different usernames
4. Send messages - they appear instantly in both browsers

### **Test on Network (Different Devices)**
1. Open `http://YOUR_IP:8080` on Device A
2. Open `http://YOUR_IP:8080` on Device B (mobile, laptop, etc.)
3. Login with different usernames
4. Send messages - real-time sync across devices

---

## 🔐 Production Configuration

### **Backend Configuration Files**

**`application.properties` (production settings):**
```properties
spring.application.name=realtime-chat-backend
server.port=8080
server.servlet.context-path=/

# WebSocket Configuration
spring.websocket.max-text-message-size=32768
spring.websocket.max-binary-message-size=32768

# Disable dev security
spring.security.user.name=
```

### **WebSocket Configuration**
- Allows WebSocket connections from any origin
- Endpoint: `/ws`
- Topics: `/topic/messages`
- Application prefix: `/app`

### **CORS Configuration**
- Allows all HTTP methods (GET, POST, PUT, DELETE, OPTIONS)
- Allows all headers
- Allows all origins (safe because frontend is served from same server)

### **Message Types**
- `CHAT`: Regular chat messages between users
- `JOIN`: Notification when user joins
- `LEAVE`: Notification when user leaves

---

## 🚀 Production Deployment Checklist

- ✅ Frontend built with `npm run build`
- ✅ Frontend files copied to backend `src/main/resources/static/`
- ✅ Backend configured with production settings
- ✅ CORS properly configured
- ✅ WebSocket endpoints accessible
- ✅ Backend JAR created with `mvn clean package`
- ✅ JAR file runs on port 8080
- ✅ Frontend and backend bundled together
- ✅ No separate dev servers needed

---

## 🔍 Troubleshooting

**Issue: "Address already in use" on port 8080**
```bash
# Find process using port 8080
# Windows:
netstat -aon | findstr :8080

# macOS/Linux:
lsof -i :8080

# Kill the process and retry
```

**Issue: "Cannot connect to WebSocket"**
- Ensure backend is running: `http://YOUR_IP:8080` should show the chat app
- Check browser console for errors (F12 → Console)
- Verify port 8080 is accessible on your network

**Issue: "Messages not syncing across devices"**
- Ensure all users connect to the **same IP/port**
- Check network connectivity between devices
- Verify no firewalls blocking port 8080

---

## 📦 Technology Stack

### **Frontend**
- React 19.2.0
- Vite 7.3.1
- SockJS Client 1.6.1
- STOMP.js 7.0.0

### **Backend**
- Spring Boot 3.5.11
- Spring Security
- Spring WebSocket
- Maven

### **Server**
- Tomcat 10.1.52 (embedded in Spring Boot)

---

## 💾 Deployment Package

The final `realtime-chat-backend-0.0.1-SNAPSHOT.jar` file is:
- **Single executable JAR file**
- **No external dependencies needed** (except Java 17+)
- **Contains everything**: frontend + backend + server
- **Size**: ~100-150 MB (includes all libraries)

---

## 📝 Summary

### **Quick Deploy Process:**
```bash
# 1. Build frontend
cd realtime-chat-frontend && npm run build && cd ..

# 2. Copy to backend
cp -r realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# 3. Build backend
cd realtime-chat-backend && mvn clean package -DskipTests && cd ..

# 4. Run
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar

# 5. Access (local): http://localhost:8080
# 5. Access (network): http://YOUR_IP:8080
```

### **Repeat Build Process For Updates:**
Change code → npm run build → copy to static → mvn clean package → Run JAR

---

## 📞 Support

For WebSocket issues, check:
1. Browser console (F12)
2. Backend logs during runtime
3. Network connectivity between client and server
4. Port 8080 accessibility

