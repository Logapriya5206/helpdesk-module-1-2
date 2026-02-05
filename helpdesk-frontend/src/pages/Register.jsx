import React from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>

        <input type="text" placeholder="Username" style={styles.input} />
        <input type="email" placeholder="Email" style={styles.input} />
        <input type="password" placeholder="Password" style={styles.input} />

        <button style={styles.button}>Register</button>

        <p style={styles.registerText}>
          Already have an account?{" "}
          <span
            style={styles.link}
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: {
    height: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "400px",
    backgroundColor: "#1e1e2f",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.6)",
    textAlign: "center",
  },

  title: {
    color: "#ffffff",
    marginBottom: "25px",
    fontSize: "22px",
    letterSpacing: "1px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "none",
    outline: "none",
    fontSize: "14px",
  },

  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#4f8cff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "10px",
  },

  registerText: {
    marginTop: "18px",
    fontSize: "13px",
    color: "#aaa",
  },

  link: {
    color: "#4f8cff",
    cursor: "pointer",
  },
};

export default Register;