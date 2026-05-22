import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <div style={styles.container}>
            {/* Background Pattern */}
            <div style={styles.backgroundPattern} />

            {/* Main Content */}
            <div style={styles.content}>
                {/* Logo/Brand */}
                <div style={styles.logoContainer}>
                    <span style={styles.logo}>🏥</span>
                    <span style={styles.brandName}>MediCare</span>
                </div>

                {/* Hero Section */}
                <div style={styles.heroSection}>
                    <h1 style={styles.title}>
                        Welcome to{' '}
                        <span style={styles.gradientText}>MediCare</span>
                    </h1>
                    <p style={styles.subtitle}>
                        Modern healthcare management platform for doctors and patients.
                        Streamline your practice with our comprehensive solution.
                    </p>
                </div>

                {/* Feature Cards */}
                <div style={styles.featuresGrid}>
                    <div style={styles.featureCard}>
                        <div style={styles.featureIcon}>👨‍⚕️</div>
                        <h3 style={styles.featureTitle}>Doctor Management</h3>
                        <p style={styles.featureDescription}>
                            Efficiently manage doctor profiles, schedules, and performance
                        </p>
                    </div>
                    <div style={styles.featureCard}>
                        <div style={styles.featureIcon}>📅</div>
                        <h3 style={styles.featureTitle}>Appointment System</h3>
                        <p style={styles.featureDescription}>
                            Seamless booking and management of patient appointments
                        </p>
                    </div>
                    <div style={styles.featureCard}>
                        <div style={styles.featureIcon}>📊</div>
                        <h3 style={styles.featureTitle}>Analytics Dashboard</h3>
                        <p style={styles.featureDescription}>
                            Real-time insights and comprehensive performance metrics
                        </p>
                    </div>
                </div>

                {/* CTA Button */}
                <button
                    onClick={() => navigate("/Login")}
                    style={styles.ctaButton}
                    onMouseEnter={(e) => {
                        e.target.style.transform = "translateY(-2px)";
                        e.target.style.boxShadow = "0 10px 25px rgba(99, 102, 241, 0.4)";
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = "translateY(0)";
                        e.target.style.boxShadow = "0 4px 6px rgba(99, 102, 241, 0.25)";
                    }}
                >
                    <span style={styles.buttonText}>Let's Start</span>
                    <span style={styles.buttonIcon}>→</span>
                </button>

                {/* Footer Links */}
                <div style={styles.footer}>
                    <a href="#" style={styles.footerLink}>About</a>
                    <span style={styles.footerDot}>•</span>
                    <a href="#" style={styles.footerLink}>Privacy</a>
                    <span style={styles.footerDot}>•</span>
                    <a href="#" style={styles.footerLink}>Contact</a>
                </div>

                {/* Version */}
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
        overflow: "hidden"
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
        pointerEvents: "none"
    },
    content: {
        position: "relative",
        zIndex: 1,
        maxWidth: "1100px",
        width: "90%",
        padding: "40px 20px",
        textAlign: "center"
    },
    logoContainer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        marginBottom: "40px"
    },
    logo: {
        fontSize: "40px",
        lineHeight: 1
    },
    brandName: {
        fontSize: "28px",
        fontWeight: "700",
        background: "linear-gradient(135deg, #4f46e5 0%, #10b981 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        letterSpacing: "-0.5px"
    },
    heroSection: {
        marginBottom: "60px"
    },
    title: {
        fontSize: "clamp(36px, 6vw, 56px)",
        fontWeight: "700",
        color: "#111827",
        margin: "0 0 20px 0",
        lineHeight: 1.2
    },
    gradientText: {
        background: "linear-gradient(135deg, #4f46e5 0%, #10b981 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
    },
    subtitle: {
        fontSize: "clamp(16px, 2vw, 20px)",
        color: "#6b7280",
        maxWidth: "700px",
        margin: "0 auto",
        lineHeight: 1.6
    },
    featuresGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "30px",
        marginBottom: "50px"
    },
    featureCard: {
        background: "white",
        padding: "30px 25px",
        borderRadius: "16px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        transition: "all 0.3s ease",
        cursor: "default",
        border: "1px solid #f0f0f0"
    },
    featureIcon: {
        fontSize: "42px",
        marginBottom: "20px"
    },
    featureTitle: {
        fontSize: "20px",
        fontWeight: "600",
        color: "#111827",
        margin: "0 0 12px 0"
    },
    featureDescription: {
        fontSize: "15px",
        color: "#6b7280",
        margin: 0,
        lineHeight: 1.6
    },
    ctaButton: {
        display: "inline-flex",
        alignItems: "center",
        gap: "12px",
        padding: "16px 40px",
        background: "linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)",
        border: "none",
        borderRadius: "12px",
        cursor: "pointer",
        boxShadow: "0 4px 6px rgba(99, 102, 241, 0.25)",
        transition: "all 0.3s ease",
        marginBottom: "50px"
    },
    buttonText: {
        color: "white",
        fontSize: "18px",
        fontWeight: "600",
        letterSpacing: "0.5px"
    },
    buttonIcon: {
        color: "white",
        fontSize: "20px",
        fontWeight: "300"
    },
    footer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "12px",
        marginBottom: "16px"
    },
    footerLink: {
        color: "#6b7280",
        textDecoration: "none",
        fontSize: "14px",
        transition: "color 0.2s ease",
        cursor: "pointer"
    },
    footerDot: {
        color: "#d1d5db",
        fontSize: "12px"
    },
    version: {
        color: "#9ca3af",
        fontSize: "12px"
    }
};

// Add hover effect for feature cards
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    .feature-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04);
    }
    .footer-link:hover {
        color: #4f46e5;
    }
`;
document.head.appendChild(styleSheet);

// Apply hover class to feature cards dynamically
// This will be handled by the onMouseEnter/Leave events in the component

export default Home;