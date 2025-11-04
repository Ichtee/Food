import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/users";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter all required information");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.get(`${API}?email=${email}`);
      const users = response.data;

      if (users.length === 0) {
        setError("Email does not exist in the system");
        setLoading(false);
        return;
      }

      const user = users[0];

      if (user.password !== password) {
        setError("Incorrect password");
        setLoading(false);
        return;
      }

      localStorage.setItem("userId", user.id);
      localStorage.setItem("userName", user.fullName);
      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("userRole", user.role);

      window.dispatchEvent(new Event("userLogin"));
      window.dispatchEvent(new Event("auth:changed"));

      alert("Login successful!");

      if (user.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("An error occurred. Please try again!");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/assets/images/bg/food-menu-bg3.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.7)",
        }}
      ></div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "500px",
          margin: "0 20px",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            borderRadius: "15px",
            padding: "40px",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <a
              href="/"
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                borderRadius: "10px",
                padding: "15px",
                display: "inline-block",
                marginBottom: "20px",
              }}
            >
              <img
                src="/assets/images/logo/logo15.png"
                alt="Logo"
                style={{ maxWidth: "150px" }}
              />
            </a>
            <h2
              style={{
                color: "#ff6600",
                textAlign: "center",
                marginBottom: "10px",
                fontSize: "28px",
                fontWeight: "bold",
              }}
            >
              Log In
            </h2>
            <p style={{ textAlign: "center", color: "#666", fontSize: "14px" }}>
              Welcome back!
            </p>
          </div>

          {error && (
            <div
              style={{
                backgroundColor: "#fee",
                color: "#c33",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "20px",
                textAlign: "center",
                border: "1px solid #fcc",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#333",
                }}
              >
                Email:
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #e0e0e0",
                  borderRadius: "8px",
                  fontSize: "16px",
                  outline: "none",
                  transition: "border-color 0.3s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#ff6600")}
                onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "600",
                  color: "#333",
                }}
              >
                Password:
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password..."
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "2px solid #e0e0e0",
                  borderRadius: "8px",
                  fontSize: "16px",
                  outline: "none",
                  transition: "border-color 0.3s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#ff6600")}
                onBlur={(e) => (e.target.style.borderColor = "#e0e0e0")}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px",
              }}
            >
              <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
                <input type="checkbox" style={{ marginRight: "6px" }} />
                <span style={{ fontSize: "14px", color: "#666" }}>Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                style={{
                  color: "#ff6600",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "14px",
                backgroundColor: loading ? "#ccc" : "#ff6600",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "background-color 0.3s",
              }}
              onMouseEnter={(e) => {
                if (!loading) e.target.style.backgroundColor = "#ff7722";
              }}
              onMouseLeave={(e) => {
                if (!loading) e.target.style.backgroundColor = "#ff6600";
              }}
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <p style={{ fontSize: "14px", color: "#666" }}>
              Don't have an account?{" "}
              <Link
                to="/register"
                style={{
                  color: "#ff6600",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                Register now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
