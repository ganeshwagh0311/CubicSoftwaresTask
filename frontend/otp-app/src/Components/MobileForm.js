import { useState } from "react";
import axios from "axios";

function MobileLogin({ onOtpSent }) {
  const [mobile, setMobile] = useState("");

  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      // call backend API
      await axios.post("http://localhost:1010/auth/send-otp", { mobile });

      alert("OTP sent successfully! Check backend console/logs.");
      if (onOtpSent) {
        onOtpSent(mobile); // pass mobile to parent if needed
      }
    } catch (err) {
      alert("Error sending OTP");
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSendOtp}>
        <h2 style={styles.heading}>Login with Mobile</h2>

        <input
          type="text"
          placeholder="Enter Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Send OTP
        </button>
      </form>
    </div>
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
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default MobileLogin;
