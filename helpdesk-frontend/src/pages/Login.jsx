import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("user");
  const [showRoles, setShowRoles] = useState(false);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Helpdesk Login</h2>

        {/* Username + Role Selector */}
        <div style={styles.inputWrapper}>
          <input
            type="text"
            placeholder="Username"
            style={styles.input}
          />

          <span
            style={styles.arrow}
            onClick={() => setShowRoles(!showRoles)}
          >
            ▲
          </span>

          {showRoles && (
            <div style={styles.dropdown}>
              {["superadmin", "admin", "manager", "user"].map((r) => (
                <div
                  key={r}
                  style={styles.option}
                  onClick={() => {
                    setRole(r);
                    setShowRoles(false);
                  }}
                >
                  {r}
                </div>
              ))}
            </div>
          )}
        </div>

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
        />

        <button
          style={styles.button}
          onClick={() => navigate("/dashboard")}
        >
          Login
        </button>

        {/* Register only for USER */}
        {role === "user" && (
          <p style={styles.registerText}>
            Don’t have an account?{" "}
            <span
              style={styles.link}
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>
        )}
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
    maxWidth: "380px",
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

  inputWrapper: {
    position: "relative",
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

  arrow: {
    position: "absolute",
    right: "12px",
    top: "12px",
    color: "#555",
    cursor: "pointer",
    userSelect: "none",
  },

  dropdown: {
    position: "absolute",
    top: "45px",
    right: 0,
    width: "150px",
    backgroundColor: "#161625",
    borderRadius: "6px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    zIndex: 10,
  },

  option: {
    padding: "10px",
    color: "#aaa",
    cursor: "pointer",
    borderBottom: "1px solid #2a2a40",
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

export default Login;