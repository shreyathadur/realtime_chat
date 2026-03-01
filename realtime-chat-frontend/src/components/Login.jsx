import { useState } from "react";

function Login({ setUser }) {
  const [username, setUsername] = useState("");

  console.log("🔐 Login component rendered");

  const handleLogin = () => {
    console.log("Username entered:", username);
    if (username.trim() !== "") {
      setUser(username);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div style={{ 
      textAlign: "center", 
      padding: "40px",
      width: "100%"
    }}>
      <div style={{
        backgroundColor: "#f5f5f5",
        borderRadius: "10px",
        maxWidth: "400px",
        margin: "0 auto",
        padding: "30px"
      }}>
        <h1 style={{ color: "#ff0000", marginBottom: "20px" }}>🔴 CHAT LOGIN</h1>
        <h2 style={{ marginBottom: "20px", color: "#333" }}>Enter Username</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{
            padding: "12px",
            fontSize: "16px",
            borderRadius: "5px",
            border: "2px solid #ccc",
            width: "100%",
            marginBottom: "15px",
            boxSizing: "border-box"
          }}
        />
        <button 
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px 30px",
            fontSize: "16px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          🚀 Join Chat
        </button>
      </div>
    </div>
  );
}

export default Login;


