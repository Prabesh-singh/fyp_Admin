// src/pages/AdminLogin.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "./config";

function AdminLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please enter email and password");
            return;
        }

        try {
            setLoading(true);
            const response = await axios.post(`${API_URL}/api/admin/login`, {
                email,
                password,
            });

            const { token, admin } = response.data;

            // Save token and admin info to localStorage
            localStorage.setItem("adminToken", token);
            localStorage.setItem("adminName", admin.fullName);

            // Redirect to dashboard
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message || "Something went wrong. Try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.backgroundPattern} />

            <div style={styles.content}>
                {/* Logo */}
                <div style={styles.logoContainer}>
                    <span style={styles.logo}>🏥</span>
                    <span style={styles.brandName}>MediCare Admin</span>
                </div>

                {/* Login Card */}
                <div style={styles.loginCard}>
                    <h2 style={styles.title}>Admin Login</h2>
                    {error && <div style={styles.error}>{error}</div>}

                    <form onSubmit={handleLogin} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Email</label>
                            <input
                                type="email"
                                style={styles.input}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Password</label>
                            <input
                                type="password"
                                style={styles.input}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button type="submit" style={styles.loginButton} disabled={loading}>
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>
                </div>

                <div style={styles.version}>Version 1.0.0</div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        backgroundColor: "#f9fafb",
        overflow: "hidden",
    },
    backgroundPattern: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
      radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(16, 185, 129, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 40% 20%, rgba(245, 158, 11, 0.03) 0%, transparent 50%)
    `,
        pointerEvents: "none",
    },
    content: {
        position: "relative",
        zIndex: 1,
        width: "100%",
        maxWidth: "400px",
        padding: "40px 20px",
        textAlign: "center",
    },
    logoContainer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        marginBottom: "40px",
    },
    logo: { fontSize: "40px" },
    brandName: {
        fontSize: "28px",
        fontWeight: "700",
        background: "linear-gradient(135deg, #4f46e5 0%, #10b981 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
    },
    loginCard: {
        background: "white",
        padding: "30px 25px",
        borderRadius: "16px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        border: "1px solid #f0f0f0",
        transition: "all 0.3s ease",
    },
    title: { fontSize: "24px", fontWeight: "700", marginBottom: "20px" },
    error: { color: "#dc2626", marginBottom: "10px" },
    form: { display: "flex", flexDirection: "column", gap: "15px" },
    inputGroup: { textAlign: "left" },
    label: { fontSize: "14px", color: "#374151", marginBottom: "5px" },
    input: {
        width: "100%",
        padding: "12px 15px",
        borderRadius: "10px",
        border: "1px solid #d1d5db",
        fontSize: "14px",
        outline: "none",
        transition: "all 0.2s ease",
    },
    loginButton: {
        padding: "14px 0",
        background: "linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)",
        color: "white",
        fontSize: "16px",
        fontWeight: "600",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        transition: "all 0.3s ease",
    },
    version: { color: "#9ca3af", fontSize: "12px", marginTop: "20px" },
};

export default AdminLogin;