import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "./config";

function DoctorLookup() {
    const navigate = useNavigate();
    const [doctorName, setDoctorName] = useState("");
    const [doctorData, setDoctorData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [copiedId, setCopiedId] = useState(null);

    const handleFetchDoctor = async () => {
        if (!doctorName.trim()) {
            return alert("Please enter doctor name.");
        }

        setLoading(true);
        setDoctorData([]);

        try {
            const response = await fetch(
                `${API_URL}/api/doctor/doctor/name/${encodeURIComponent(doctorName)}`
            );
            const data = await response.json();

            if (data.success) {
                setDoctorData(data.doctors);
                if (data.doctors.length === 0) {
                    alert("No doctors found with this name.");
                }
            } else {
                alert("Doctor not found.");
            }
        } catch (err) {
            console.error(err);
            alert("Server connection error.");
        } finally {
            setLoading(false);
        }
    };

    const handleCopyDoctorId = async (doctorId) => {
        try {
            await navigator.clipboard.writeText(doctorId);
            setCopiedId(doctorId);
            setTimeout(() => setCopiedId(null), 2000);
        } catch (error) {
            console.error("Copy failed:", error);
            alert("Failed to copy Doctor ID");
        }
    };

    const formatJoinDate = (createdAt) => {
        if (!createdAt) return { fullDate: "N/A", time: "N/A", tenure: "N/A", raw: null };

        const date = new Date(createdAt);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const diffMonths = Math.floor(diffDays / 30);
        const diffYears = Math.floor(diffDays / 365);

        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const formattedTime = date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });

        let tenure = '';
        if (diffYears > 0) {
            tenure = `${diffYears} year${diffYears > 1 ? 's' : ''}`;
        } else if (diffMonths > 0) {
            tenure = `${diffMonths} month${diffMonths > 1 ? 's' : ''}`;
        } else {
            tenure = `${diffDays} day${diffDays > 1 ? 's' : ''}`;
        }

        return { fullDate: formattedDate, time: formattedTime, tenure, raw: date };
    };

    const getImageUrl = (profilePic) => {
        if (!profilePic) return "https://via.placeholder.com/120?text=Doctor";
        if (profilePic.startsWith('http')) return profilePic;
        let cleanPath = profilePic.replace(/\\/g, '/');
        if (cleanPath.startsWith('uploads/')) {
            return `${API_URL}/${cleanPath}`;
        }
        return `https://via.placeholder.com/120?text=Doctor`;
    };

    const getAvailabilityStatus = (isAvailable, attendanceBlocked, attendanceBlockReason) => {
        if (attendanceBlocked) {
            return { text: "Blocked", color: "#ef4444", reason: attendanceBlockReason };
        }
        if (isAvailable) {
            return { text: "Available", color: "#10b981" };
        }
        return { text: "Unavailable", color: "#f59e0b" };
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                {/* Header */}
                <div style={styles.header}>
                    <div style={styles.iconCircle}>👨‍⚕️</div>
                    <h1 style={styles.title}>Doctor Lookup</h1>
                    <p style={styles.subtitle}>Search and view doctor details</p>
                </div>

                {/* Search Section */}
                <div style={styles.searchSection}>
                    <input
                        type="text"
                        placeholder="Search Doctor by name"
                        value={doctorName}
                        onChange={(e) => setDoctorName(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleFetchDoctor()}
                        style={styles.input}
                    />
                    <button onClick={handleFetchDoctor} disabled={loading} style={styles.button}>
                        {loading ? "Searching..." : "Search"}
                    </button>
                </div>

                {/* Loading */}
                {loading && (
                    <div style={styles.loading}>
                        <div style={styles.spinner}></div>
                        <p>Searching for doctors...</p>
                    </div>
                )}

                {/* Results */}
                {doctorData.length > 0 && doctorData.map((doctor) => {
                    const availability = getAvailabilityStatus(
                        doctor.isAvailable,
                        doctor.attendanceBlocked,
                        doctor.attendanceBlockReason
                    );
                    const joinInfo = formatJoinDate(doctor.createdAt);
                    const isCopied = copiedId === doctor._id;

                    return (
                        <div key={doctor._id} style={styles.doctorCard}>
                            {/* Header Section */}
                            <div style={styles.doctorHeader}>
                                <div style={styles.imageWrapper}>
                                    <img
                                        src={getImageUrl(doctor.profilePic)}
                                        alt={doctor.name}
                                        style={styles.avatar}
                                        onError={(e) => {
                                            e.target.src = "https://via.placeholder.com/120?text=Doctor";
                                        }}
                                    />
                                    <div style={{ ...styles.availabilityBadge, backgroundColor: availability.color }}>
                                        {availability.text}
                                    </div>
                                </div>

                                <div style={styles.doctorInfo}>
                                    <h2 style={styles.doctorName}>{doctor.name}</h2>
                                    <p style={styles.specialization}>
                                        🏥 {doctor.specialization || "General Practitioner"}
                                    </p>
                                    <div style={styles.experienceBadge}>
                                        💼 {doctor.experienceYears || 0} years experience
                                    </div>
                                </div>
                            </div>

                            {/* Doctor ID with Copy */}
                            <div style={styles.idSection}>
                                <span style={styles.idLabel}>Doctor ID</span>
                                <div style={styles.idWrapper}>
                                    <code style={styles.idValue}>{doctor._id}</code>
                                    <button
                                        onClick={() => handleCopyDoctorId(doctor._id)}
                                        style={styles.copyBtn}
                                    >
                                        {isCopied ? "✓ Copied" : "Copy"}
                                    </button>
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div style={styles.grid}>
                                <div style={styles.gridItem}>
                                    <span style={styles.gridLabel}>📞 Phone</span>
                                    <span style={styles.gridValue}>{doctor.phone || "—"}</span>
                                </div>

                                <div style={styles.gridItem}>
                                    <span style={styles.gridLabel}>✉️ Email</span>
                                    <span style={styles.gridValue}>{doctor.email}</span>
                                </div>

                                <div style={styles.gridItem}>
                                    <span style={styles.gridLabel}>📅 Joined</span>
                                    <span style={styles.gridValue}>{joinInfo.fullDate}</span>
                                </div>

                                <div style={styles.gridItem}>
                                    <span style={styles.gridLabel}>⏱️ Member Since</span>
                                    <span style={styles.gridValue}>{joinInfo.tenure} ago</span>
                                </div>
                            </div>

                            {/* Block Reason */}
                            {availability.text === "Blocked" && availability.reason && (
                                <div style={styles.blockReason}>
                                    ⚠️ {availability.reason}
                                </div>
                            )}

                            {/* Reviews Section */}
                            {doctor.reviews && doctor.reviews.length > 0 && (
                                <div style={styles.reviewsSection}>
                                    <h3 style={styles.reviewsTitle}>
                                        💬 Patient Reviews ({doctor.reviews.length})
                                    </h3>
                                    {doctor.reviews.slice(0, 3).map((rev, index) => (
                                        <div key={rev._id || index} style={styles.reviewCard}>
                                            <div style={styles.reviewHeader}>
                                                <span style={styles.rating}>
                                                    {"⭐".repeat(Math.floor(rev.rating))} {rev.rating}/5
                                                </span>
                                                <span style={styles.reviewDate}>
                                                    {new Date(rev.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <p style={styles.reviewComment}>"{rev.comment}"</p>
                                        </div>
                                    ))}
                                    {doctor.reviews.length > 3 && (
                                        <p style={styles.moreReviews}>+{doctor.reviews.length - 3} more reviews</p>
                                    )}
                                </div>
                            )}

                            {(!doctor.reviews || doctor.reviews.length === 0) && (
                                <div style={styles.noReviews}>📝 No reviews yet</div>
                            )}
                        </div>
                    );
                })}

                {doctorData.length === 0 && !loading && (
                    <div style={styles.noResults}>
                        <p>🔍 No doctors found</p>
                        <p style={styles.noResultsSub}>Try searching with a different name</p>
                    </div>
                )}

                {/* Back Button */}
                <button onClick={() => navigate("/overview")} style={styles.backBtn}>
                    ← Back to Dashboard
                </button>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "40px 20px",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    card: {
        maxWidth: "800px",
        margin: "0 auto",
        background: "white",
        borderRadius: "20px",
        padding: "40px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
    },
    header: {
        textAlign: "center",
        marginBottom: "32px",
    },
    iconCircle: {
        width: "64px",
        height: "64px",
        margin: "0 auto 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f4f6",
        borderRadius: "32px",
        fontSize: "32px",
    },
    title: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#1f2937",
        margin: "0 0 8px 0",
    },
    subtitle: {
        fontSize: "14px",
        color: "#6b7280",
        margin: 0,
    },
    searchSection: {
        display: "flex",
        gap: "12px",
        marginBottom: "32px",
    },
    input: {
        flex: 1,
        padding: "12px 16px",
        fontSize: "14px",
        border: "1px solid #d1d5db",
        borderRadius: "10px",
        outline: "none",
        transition: "all 0.2s",
    },
    button: {
        padding: "12px 24px",
        fontSize: "14px",
        fontWeight: "600",
        color: "white",
        background: "#667eea",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    loading: {
        textAlign: "center",
        padding: "40px",
        color: "#667eea",
    },
    spinner: {
        width: "40px",
        height: "40px",
        margin: "0 auto 12px",
        border: "3px solid #e5e7eb",
        borderTopColor: "#667eea",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
    },
    doctorCard: {
        background: "#f9fafb",
        borderRadius: "16px",
        padding: "24px",
        marginBottom: "20px",
        border: "1px solid #e5e7eb",
    },
    doctorHeader: {
        display: "flex",
        gap: "20px",
        marginBottom: "20px",
        paddingBottom: "16px",
        borderBottom: "2px solid #e5e7eb",
    },
    imageWrapper: {
        position: "relative",
    },
    avatar: {
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        objectFit: "cover",
        border: "3px solid white",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },
    availabilityBadge: {
        position: "absolute",
        bottom: "4px",
        right: "4px",
        padding: "4px 8px",
        borderRadius: "12px",
        fontSize: "10px",
        fontWeight: "600",
        color: "white",
    },
    doctorInfo: {
        flex: 1,
    },
    doctorName: {
        fontSize: "20px",
        fontWeight: "700",
        color: "#1f2937",
        margin: "0 0 8px 0",
    },
    specialization: {
        fontSize: "14px",
        color: "#667eea",
        fontWeight: "500",
        margin: "0 0 8px 0",
    },
    experienceBadge: {
        display: "inline-block",
        padding: "4px 10px",
        background: "#e5e7eb",
        borderRadius: "8px",
        fontSize: "12px",
        fontWeight: "500",
        color: "#4b5563",
    },
    idSection: {
        background: "white",
        padding: "12px 16px",
        borderRadius: "10px",
        marginBottom: "20px",
        border: "1px solid #e5e7eb",
    },
    idLabel: {
        display: "block",
        fontSize: "11px",
        fontWeight: "600",
        color: "#6b7280",
        textTransform: "uppercase",
        marginBottom: "6px",
    },
    idWrapper: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
    },
    idValue: {
        fontSize: "12px",
        fontFamily: "monospace",
        color: "#374151",
        wordBreak: "break-all",
        flex: 1,
    },
    copyBtn: {
        padding: "6px 12px",
        fontSize: "12px",
        fontWeight: "500",
        color: "#667eea",
        background: "#eff6ff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    grid: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        marginBottom: "16px",
    },
    gridItem: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 0",
        borderBottom: "1px solid #e5e7eb",
    },
    gridLabel: {
        fontSize: "13px",
        fontWeight: "500",
        color: "#6b7280",
    },
    gridValue: {
        fontSize: "13px",
        color: "#1f2937",
        fontWeight: "500",
    },
    blockReason: {
        padding: "10px",
        background: "#fef3c7",
        borderRadius: "8px",
        fontSize: "12px",
        color: "#92400e",
        marginBottom: "16px",
    },
    reviewsSection: {
        borderTop: "1px solid #e5e7eb",
        paddingTop: "16px",
        marginTop: "8px",
    },
    reviewsTitle: {
        fontSize: "14px",
        fontWeight: "600",
        color: "#1f2937",
        margin: "0 0 12px 0",
    },
    reviewCard: {
        background: "white",
        padding: "12px",
        borderRadius: "10px",
        marginBottom: "10px",
        borderLeft: "3px solid #667eea",
    },
    reviewHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "6px",
    },
    rating: {
        fontSize: "12px",
        fontWeight: "600",
        color: "#f59e0b",
    },
    reviewDate: {
        fontSize: "10px",
        color: "#9ca3af",
    },
    reviewComment: {
        margin: 0,
        fontSize: "12px",
        color: "#4b5563",
        fontStyle: "italic",
    },
    moreReviews: {
        fontSize: "12px",
        color: "#667eea",
        textAlign: "center",
        marginTop: "8px",
    },
    noReviews: {
        textAlign: "center",
        padding: "16px",
        color: "#9ca3af",
        fontSize: "13px",
        borderTop: "1px solid #e5e7eb",
        marginTop: "12px",
    },
    noResults: {
        textAlign: "center",
        padding: "48px",
        color: "#6b7280",
    },
    noResultsSub: {
        fontSize: "13px",
        marginTop: "8px",
    },
    backBtn: {
        width: "100%",
        marginTop: "24px",
        padding: "12px",
        background: "transparent",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        fontSize: "14px",
        fontWeight: "500",
        color: "#6b7280",
        cursor: "pointer",
        transition: "all 0.2s",
    },
};

// Add animation
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    button:hover {
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    input:focus {
        border-color: #667eea;
        box-shadow: 0 0 0 3px rgba(102,126,234,0.1);
    }
`;
document.head.appendChild(styleSheet);

export default DoctorLookup;