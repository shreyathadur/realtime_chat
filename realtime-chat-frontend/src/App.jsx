import { useState, Component } from "react";
import Login from "./components/Login.jsx";
import Chat from "./components/Chat.jsx";

// Simple Error Boundary
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, textAlign: "center" }}>
          <h2>Something went wrong</h2>
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [user, setUser] = useState(null);

  return (
    <ErrorBoundary>
      {user ? <Chat user={user} /> : <Login setUser={setUser} />}
    </ErrorBoundary>
  );
}

export default App;
