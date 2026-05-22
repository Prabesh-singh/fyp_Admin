import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    FaUserMd, FaStethoscope, FaCalendarAlt, FaUsers,
    FaStar, FaStarHalfAlt, FaRegStar, FaSearch, FaFilter,
    FaArrowLeft, FaBriefcase, FaIdCard, FaPhone, FaEnvelope,
    FaChartLine, FaTrophy, FaAward, FaShieldAlt, FaEye,
    FaStarOfLife, FaClinicMedical, FaRegClock
} from "react-icons/fa";
import { MdVerified, MdPending } from "react-icons/md";
import API_URL from "./config";

function DoctorPerformance() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSpecialization, setSelectedSpecialization] = useState("All");
    const [sortBy, setSortBy] = useState("rating");
    const [stats, setStats] = useState({ total: 0, avgRating: 0, specializations: 0 });
    const navigate = useNavigate();

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/doctor`);
            const doctorsData = res.data || [];

            // Calculate stats
            const avgRating = doctorsData.reduce((sum, doc) => sum + (doc.averageRating || 0), 0) / doctorsData.length;
            const uniqueSpecs = new Set(doctorsData.map(doc => doc.specialization).filter(Boolean));

            setStats({
                total: doctorsData.length,
                avgRating: avgRating.toFixed(1),
                specializations: uniqueSpecs.size
            });

            setDoctors(doctorsData);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching doctors:", err);
            setLoading(false);
        }
    };

    const specializations = [
        "All",
        ...new Set(doctors.map(doc => doc.specialization).filter(Boolean))
    ];

    const getSortedDoctors = () => {
        let filtered = doctors.filter(doctor => {
            const matchesSearch =
                doctor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doctor.specialization?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doctor.email?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesSpecialization =
                selectedSpecialization === "All" ||
                doctor.specialization === selectedSpecialization;

            return matchesSearch && matchesSpecialization;
        });

        // Sort doctors
        switch (sortBy) {
            case "rating":
                filtered.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
                break;
            case "experience":
                filtered.sort((a, b) => (b.experienceYears || 0) - (a.experienceYears || 0));
                break;
            case "name":
                filtered.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
                break;
            default:
                break;
        }

        return filtered;
    };

    const getExperienceLevel = (years = 0) => {
        if (years >= 15) return { label: "Senior Expert", color: "#059669", icon: "🏆", level: 5 };
        if (years >= 8) return { label: "Experienced", color: "#3b82f6", icon: "⭐", level: 4 };
        if (years >= 3) return { label: "Established", color: "#f59e0b", icon: "📈", level: 3 };
        return { label: "Rising Star", color: "#8b5cf6", icon: "🌱", level: 2 };
    };

    const getRatingColor = (rating = 0) => {
        if (rating >= 4.5) return "#10b981";
        if (rating >= 4.0) return "#3b82f6";
        if (rating >= 3.0) return "#f59e0b";
        return "#ef4444";
    };

    const getRatingLabel = (rating = 0) => {
        if (rating >= 4.5) return "Excellent";
        if (rating >= 4.0) return "Good";
        if (rating >= 3.0) return "Average";
        return "Needs Improvement";
    };

    const renderStars = (rating = 0) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<FaStar key={`f-${i}`} style={{ color: "#f59e0b", fontSize: "12px" }} />);
        }

        if (hasHalfStar) {
            stars.push(<FaStarHalfAlt key="half" style={{ color: "#f59e0b", fontSize: "12px" }} />);
        }

        while (stars.length < 5) {
            stars.push(<FaRegStar key={`e-${stars.length}`} style={{ color: "#d1d5db", fontSize: "12px" }} />);
        }

        return stars;
    };

    const getImageUrl = (path) => {
        if (!path) return `https://ui-avatars.com/api/?name=Doctor&background=3b82f6&color=fff&size=100&bold=true`;
        const fixedPath = path.replace(/\\/g, "/");
        return `${API_URL}/${fixedPath}`;
    };

    const filteredDoctors = getSortedDoctors();

    if (loading) {
        return (
            <div style={styles.loadingContainer}>
                <div style={styles.loadingCard}>
                    <div style={styles.spinner} />
                    <h3 style={styles.loadingTitle}>Loading Doctors...</h3>
                    <p style={styles.loadingSubtitle}>Fetching performance data and ratings</p>
                </div>
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                    @keyframes pulse {
                        0%, 100% { opacity: 1; }
                        50% { opacity: 0.5; }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <style>{`
                .card-hover:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 24px -8px rgba(0,0,0,0.15);
                    transition: all 0.3s ease;
                }
            `}</style>

            {/* Header Section */}
            <div style={styles.header}>
                <div style={styles.headerTop}>
                    <div style={styles.headerLeft}>
                        <h1 style={styles.headerTitle}>
                            <FaUserMd style={{ color: "#3b82f6" }} /> Doctor Performance Dashboard
                        </h1>
                        <p style={styles.headerSubtitle}>Track and analyze doctor performance metrics</p>
                    </div>
                    <button onClick={() => navigate("/overview")} style={styles.backButton}>
                        <FaArrowLeft /> Back to Overview
                    </button>
                </div>

                {/* Stats Cards */}
                <div style={styles.statsGrid}>
                    <div style={styles.statCard}>
                        <div style={{ ...styles.statIcon, background: "#3b82f6" }}>
                            <FaUserMd size={24} />
                        </div>
                        <div>
                            <h3 style={styles.statValue}>{stats.total}</h3>
                            <p style={styles.statLabel}>Total Doctors</p>
                        </div>
                    </div>

                    <div style={styles.statCard}>
                        <div style={{ ...styles.statIcon, background: "#10b981" }}>
                            <FaClinicMedical size={24} />
                        </div>
                        <div>
                            <h3 style={styles.statValue}>{stats.specializations}</h3>
                            <p style={styles.statLabel}>Specializations</p>
                        </div>
                    </div>
                </div>

                {/* Filters Section */}
                <div style={styles.filterSection}>
                    <div style={styles.searchWrapper}>
                        <FaSearch style={styles.searchIcon} />
                        <input
                            placeholder="Search by name, specialization, or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={styles.searchInput}
                        />
                    </div>

                    <div style={styles.filterControls}>
                        <select
                            value={selectedSpecialization}
                            onChange={(e) => setSelectedSpecialization(e.target.value)}
                            style={styles.filterSelect}
                        >
                            {specializations.map((s, i) => (
                                <option key={i} value={s}>{s}</option>
                            ))}
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            style={styles.sortSelect}
                        >
                            <option value="rating">Sort by Rating</option>
                            <option value="experience">Sort by Experience</option>
                            <option value="name">Sort by Name</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Results Summary */}
            <div style={styles.resultsSummary}>
                <span>Showing {filteredDoctors.length} doctors</span>
                {searchTerm && <span>Search: "{searchTerm}"</span>}
                {selectedSpecialization !== "All" && <span>Specialization: {selectedSpecialization}</span>}
            </div>

            {/* Doctors Grid */}
            {filteredDoctors.length === 0 ? (
                <div style={styles.emptyState}>
                    <FaUserMd size={48} style={{ color: "#cbd5e1" }} />
                    <h3>No doctors found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                </div>
            ) : (
                <div style={styles.grid}>
                    {filteredDoctors.map(doc => {
                        const rating = doc.averageRating || 0;
                        const exp = getExperienceLevel(doc.experienceYears);
                        const ratingColor = getRatingColor(rating);
                        const ratingLabel = getRatingLabel(rating);

                        return (
                            <div
                                key={doc._id}
                                className="card-hover"
                                style={styles.card}
                                onClick={() => navigate(`/doctor-overview/${doc._id}`)}
                            >
                                {/* Badge */}
                                <div style={{ ...styles.badge, background: exp.color }}>
                                    {exp.icon} {exp.label}
                                </div>

                                {/* Profile Section */}
                                <div style={styles.profileSection}>
                                    <img
                                        src={getImageUrl(doc.profilePic)}
                                        alt={doc.name}
                                        style={styles.image}
                                    />
                                    <div style={styles.ratingBadge} style={{ ...styles.ratingBadge, backgroundColor: ratingColor }}>
                                        {rating.toFixed(1)}
                                    </div>
                                </div>

                                {/* Doctor Info */}
                                <h3 style={styles.doctorName}>{doc.name || "Doctor"}</h3>
                                <p style={styles.specialization}>
                                    <FaStethoscope style={{ fontSize: "12px" }} /> {doc.specialization || "General Medicine"}
                                </p>

                                {/* Rating Section */}
                              

                                {/* Details Grid */}
                                <div style={styles.detailsGrid}>
                                    <div style={styles.detailItem}>
                                        <FaBriefcase style={styles.detailIcon} />
                                        <span>{doc.experienceYears || 0} years</span>
                                    </div>
                                    <div style={styles.detailItem}>
                                        <FaRegClock style={styles.detailIcon} />
                                        <span>Full-time</span>
                                    </div>
                                    <div style={styles.detailItem}>
                                        <FaPhone style={styles.detailIcon} />
                                        <span>{doc.phone || "N/A"}</span>
                                    </div>
                                    <div style={styles.detailItem}>
                                        <FaEnvelope style={styles.detailIcon} />
                                        <span style={styles.email}>{doc.email?.split('@')[0]}</span>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div style={styles.cardFooter}>
                                    <div style={styles.doctorId}>
                                        <FaIdCard size={10} /> ID: {doc._id.slice(-6)}
                                    </div>
                                    <button style={styles.viewButton}>
                                        View Profile <FaEye size={12} />
                                    </button>
                                </div>

                                {/* Performance Indicator */}
                                {rating >= 4.5 && (
                                    <div style={styles.topPerformerBadge}>
                                        <FaTrophy size={12} /> Top Performer
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        padding: "24px 32px",
        background: "#f1f5f9",
        minHeight: "100vh",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    },

    header: {
        marginBottom: "28px"
    },

    headerTop: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "24px",
        flexWrap: "wrap",
        gap: "16px"
    },

    headerLeft: {
        flex: 1
    },

    headerTitle: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#0f172a",
        margin: "0 0 8px 0",
        display: "flex",
        alignItems: "center",
        gap: "12px"
    },

    headerSubtitle: {
        fontSize: "14px",
        color: "#64748b",
        margin: 0
    },

    backButton: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 20px",
        background: "white",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        fontSize: "14px",
        fontWeight: "500",
        color: "#475569",
        cursor: "pointer",
        transition: "all 0.2s"
    },

    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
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
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
    },

    statIcon: {
        width: "48px",
        height: "48px",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white"
    },

    statValue: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#0f172a",
        margin: 0,
        lineHeight: 1.2
    },

    statLabel: {
        fontSize: "13px",
        color: "#64748b",
        margin: "4px 0 0 0"
    },

    filterSection: {
        display: "flex",
        gap: "16px",
        flexWrap: "wrap",
        alignItems: "center",
        marginTop: "8px"
    },

    searchWrapper: {
        flex: 1,
        position: "relative"
    },

    searchIcon: {
        position: "absolute",
        left: "14px",
        top: "50%",
        transform: "translateY(-50%)",
        color: "#94a3b8",
        fontSize: "14px"
    },

    searchInput: {
        width: "100%",
        padding: "12px 16px 12px 40px",
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        fontSize: "14px",
        background: "white",
        transition: "all 0.2s",
        outline: "none"
    },

    filterControls: {
        display: "flex",
        gap: "12px"
    },

    filterSelect: {
        padding: "10px 16px",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        fontSize: "14px",
        background: "white",
        cursor: "pointer",
        outline: "none"
    },

    sortSelect: {
        padding: "10px 16px",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        fontSize: "14px",
        background: "white",
        cursor: "pointer",
        outline: "none"
    },

    resultsSummary: {
        display: "flex",
        gap: "16px",
        padding: "12px 0",
        fontSize: "13px",
        color: "#64748b",
        borderBottom: "1px solid #e2e8f0",
        marginBottom: "20px"
    },

    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "24px"
    },

    card: {
        background: "white",
        borderRadius: "20px",
        padding: "20px",
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
        position: "relative",
        transition: "all 0.3s ease",
        border: "1px solid #f1f5f9"
    },

    badge: {
        position: "absolute",
        top: "16px",
        right: "16px",
        padding: "4px 12px",
        color: "white",
        borderRadius: "20px",
        fontSize: "11px",
        fontWeight: "600"
    },

    profileSection: {
        display: "flex",
        justifyContent: "center",
        marginBottom: "16px",
        position: "relative"
    },

    image: {
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        objectFit: "cover",
        border: "3px solid white",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
    },

    ratingBadge: {
        position: "absolute",
        bottom: "0",
        right: "calc(50% - 60px)",
        background: "#10b981",
        color: "white",
        padding: "2px 8px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "600"
    },

    doctorName: {
        fontSize: "18px",
        fontWeight: "600",
        color: "#0f172a",
        textAlign: "center",
        margin: "0 0 4px 0"
    },

    specialization: {
        fontSize: "13px",
        color: "#64748b",
        textAlign: "center",
        margin: "0 0 12px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px"
    },

    ratingContainer: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        marginBottom: "16px"
    },

    stars: {
        display: "flex",
        gap: "2px"
    },

    ratingLabel: {
        fontSize: "11px",
        fontWeight: "600",
        padding: "2px 8px",
        borderRadius: "12px",
        background: "#f8fafc"
    },

    detailsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "10px",
        marginBottom: "16px",
        padding: "12px 0",
        borderTop: "1px solid #f1f5f9",
        borderBottom: "1px solid #f1f5f9"
    },

    detailItem: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "12px",
        color: "#475569"
    },

    detailIcon: {
        fontSize: "11px",
        color: "#94a3b8"
    },

    email: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
        maxWidth: "120px"
    },

    cardFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },

    doctorId: {
        fontSize: "10px",
        color: "#94a3b8",
        display: "flex",
        alignItems: "center",
        gap: "4px"
    },

    viewButton: {
        padding: "6px 14px",
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        borderRadius: "8px",
        fontSize: "12px",
        fontWeight: "500",
        color: "#3b82f6",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        transition: "all 0.2s"
    },

    topPerformerBadge: {
        position: "absolute",
        top: "16px",
        left: "16px",
        background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
        padding: "4px 10px",
        borderRadius: "20px",
        fontSize: "10px",
        fontWeight: "600",
        color: "white",
        display: "flex",
        alignItems: "center",
        gap: "4px"
    },

    emptyState: {
        textAlign: "center",
        padding: "60px 20px",
        background: "white",
        borderRadius: "20px",
        color: "#94a3b8"
    },

    loadingContainer: {
        minHeight: "100vh",
        background: "#f1f5f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },

    loadingCard: {
        background: "white",
        padding: "32px",
        borderRadius: "20px",
        textAlign: "center",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
    },

    spinner: {
        width: "40px",
        height: "40px",
        border: "3px solid #e2e8f0",
        borderTop: "3px solid #3b82f6",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        margin: "0 auto 16px"
    },

    loadingTitle: {
        color: "#0f172a",
        margin: "0 0 8px 0",
        fontSize: "16px"
    },

    loadingSubtitle: {
        color: "#64748b",
        margin: 0,
        fontSize: "13px"
    }
};

export default DoctorPerformance;