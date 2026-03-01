# 📋 Build & Deploy Commands - Complete Reference

> Copy and paste these commands to build and run your chat application

---

## 🔧 Prerequisites Check

Before starting, verify you have everything installed:

```bash
# Check Java
java -version
# Should show: java 17 or higher

# Check Node.js
node --version
# Should show: v16 or higher

# Check npm
npm --version
# Should show: v8 or higher

# Check Maven
mvn --version
# Should show: Apache Maven 3.6 or higher
```

---

## 📦 Build Process (Complete)

Run these commands in order from the project root directory:

```bash
# Navigate to project root
cd realtime-chat

# 1️⃣ BUILD FRONTEND
echo "=== Building Frontend ==="
cd realtime-chat-frontend
npm install
npm run build
cd ..

# 2️⃣ COPY FRONTEND TO BACKEND (Windows PowerShell)
echo "=== Copying Frontend to Backend ==="
Remove-Item -Force -Recurse realtime-chat-backend/src/main/resources/static/* -ErrorAction SilentlyContinue
Copy-Item -Recurse realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# 2️⃣ COPY FRONTEND TO BACKEND (macOS/Linux)
# Uncomment if using macOS or Linux instead of Windows
# echo "=== Copying Frontend to Backend ==="
# rm -rf realtime-chat-backend/src/main/resources/static/*
# cp -r realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# 3️⃣ BUILD BACKEND JAR
echo "=== Building Backend JAR ==="
cd realtime-chat-backend
mvn package -DskipTests
cd ..

echo "✅ BUILD COMPLETE!"
echo "JAR Location: realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar"
```

---

## ▶️ Run the Application

### **Option 1: Run with Default Port (8080)**
```bash
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

### **Option 2: Run with Custom Port**
```bash
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar --server.port=9000
```

### **Expected Output:**
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/

 :: Spring Boot :: (v3.5.11)

2026-03-01T17:30:21.123+05:30  INFO ... Tomcat initialized with port 8080
2026-03-01T17:30:22.456+05:30  INFO ... Tomcat started on port 8080 (http)
2026-03-01T17:30:23.789+05:30  INFO ... Started RealtimeChatBackendApplication
```

---

## 🌐 Access the Application

After JAR is running, open browser to:

### **Local Access**
```
http://localhost:8080
```

### **Network Access (from other devices)**

**Step 1: Find your IP address**

**Windows:**
```powershell
ipconfig
# Look for: IPv4 Address: 192.168.x.x
```

**macOS:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Linux:**
```bash
hostname -I
```

**Step 2: Access from other device**
```
http://YOUR_IP:8080
# Example: http://192.168.1.100:8080
```

---

## 🧪 Test Multi-User Chat

### **Test 1: Same Machine, Multiple Browsers**
```bash
# Terminal 1: Start JAR
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar

# Browser 1: Chrome
# Open: http://localhost:8080
# Username: Alice
# Click: Join Chat

# Browser 2: Firefox
# Open: http://localhost:8080
# Username: Bob
# Click: Join Chat

# Browser 3: Safari
# Open: http://localhost:8080
# Username: Charlie
# Click: Join Chat

# Send messages from any browser
# See messages appear instantly in all browsers! ✅
```

### **Test 2: Multiple Devices on Network**
```bash
# Device A (Server PC - 192.168.1.100):
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar

# Device B (Laptop - 192.168.1.101):
# Open browser: http://192.168.1.100:8080
# Username: Alice
# Click: Join Chat

# Device C (Mobile - 192.168.1.102):
# Open browser: http://192.168.1.100:8080
# Username: Bob
# Click: Join Chat

# All devices chat in real-time! ✅
```

---

## 🔄 Update & Rebuild

When you modify code:

### **If you change Frontend code:**
```bash
# 1. Rebuild frontend
cd realtime-chat-frontend
npm run build
cd ..

# 2. Copy to backend
Remove-Item -Force -Recurse realtime-chat-backend/src/main/resources/static/* -ErrorAction SilentlyContinue
Copy-Item -Recurse realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# 3. Rebuild backend
cd realtime-chat-backend
mvn package -DskipTests
cd ..

# 4. Run new JAR
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

### **If you change Backend code:**
```bash
# 1. Rebuild backend
cd realtime-chat-backend
mvn package -DskipTests
cd ..

# 2. Run new JAR
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

---

## 🧹 Clean Build

If you encounter issues, try a clean rebuild:

```bash
# 1. Clean frontend
cd realtime-chat-frontend
rm -rf dist node_modules package-lock.json
npm install
npm run build
cd ..

# 2. Clean static folder
Remove-Item -Force -Recurse realtime-chat-backend/src/main/resources/static/* -ErrorAction SilentlyContinue
Copy-Item -Recurse realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/

# 3. Clean backend
cd realtime-chat-backend
mvn clean
mvn package -DskipTests
cd ..

# 4. Run
java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
```

---

## 🐛 Troubleshooting Commands

### **Check if port 8080 is in use**
```bash
# Windows
netstat -ano | findstr :8080

# macOS/Linux
lsof -i :8080
```

### **Kill process on port 8080 (Windows)**
```powershell
Get-Process | Where-Object {$_.ProcessName -eq "java"} | Stop-Process -Force
```

### **Kill process on port 8080 (macOS/Linux)**
```bash
lsof -ti :8080 | xargs kill -9
```

### **Test WebSocket connection**
```bash
# With curl (Windows/Mac/Linux with curl installed)
curl -i -N -H "Connection: Upgrade" -H "Upgrade: websocket" http://localhost:8080/ws
```

### **Verify frontend files are in backend static folder**
```bash
# Windows
Get-ChildItem realtime-chat-backend/src/main/resources/static

# macOS/Linux
ls -la realtime-chat-backend/src/main/resources/static
```

### **Verify JAR contains frontend files**
```bash
# List contents of JAR
jar tf realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar | grep static
```

---

## 📊 Verify Build Success

After each step, verify success:

### **After Frontend Build**
```bash
# Check dist folder exists
ls realtime-chat-frontend/dist/
# Should show: index.html, assets/

# Check file size
# dist should be ~300 KB
```

### **After Frontend Copy**
```bash
# Check files in backend static
ls realtime-chat-backend/src/main/resources/static/
# Should show: index.html, assets/
```

### **After Backend Build**
```bash
# Check JAR exists
ls -lh realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar
# Should show: size ~26 MB

# Check JAR contains static files
jar tf realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar | grep "static/index.html"
# Should return: BOOT-INF/classes/static/index.html
```

### **After JAR Runs**
```bash
# Browser test
# Should load: http://localhost:8080
# Should show: Login form with "Enter Username" heading
```

---

## 🚀 One-Line Build Command (Windows PowerShell)

Copy and paste to build everything at once:

```powershell
cd realtime-chat; cd realtime-chat-frontend; npm install; npm run build; cd ..; Remove-Item -Force -Recurse realtime-chat-backend/src/main/resources/static/* -ErrorAction SilentlyContinue; Copy-Item -Recurse realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/; cd realtime-chat-backend; mvn package -DskipTests; cd ..
```

---

## 🚀 One-Line Build Command (macOS/Linux bash)

Copy and paste to build everything at once:

```bash
cd realtime-chat && cd realtime-chat-frontend && npm install && npm run build && cd .. && rm -rf realtime-chat-backend/src/main/resources/static/* && cp -r realtime-chat-frontend/dist/* realtime-chat-backend/src/main/resources/static/ && cd realtime-chat-backend && mvn package -DskipTests && cd .. && echo "✅ Build complete! JAR ready at: realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar"
```

---

## 📝 Quick Reference

| Task | Command |
|------|---------|
| **Build Frontend** | `cd realtime-chat-frontend && npm run build` |
| **Build Backend** | `cd realtime-chat-backend && mvn package -DskipTests` |
| **Run App** | `java -jar realtime-chat-backend/target/realtime-chat-backend-0.0.1-SNAPSHOT.jar` |
| **Open Local** | `http://localhost:8080` |
| **Open Network** | `http://YOUR_IP:8080` |
| **Find IP** | Windows: `ipconfig` \| Mac: `ifconfig` |
| **Stop Server** | Press `Ctrl+C` in terminal |
| **Check Java** | `java -version` |
| **Check Node** | `node --version` |
| **Check Maven** | `mvn --version` |

---

## ✅ Checklist

- [ ] Java 17+ installed
- [ ] Node.js 16+ installed
- [ ] Maven 3.6+ installed
- [ ] Frontend built successfully
- [ ] Frontend files copied to backend
- [ ] Backend JAR created (26 MB)
- [ ] JAR runs without errors
- [ ] Browser opens http://localhost:8080
- [ ] Login form appears
- [ ] Multi-user test works
- [ ] Messages sync across browsers

---

## 🎉 You're Ready!

All commands provided. Just copy-paste and run!

