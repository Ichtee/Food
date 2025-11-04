import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/users";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState("email"); // "email", "otp", "password"
  const [userId, setUserId] = useState("");
  const [generatedOTP, setGeneratedOTP] = useState("");
  const navigate = useNavigate();

  // Step 1: Send OTP
  const sendOTP = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    setLoading(true);
    try {
      // Find user by email
      const response = await axios.get(`${API}?email=${email}`);
      const users = response.data;

      if (users.length === 0) {
        alert("Email does not exist");
        setLoading(false);
        return;
      }

      const user = users[0];
      setUserId(user.id);

      // Generate simple 6-digit OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOTP(otp);

      // In real apps you'd send an email; here we just show it
      alert(`Your OTP is: ${otp}`);

      setCurrentStep("otp");
    } catch (error) {
      alert("Error while sending OTP");
    }
    setLoading(false);
  };

  // Step 2: Verify OTP
  const verifyOTP = () => {
    if (!otpCode) {
      alert("Please enter the OTP");
      return;
    }

    if (otpCode !== generatedOTP) {
      alert("Incorrect OTP");
      return;
    }

    setCurrentStep("password");
    alert("Verification successful! Set a new password");
  };

  // Step 3: Reset password
  const resetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      // Get current user info
      const response = await axios.get(`${API}/${userId}`);
      const user = response.data;

      // Update new password
      const updatedUser = {
        ...user,
        password: newPassword
      };

      await axios.put(`${API}/${userId}`, updatedUser);

      alert("Password changed successfully!");
      navigate("/login");
    } catch (error) {
      alert("Error while changing password");
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundImage: "url('/assets/images/bg/food-menu-bg3.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "relative"
    }}>
      {/* Dark overlay */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.7)"
      }}></div>

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: "500px", margin: "0 20px" }}>
        <div style={{
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderRadius: "15px",
          padding: "40px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
        }}>
          {/* Logo */}
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <div style={{
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              borderRadius: "10px",
              padding: "15px",
              display: "inline-block",
              marginBottom: "20px"
            }}>
              <img
                src="/assets/images/logo/logo15.png"
                alt="Logo"
                style={{ maxWidth: "150px" }}
              />
            </div>
          </div>

          {/* Step-by-step form */}
          {currentStep === "email" && (
            <div>
              <h2 style={{ color: "#ff6600", textAlign: "center", marginBottom: "20px" }}>
                Forgot Password?
              </h2>
              <p style={{ textAlign: "center", color: "#666", marginBottom: "30px" }}>
                Enter your email to receive an OTP
              </p>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
                  Your email:
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email..."
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "8px",
                    fontSize: "16px"
                  }}
                />
              </div>

              <button
                onClick={sendOTP}
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#ff6600",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: loading ? "not-allowed" : "pointer"
                }}
              >
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </div>
          )}

          {currentStep === "otp" && (
            <div>
              <h2 style={{ color: "#ff6600", textAlign: "center", marginBottom: "20px" }}>
                Enter OTP
              </h2>
              <p style={{ textAlign: "center", color: "#666", marginBottom: "30px" }}>
                Enter the 6-digit code sent to your email
              </p>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
                  OTP Code:
                </label>
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="Enter 6 digits..."
                  maxLength="6"
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "8px",
                    fontSize: "18px",
                    textAlign: "center",
                    letterSpacing: "2px"
                  }}
                />
              </div>

              <button
                onClick={verifyOTP}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#ff6600",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  marginBottom: "10px"
                }}
              >
                Verify OTP
              </button>

              <button
                onClick={() => setCurrentStep("email")}
                style={{
                  width: "100%",
                  padding: "10px",
                  backgroundColor: "transparent",
                  color: "#ff6600",
                  border: "1px solid #ff6600",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                ← Back
              </button>
            </div>
          )}

          {currentStep === "password" && (
            <div>
              <h2 style={{ color: "#ff6600", textAlign: "center", marginBottom: "20px" }}>
                Set New Password
              </h2>

              <div style={{ marginBottom: "15px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
                  New password:
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password..."
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "8px",
                    fontSize: "16px"
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}>
                  Confirm password:
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password..."
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "2px solid #e0e0e0",
                    borderRadius: "8px",
                    fontSize: "16px"
                  }}
                />
              </div>

              <button
                onClick={resetPassword}
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#ff6600",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: loading ? "not-allowed" : "pointer"
                }}
              >
                {loading ? "Updating..." : "Change password"}
              </button>
            </div>
          )}

          {/* Link to login */}
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Link
              to="/login"
              style={{ color: "#ff6600", textDecoration: "none" }}
            >
              ← Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
