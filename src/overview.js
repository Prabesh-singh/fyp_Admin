// import React from "react";
// import { useNavigate } from "react-router-dom";

// function Overview() {
//     const navigate = useNavigate();

//     const adminActions = [
//         {
//             title: "Add Doctor",
//             path: "/add-doctor",
//             icon: "👨‍⚕️",
//             description: "Register a new doctor to the platform",
//             category: "Management"
//         },
//         {
//             title: "Remove Doctor",
//             path: "/removeDoctor",
//             icon: "🚫",
//             description: "Remove a doctor from the platform",
//             category: "Management",
//             warning: true
//         },
//         {
//             title: "Remove User",
//             path: "/remove-user",
//             icon: "🗑️",
//             description: "Remove a patient user from the platform",
//             category: "Management",
//             warning: true
//         },
//         {
//             title: "Send Report",
//             path: "/send-report",
//             icon: "📊",
//             description: "Generate and send system reports",
//             category: "Reports"
//         },
//         {
//             title: "Doctor Performance",
//             path: "/doctor-performance",
//             icon: "📈",
//             description: "Analyze doctor metrics and ratings",
//             category: "Analytics"
//         },
//         {
//             title: "Verify Appointment",
//             path: "/verify-appointment",
//             icon: "✅",
//             description: "Verify and validate appointments",
//             category: "Verification"
//         },
//         {
//             title: "Patient Details",
//             path: "/check-patient",
//             icon: "👤",
//             description: "View and verify patient information",
//             category: "Verification"
//         },
//         {
//             title: "Doctor Details",
//             path: "/check-doctor",
//             icon: "👨‍⚕️",
//             description: "View and verify doctor information",
//             category: "Verification"
//         }
//     ];

//     const handleActionClick = (path) => {
//         navigate(path);
//     };

//     return (
//         <div style={styles.container}>
//             {/* Header Section */}
//             <div style={styles.header}>
//                 <div style={styles.headerContent}>
//                     <div>
//                         <h1 style={styles.title}>Admin Overview</h1>
//                         <p style={styles.subtitle}>
//                             Manage your healthcare platform efficiently
//                         </p>
//                     </div>
//                     <div style={styles.adminBadge}>
//                         <span style={styles.adminIcon}>🔐</span>
//                         <span style={styles.adminText}>Admin Access</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Admin Actions Grid */}
//             <div style={styles.gridContainer}>
//                 <h2 style={styles.sectionTitle}>Quick Actions</h2>
//                 <div style={styles.grid}>
//                     {adminActions.map((action, index) => (
//                         <div
//                             key={index}
//                             onClick={() => handleActionClick(action.path)}
//                             style={{
//                                 ...styles.card,
//                                 ...(action.warning && styles.warningCard)
//                             }}
//                             onMouseEnter={(e) => {
//                                 e.currentTarget.style.transform = "translateY(-4px)";
//                                 e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.1)";
//                             }}
//                             onMouseLeave={(e) => {
//                                 e.currentTarget.style.transform = "translateY(0)";
//                                 e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)";
//                             }}
//                         >
//                             {action.warning && (
//                                 <span style={styles.warningBadge}>⚠️</span>
//                             )}
//                             <div style={styles.cardIcon}>{action.icon}</div>
//                             <div style={styles.cardContent}>
//                                 <h3 style={styles.cardTitle}>{action.title}</h3>
//                                 <p style={styles.cardDescription}>{action.description}</p>
//                                 <span style={styles.cardCategory}>{action.category}</span>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* Warning Message */}
//             <div style={styles.warningMessage}>
//                 <span style={styles.warningIcon}>⚠️</span>
//                 <span>
//                     <strong>Caution:</strong> Removal actions are irreversible. Please proceed with care.
//                 </span>
//                 <span>
//                     <strong>Message</strong>
//                 </span>
//             </div>

//             {/* Navigation Footer */}
//             <div style={styles.footer}>
//                 <div style={styles.footerContent}>
//                     <div style={styles.footerLeft}>
//                         <span style={styles.footerText}>Need assistance? Contact support</span>
//                     </div>
//                     <div style={styles.footerButtons}>
//                         <button
//                             onClick={() => navigate("/dashboard")}
//                             style={styles.secondaryButton}
//                             onMouseEnter={(e) => e.target.style.background = "#e0e0e0"}
//                             onMouseLeave={(e) => e.target.style.background = "#f0f0f0"}
//                         >
//                             Dashboard
//                         </button>
//                         <button
//                             onClick={() => navigate("/")}
//                             style={styles.primaryButton}
//                             onMouseEnter={(e) => e.target.style.background = "#5a67d8"}
//                             onMouseLeave={(e) => e.target.style.background = "#667eea"}
//                         >
//                             Home
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// const styles = {
//     container: {
//         minHeight: "100vh",
//         background: "#f7f9fc",
//         padding: "24px",
//         fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
//     },
//     header: {
//         background: "white",
//         borderRadius: "16px",
//         padding: "24px",
//         marginBottom: "24px",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
//     },
//     headerContent: {
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center"
//     },
//     title: {
//         margin: "0 0 8px 0",
//         fontSize: "28px",
//         fontWeight: "600",
//         color: "#1a1f36"
//     },
//     subtitle: {
//         margin: 0,
//         color: "#6b7280",
//         fontSize: "16px"
//     },
//     adminBadge: {
//         display: "flex",
//         alignItems: "center",
//         gap: "8px",
//         background: "#f3f4f6",
//         padding: "10px 16px",
//         borderRadius: "40px"
//     },
//     adminIcon: {
//         fontSize: "18px"
//     },
//     adminText: {
//         fontWeight: "500",
//         color: "#374151",
//         fontSize: "14px"
//     },
//     gridContainer: {
//         background: "white",
//         borderRadius: "16px",
//         padding: "24px",
//         marginBottom: "20px",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
//     },
//     sectionTitle: {
//         margin: "0 0 20px 0",
//         fontSize: "18px",
//         fontWeight: "600",
//         color: "#1f2937"
//     },
//     grid: {
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
//         gap: "16px"
//     },
//     card: {
//         display: "flex",
//         alignItems: "center",
//         gap: "16px",
//         padding: "20px",
//         background: "#f9fafb",
//         borderRadius: "12px",
//         cursor: "pointer",
//         transition: "all 0.2s ease",
//         border: "1px solid #f0f0f0",
//         position: "relative"
//     },
//     warningCard: {
//         background: "#fff5f5",
//         border: "1px solid #fed7d7"
//     },
//     warningBadge: {
//         position: "absolute",
//         top: "12px",
//         right: "12px",
//         fontSize: "14px"
//     },
//     cardIcon: {
//         fontSize: "32px",
//         minWidth: "48px",
//         textAlign: "center"
//     },
//     cardContent: {
//         flex: 1
//     },
//     cardTitle: {
//         margin: "0 0 6px 0",
//         fontSize: "16px",
//         fontWeight: "600",
//         color: "#1f2937"
//     },
//     cardDescription: {
//         margin: "0 0 8px 0",
//         fontSize: "13px",
//         color: "#6b7280",
//         lineHeight: "1.4"
//     },
//     cardCategory: {
//         fontSize: "11px",
//         fontWeight: "500",
//         color: "#667eea",
//         background: "#e6e9ff",
//         padding: "4px 8px",
//         borderRadius: "20px",
//         display: "inline-block"
//     },
//     warningMessage: {
//         background: "#fffbeb",
//         border: "1px solid #fef3c7",
//         borderRadius: "12px",
//         padding: "16px 20px",
//         marginBottom: "24px",
//         display: "flex",
//         alignItems: "center",
//         gap: "12px",
//         color: "#92400e",
//         fontSize: "14px"
//     },
//     warningIcon: {
//         fontSize: "20px"
//     },
//     footer: {
//         background: "white",
//         borderRadius: "12px",
//         padding: "16px 20px",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
//     },
//     footerContent: {
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center"
//     },
//     footerLeft: {
//         color: "#6b7280",
//         fontSize: "14px"
//     },
//     footerText: {
//         fontWeight: "500",
//         color: "#374151"
//     },
//     footerButtons: {
//         display: "flex",
//         gap: "12px"
//     },
//     primaryButton: {
//         padding: "10px 20px",
//         background: "#667eea",
//         color: "white",
//         border: "none",
//         borderRadius: "8px",
//         fontSize: "14px",
//         fontWeight: "500",
//         cursor: "pointer",
//         transition: "background 0.2s ease"
//     },
//     secondaryButton: {
//         padding: "10px 20px",
//         background: "#f0f0f0",
//         color: "#374151",
//         border: "none",
//         borderRadius: "8px",
//         fontSize: "14px",
//         fontWeight: "500",
//         cursor: "pointer",
//         transition: "background 0.2s ease"
//     }
// };

// export default Overview;

import React from "react";
import { useNavigate } from "react-router-dom";

function Overview() {
    const navigate = useNavigate();

    const adminActions = [
        {
            title: "Add Doctor",
            path: "/add-doctor",
            icon: "👨‍⚕️",
            description: "Register a new doctor to the platform",
            category: "Management",
            color: "#10b981"
        },
        {
            title: "Remove Doctor",
            path: "/removeDoctor",
            icon: "🚫",
            description: "Remove a doctor from the platform",
            category: "Management",
            warning: true,
            color: "#ef4444"
        },
        {
            title: "Remove User",
            path: "/remove-user",
            icon: "🗑️",
            description: "Remove a patient user from the platform",
            category: "Management",
            warning: true,
            color: "#ef4444"
        },
        {
            title: "Send Report",
            path: "/send-report",
            icon: "📊",
            description: "Generate and send system reports",
            category: "Reports",
            color: "#8b5cf6"
        },
        {
            title: "Doctor Performance",
            path: "/doctor-performance",
            icon: "📈",
            description: "Analyze doctor metrics and ratings",
            category: "Analytics",
            color: "#3b82f6"
        },
        {
            title: "Verify Appointment",
            path: "/verify-appointment",
            icon: "✅",
            description: "Verify and validate appointments",
            category: "Verification",
            color: "#f59e0b"
        },
        {
            title: "Patient Details",
            path: "/check-patient",
            icon: "👤",
            description: "View and verify patient information",
            category: "Verification",
            color: "#06b6d4"
        },
        {
            title: "Doctor Details",
            path: "/check-doctor",
            icon: "👨‍⚕️",
            description: "View and verify doctor information",
            category: "Verification",
            color: "#06b6d4"
        }
    ];

    return (
        <div style={styles.container}>
            {/* Header Section */}
            <div style={styles.header}>
                <div style={styles.headerContent}>
                    <div>
                        <h1 style={styles.title}>Admin Dashboard</h1>
                        <p style={styles.subtitle}>Manage your healthcare platform efficiently</p>
                    </div>
                    <div style={styles.adminBadge}>
                        <span style={styles.adminIcon}>🔐</span>
                        <span style={styles.adminText}>Administrator Access</span>
                    </div>
                </div>
            </div>



            {/* Admin Actions Grid */}
            <div style={styles.gridContainer}>
                <div style={styles.sectionHeader}>
                    <h2 style={styles.sectionTitle}>Quick Actions</h2>
                    <span style={styles.sectionBadge}>8 Available</span>
                </div>
                <div style={styles.grid}>
                    {adminActions.map((action, index) => (
                        <div
                            key={index}
                            onClick={() => navigate(action.path)}
                            style={{
                                ...styles.card,
                                ...(action.warning && styles.warningCard),
                                borderTopColor: action.color
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-4px)";
                                e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.1)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)";
                            }}
                        >
                            {action.warning && (
                                <div style={styles.warningTooltip}>
                                    <span>⚠️</span>
                                    <span style={styles.tooltipText}>Irreversible Action</span>
                                </div>
                            )}
                            <div style={{ ...styles.cardIcon, background: `${action.color}15`, color: action.color }}>
                                {action.icon}
                            </div>
                            <div style={styles.cardContent}>
                                <h3 style={styles.cardTitle}>{action.title}</h3>
                                <p style={styles.cardDescription}>{action.description}</p>
                                <span style={{ ...styles.cardCategory, background: `${action.color}15`, color: action.color }}>
                                    {action.category}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Communication Hub */}
            <div style={styles.infoRow}>
                {/* Warning Message */}
                <div style={styles.warningBox}>
                    <div style={styles.warningIcon}>⚠️</div>
                    <div style={styles.warningContent}>
                        <strong style={styles.warningTitle}>Important Notice</strong>
                        <span style={styles.warningText}>Removal actions are permanent and cannot be undone. Please verify before proceeding.</span>
                    </div>
                </div>

                {/* Chat with User Entry - Enhanced */}
                <div
                    style={styles.chatBox}
                    onClick={() => navigate("/messages")}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 8px 20px rgba(102, 126, 234, 0.3)";
                        const btn = e.currentTarget.querySelector('.chat-btn');
                        if (btn) btn.style.background = "white";
                        if (btn) btn.style.color = "#667eea";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = "white";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)";
                        const btn = e.currentTarget.querySelector('.chat-btn');
                        if (btn) btn.style.background = "#667eea";
                        if (btn) btn.style.color = "white";
                    }}
                >
                    <div style={styles.chatIconWrapper}>
                        <span style={styles.chatMainIcon}>💬</span>
                        <div style={styles.onlineStatus}></div>
                    </div>
                    <div style={styles.chatContent}>
                        <strong style={styles.chatTitle}>User Communication Center</strong>
                        <span style={styles.chatDescription}>Connect with patients, respond to queries, and provide real-time support.</span>
                        <div style={styles.chatMeta}>
                            <span style={styles.onlineIndicator}>●</span>
                            <span>Support team online</span>
                        </div>
                    </div>
                    <div className="chat-btn" style={styles.openChatBtn}>
                        Open Messages →
                    </div>
                </div>
            </div>

            {/* Quick Tips Section */}
            <div style={styles.tipsContainer}>
                <div style={styles.tipIcon}>💡</div>
                <div style={styles.tipContent}>
                    <strong style={styles.tipTitle}>Pro Tip:</strong>
                    <span style={styles.tipText}>Use the "Send Report" feature to generate weekly performance analytics and share with stakeholders.</span>
                </div>
            </div>

            {/* Navigation Footer */}
            <div style={styles.footer}>
                <div style={styles.footerContent}>
                    <div style={styles.footerLeft}>
                        <span style={styles.footerIcon}>📞</span>
                        <span style={styles.footerText}>Need assistance? Contact support at admin@healthcare.com</span>
                    </div>
                    <div style={styles.footerButtons}>
                        <button
                            onClick={() => navigate("/dashboard")}
                            style={styles.secondaryButton}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "#e5e7eb";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "#f3f4f6";
                            }}
                        >
                            ← Dashboard
                        </button>
                        <button
                            onClick={() => navigate("/")}
                            style={styles.primaryButton}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "#5a67d8";
                                e.currentTarget.style.transform = "translateY(-1px)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "#667eea";
                                e.currentTarget.style.transform = "translateY(0)";
                            }}
                        >
                            Home Page →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "24px",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    },

    header: {
        background: "white",
        borderRadius: "20px",
        padding: "32px",
        marginBottom: "24px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
    },

    headerContent: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px"
    },

    title: {
        margin: "0 0 8px 0",
        fontSize: "32px",
        fontWeight: "700",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        letterSpacing: "-0.5px"
    },

    subtitle: {
        margin: 0,
        color: "#6b7280",
        fontSize: "15px"
    },

    adminBadge: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "10px 20px",
        borderRadius: "50px",
        boxShadow: "0 2px 8px rgba(102, 126, 234, 0.3)"
    },

    adminIcon: {
        fontSize: "18px"
    },

    adminText: {
        fontWeight: "600",
        color: "white",
        fontSize: "14px"
    },

    statsContainer: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "16px",
        marginBottom: "24px"
    },

    statCard: {
        background: "white",
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        transition: "transform 0.2s ease"
    },

    statIcon: {
        fontSize: "32px"
    },

    statValue: {
        fontSize: "24px",
        fontWeight: "700",
        color: "#1f2937"
    },

    statLabel: {
        fontSize: "13px",
        color: "#6b7280",
        marginTop: "4px"
    },

    gridContainer: {
        background: "white",
        borderRadius: "20px",
        padding: "32px",
        marginBottom: "24px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
    },

    sectionHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "24px",
        flexWrap: "wrap",
        gap: "12px"
    },

    sectionTitle: {
        margin: 0,
        fontSize: "20px",
        fontWeight: "600",
        color: "#1f2937"
    },

    sectionBadge: {
        padding: "6px 12px",
        background: "#f3f4f6",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "500",
        color: "#6b7280"
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "20px"
    },

    card: {
        display: "flex",
        alignItems: "center",
        gap: "16px",
        padding: "24px",
        background: "#f9fafb",
        borderRadius: "16px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        border: "1px solid #f0f0f0",
        borderTopWidth: "3px",
        position: "relative",
        overflow: "hidden"
    },

    warningCard: {
        background: "#fff5f5",
        border: "1px solid #fed7d7",
        borderTopWidth: "3px"
    },

    warningTooltip: {
        position: "absolute",
        top: "12px",
        right: "12px",
        cursor: "help"
    },

    tooltipText: {
        position: "absolute",
        top: "100%",
        right: "0",
        background: "#374151",
        color: "white",
        fontSize: "11px",
        padding: "4px 8px",
        borderRadius: "6px",
        whiteSpace: "nowrap",
        display: "none",
        zIndex: 10
    },

    cardIcon: {
        fontSize: "36px",
        minWidth: "56px",
        textAlign: "center",
        padding: "12px",
        borderRadius: "12px",
        transition: "all 0.3s ease"
    },

    cardContent: {
        flex: 1
    },

    cardTitle: {
        margin: "0 0 6px 0",
        fontSize: "17px",
        fontWeight: "600",
        color: "#1f2937"
    },

    cardDescription: {
        margin: "0 0 10px 0",
        fontSize: "13px",
        color: "#6b7280",
        lineHeight: "1.4"
    },

    cardCategory: {
        fontSize: "11px",
        fontWeight: "600",
        padding: "4px 10px",
        borderRadius: "20px",
        display: "inline-block"
    },

    // Enhanced Communication Hub
    infoRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1.5fr",
        gap: "20px",
        marginBottom: "24px"
    },

    warningBox: {
        background: "linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)",
        border: "1px solid #fde68a",
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        gap: "16px"
    },

    warningIcon: {
        fontSize: "32px"
    },

    warningContent: {
        flex: 1
    },

    warningTitle: {
        display: "block",
        fontSize: "15px",
        fontWeight: "700",
        color: "#92400e",
        marginBottom: "6px"
    },

    warningText: {
        fontSize: "13px",
        color: "#b45309",
        lineHeight: "1.4"
    },

    chatBox: {
        background: "white",
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        position: "relative",
        overflow: "hidden"
    },

    chatIconWrapper: {
        position: "relative",
        fontSize: "28px",
        flexShrink: 0
    },

    chatMainIcon: {
        fontSize: "32px"
    },

    onlineStatus: {
        position: "absolute",
        bottom: "2px",
        right: "2px",
        width: "10px",
        height: "10px",
        background: "#10b981",
        border: "2px solid white",
        borderRadius: "50%",
        animation: "pulse 2s infinite"
    },

    chatContent: {
        flex: 1
    },

    chatTitle: {
        display: "block",
        fontSize: "15px",
        fontWeight: "700",
        color: "#1f2937",
        marginBottom: "6px"
    },

    chatDescription: {
        fontSize: "13px",
        color: "#6b7280",
        display: "block",
        marginBottom: "8px"
    },

    chatMeta: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "11px",
        color: "#10b981",
        fontWeight: "500"
    },

    onlineIndicator: {
        fontSize: "10px",
        animation: "pulse 2s infinite"
    },

    openChatBtn: {
        padding: "10px 20px",
        background: "#667eea",
        color: "white",
        borderRadius: "10px",
        fontSize: "13px",
        fontWeight: "600",
        transition: "all 0.3s ease",
        whiteSpace: "nowrap",
        flexShrink: 0
    },

    // Tips Section
    tipsContainer: {
        background: "white",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "24px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        border: "1px solid #e0e7ff"
    },

    tipIcon: {
        fontSize: "28px"
    },

    tipContent: {
        flex: 1
    },

    tipTitle: {
        fontSize: "14px",
        fontWeight: "700",
        color: "#667eea",
        display: "block",
        marginBottom: "4px"
    },

    tipText: {
        fontSize: "13px",
        color: "#4b5563"
    },

    // Footer
    footer: {
        background: "white",
        borderRadius: "16px",
        padding: "20px 24px",
        boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
    },

    footerContent: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px"
    },

    footerLeft: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        color: "#6b7280",
        fontSize: "13px"
    },

    footerIcon: {
        fontSize: "18px"
    },

    footerText: {
        fontWeight: "500",
        color: "#4b5563"
    },

    footerButtons: {
        display: "flex",
        gap: "12px"
    },

    primaryButton: {
        padding: "10px 24px",
        background: "#667eea",
        color: "white",
        border: "none",
        borderRadius: "10px",
        fontSize: "14px",
        cursor: "pointer",
        fontWeight: "500",
        transition: "all 0.2s ease"
    },

    secondaryButton: {
        padding: "10px 24px",
        background: "#f3f4f6",
        color: "#374151",
        border: "none",
        borderRadius: "10px",
        fontSize: "14px",
        cursor: "pointer",
        fontWeight: "500",
        transition: "all 0.2s ease"
    }
};

// Add animation keyframes
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.5;
        }
    }

    .chat-btn {
        transition: all 0.3s ease;
    }

    *:hover > .tooltip-text {
        display: block;
    }
`;
document.head.appendChild(styleSheet);

export default Overview;