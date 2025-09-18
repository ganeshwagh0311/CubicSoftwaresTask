import { useState } from "react";
import axios from "axios";

function OtpForm({ mobile }) {
  const [otp, setOtp] = useState("");
  const [token, setToken] = useState("");
  const [step, setStep] = useState("otp"); // "otp" or "dashboard"

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:1010/auth/verify-otp", {
        mobile,
        otp,
      });

      const jwtToken = res.data.token; // keep JWT as it is
      setToken(jwtToken);

      // show alert
      alert("✅ JWT Token: " + res.data);

      
      // after alert, move to dashboard
      setStep("dashboard");
    } catch (err) {
      alert("❌ Invalid OTP");
      console.error(err);
    }
  };

  // Dashboard Component
  const Dashboard = ({ token }) => (
    <div style={styles.dashboard}>
      <h1>🎉 Welcome User!</h1>
      <p>You have successfully logged in using OTP.</p>
      {/* <h3>Your JWT Token:</h3>
      <code style={styles.tokenBox}>{token}</code> */}
    </div>
  );

  return step === "otp" ? (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleVerifyOtp}>
        <h2 style={styles.heading}>Verify OTP</h2>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Verify OTP
        </button>
      </form>
    </div>
  ) : (
    <Dashboard token={token} />
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f4f4f9",
  },
  form: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    width: "300px",
    textAlign: "center",
  },
  heading: {
    marginBottom: "20px",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "16px",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  },
  dashboard: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#e9f7ef",
    color: "#333",
    padding: "20px",
  },
  tokenBox: {
    marginTop: "10px",
    padding: "10px",
    background: "#fff",
    border: "1px solid #ccc",
    borderRadius: "5px",
    wordBreak: "break-all",
    maxWidth: "600px",
  },
};

export default OtpForm;
