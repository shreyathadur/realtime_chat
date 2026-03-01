# 🚀 Real-Time Chat - Quick Start Guide

## ✅ Production JAR Ready!

**JAR Location:**
```
realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

**Size:** 26 MB (includes frontend + backend + all dependencies)

---

## 🎯 Run in 3 Commands

### **Command 1: Find Your IP Address**

**Windows:**
```powershell
ipconfig
```
Look for "IPv4 Address" - typically `192.168.1.x` or `10.0.0.x`

**macOS/Linux:**
```bash
ifconfig | grep "inet "
# or
hostname -I
```

### **Command 2: Run the JAR**

```bash
cd realtime-chat
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

**Expected Output:**
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
  =========|_|==============|___/=/_/_/_/

 :: Spring Boot :: (v3.5.11)

2026-03-01T17:30:21.123+05:30 INFO ... Tomcat started on port 8080
```

### **Command 3: Open in Browser**

**Local Access:**
```
http://localhost:8080
```

**Network Access (from other devices):**
```
http://YOUR_IP:8080
```

**Example:**
```
http://192.168.1.100:8080
```

---

## 💬 Using the Chat

### **Single User Test**
1. Open `http://localhost:8080`
2. Enter username (e.g., "Alice")
3. Click "Join Chat"
4. See the chat interface

### **Multi-User Test (Same Machine)**
1. Open `http://localhost:8080` in **Chrome**
   - Login as "Alice"
2. Open `http://localhost:8080` in **Firefox**
   - Login as "Bob"
3. Send messages from either browser
4. See messages appear instantly in both! 🎉

### **Multi-Device Test (Network)**
1. **Device A (Your PC):**
   ```bash
   java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
   ```

2. **Device B (Laptop/Mobile):**
   - Open browser: `http://DEVICE_A_IP:8080`
   - Ex: `http://192.168.1.100:8080`
   - Login with username

3. **Device C (Another Device):**
   - Same as Device B
   - Use different username

4. All devices chat in real-time! 🚀

---

## 🎨 UI Features

### **Login Screen**
- Enter username
- Click "Join Chat"

### **Chat Screen**
- **Green bar** = Connected ✅
- **Yellow bar** = Connecting ⏳
- **Red bar** = Disconnected ❌
- Message box with send button
- Message history with timestamps
- System messages (green) for joins
- System messages (red) for leaves

---

## 📊 What's Included in JAR

✅ React frontend (optimized)
✅ Spring Boot backend
✅ WebSocket/STOMP server
✅ Message routing
✅ Static file serving
✅ CORS configuration
✅ All required libraries
✅ Embedded Tomcat server

**That's it!** Just Java + this JAR = full chat app

---

## 🔄 How It Works

```
Browser 1               Browser 2
   |                       |
   | WebSocket              | WebSocket
   | Connection             | Connection
   |                        |
    \                      /
     \                    /
      \  Port 8080       /
       \                /
        \              /
    ┌──────────────────────┐
    │  Spring Boot Server  │
    │                      │
    │ WebSocket Endpoint   │
    │ Message Broker       │
    │ Static Files         │
    └──────────────────────┘
           |        |
          Broadcast Messages
        to all connected clients
```

---

## ⚙️ Technical Details

### **Server Configuration**
- **Port:** 8080
- **Context Path:** /
- **Protocol:** HTTP + WebSocket

### **WebSocket Endpoints**
- **Connect:** `/ws`
- **Send Chat:** `/app/chat`
- **Send Join:** `/app/join`
- **Send Leave:** `/app/leave`
- **Subscribe:** `/topic/messages`

### **Message Flow**
1. User sends message (via `/app/chat`)
2. Backend receiver processes
3. Broadcasts to `/topic/messages`
4. All subscribed clients receive instantly

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot connect to localhost" | Is JAR running? Check console |
| "Connection refused" | Port 8080 blocked by firewall |
| "Messages not syncing" | All users on same IP:port? |
| "Can't connect from other PC" | Check your IP (not localhost) |
| JAR won't start | Java 17+ installed? Try `java -version` |

---

## 📝 Build Process (If You Want to Modify Code)

```bash
# 1. Change frontend code
# Edit: realtime-chat-frontend/src/**/*.jsx

# 2. Rebuild frontend
cd realtime-chat-frontend
npm run build
cd ..

# 3. Copy to backend
cp -r realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# 4. Rebuild JAR
cd realtime-chat-backend
mvn package -DskipTests
cd ..

# 5. Run new JAR
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

---

## 🎯 Common Scenarios

### **Scenario 1: Demo at Home**
```bash
java -jar realtime-chat-backend-0.0.1-SNAPSHOT.jar
# Open: http://localhost:8080
# Invite friends on same WiFi to: http://YOUR_IP:8080
```

### **Scenario 2: Team Meeting**
```bash
# Run on one laptop
java -jar realtime-chat-backend-0.0.1-SNAPSHOT.jar

# Multiple people open in browsers
http://LAPTOP_IP:8080
# Everyone has different username
# Chat in real-time!
```

### **Scenario 3: Personal Testing**
```bash
# Terminal 1
java -jar realtime-chat-backend-0.0.1-SNAPSHOT.jar

# Terminal 2 (or new window)
# Open multiple browsers/tabs
http://localhost:8080  # in Chrome
http://localhost:8080  # in Firefox
# Test with different usernames
```

---

## 💾 Backup & Sharing

### **Share with Others**
```
Email/Share this file:
  realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar

They just need Java 17+ to run it!
```

### **Backup**
```bash
# Copy JAR to safe location
cp realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar ~/backups/
```

---

## ✨ You're All Set!

**Your production real-time chat app is ready.**

### **Next Steps:**
1. ✅ Run: `java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar`
2. ✅ Open: `http://localhost:8080`
3. ✅ Test with multiple users
4. ✅ Share with friends on your network!

---

## 📚 More Information

- **Full deployment guide:** See `DEPLOYMENT.md`
- **Project info:** See `README.md`
- **Source code:** Explore `realtime-chat-frontend/` and `realtime-chat-backend/`

---

## 🎉 Enjoy Real-Time Chatting!

Built with React ❤️ Spring Boot

