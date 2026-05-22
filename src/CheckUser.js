// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API_URL from "./config";

// function UserLookup() {
//     const navigate = useNavigate();

//     const [fullNameInput, setFullNameInput] = useState("");
//     const [searchedName, setSearchedName] = useState("");
//     const [userData, setUserData] = useState(null);
//     const [loading, setLoading] = useState(false);

//     const handleCheckUser = async () => {
//         if (!fullNameInput.trim()) {
//             alert("Please enter a user full name.");
//             return;
//         }

//         setLoading(true);
//         setUserData(null);

//         try {
//             // encode spaces like John Doe => John%20Doe
//             const response = await fetch(
//                 `${API_URL}/api/auth/user/fullname/${encodeURIComponent(fullNameInput)}`
//             );

//             const data = await response.json();

//             if (data.success) {
//                 setUserData(data.user);
//                 setSearchedName(fullNameInput); // store searched name
//             } else {
//                 alert("User not found.");
//             }

//         } catch (err) {
//             console.error("Fetch Error:", err);
//             alert("Connection error. Ensure backend is running.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div style={containerStyle}>
//             <div style={cardStyle}>
//                 <div style={{ fontSize: "3rem", marginBottom: "10px" }}>
//                     🔍
//                 </div>

//                 <h2 style={{
//                     color: "#2c3e50",
//                     margin: "0 0 10px 0"
//                 }}>
//                     Search User By Name
//                 </h2>

//                 <p style={{
//                     color: "#7f8c8d",
//                     fontSize: "0.95rem",
//                     marginBottom: "20px"
//                 }}>
//                     Search user details using full name.
//                 </p>

//                 <div style={searchContainer}>
//                     <input
//                         type="text"
//                         placeholder="Enter Full Name (e.g John Doe)"
//                         value={fullNameInput}
//                         onChange={(e) => setFullNameInput(e.target.value)}
//                         onKeyDown={(e) => {
//                             if (e.key === "Enter") {
//                                 handleCheckUser();
//                             }
//                         }}
//                         style={inputStyle}
//                     />

//                     <button
//                         onClick={handleCheckUser}
//                         disabled={loading}
//                         style={searchButtonStyle}
//                     >
//                         {loading ? "..." : "Search"}
//                     </button>
//                 </div>

//                 {searchedName && (
//                     <p style={{
//                         color: "#4a90e2",
//                         fontWeight: "600",
//                         marginBottom: "15px"
//                     }}>
//                         Search Result For: {searchedName}
//                     </p>
//                 )}

//                 {userData && (
//                     <div style={detailsBoxStyle}>

//                         <div style={detailRow}>
//                             <span style={label}>User ID:</span>
//                             <span style={value}>{userData._id}</span>
//                         </div>

//                         <div style={detailRow}>
//                             <span style={label}>Full Name:</span>
//                             <span style={value}>{userData.fullName}</span>
//                         </div>

//                         <div style={detailRow}>
//                             <span style={label}>Email:</span>
//                             <span style={value}>{userData.email}</span>
//                         </div>

//                         <div style={detailRow}>
//                             <span style={label}>Phone:</span>
//                             <span style={value}>
//                                 {userData.phone || "N/A"}
//                             </span>
//                         </div>

//                         <div style={detailRow}>
//                             <span style={label}>Address:</span>
//                             <span style={value}>
//                                 {userData.address || "N/A"}
//                             </span>
//                         </div>

//                         <div style={detailRow}>
//                             <span style={label}>Gender:</span>
//                             <span style={value}>
//                                 {userData.gender || "N/A"}
//                             </span>
//                         </div>

//                         <div style={detailRow}>
//                             <span style={label}>Date of Birth:</span>
//                             <span style={value}>
//                                 {userData.dob
//                                     ? new Date(userData.dob).toLocaleDateString()
//                                     : "N/A"}
//                             </span>
//                         </div>

//                         <div style={detailRow}>
//                             <span style={label}>Date of Birth:</span>
//                             <span style={value}>
//                                 {userData.dob
//                                     ? new Date(
//                                         userData.dob
//                                     ).toLocaleDateString()
//                                     : "N/A"}
//                             </span>
//                         </div>


//                     </div>
//                 )}

//                 <button
//                     onClick={() => navigate("/overview")}
//                     style={backButtonStyle}
//                 >
//                     ← Back to Dashboard
//                 </button>

//             </div>
//         </div>
//     );
// }


// // ---------- Styles ----------

// const containerStyle = {
//     minHeight: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "#f4f7f6",
//     padding: "20px",
//     fontFamily: "Segoe UI, Arial"
// };

// const cardStyle = {
//     background: "white",
//     padding: "40px",
//     borderRadius: "20px",
//     boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
//     width: "100%",
//     maxWidth: "500px",
//     textAlign: "center"
// };

// const searchContainer = {
//     display: "flex",
//     gap: "10px",
//     marginBottom: "25px"
// };

// const inputStyle = {
//     flex: 3,
//     padding: "14px",
//     borderRadius: "10px",
//     border: "2px solid #edf2f7",
//     fontSize: "0.95rem",
//     outline: "none"
// };

// const searchButtonStyle = {
//     flex: 1,
//     background: "#4a90e2",
//     color: "white",
//     border: "none",
//     borderRadius: "10px",
//     cursor: "pointer",
//     fontWeight: "600"
// };

// const detailsBoxStyle = {
//     textAlign: "left",
//     background: "#fafbfc",
//     padding: "20px",
//     borderRadius: "15px",
//     border: "1px solid #ebf0f5",
//     marginTop: "10px"
// };

// const detailRow = {
//     display: "flex",
//     justifyContent: "space-between",
//     padding: "8px 0",
//     borderBottom: "1px solid #f1f4f8"
// };

// const label = {
//     color: "#718096",
//     fontWeight: "500"
// };

// const value = {
//     color: "#2d3748",
//     fontWeight: "600"
// };

// const footerStyle = {
//     marginTop: "15px",
//     fontSize: "12px",
//     color: "#a0aec0",
//     textAlign: "center"
// };

// const backButtonStyle = {
//     marginTop: "25px",
//     background: "none",
//     border: "none",
//     color: "#4a90e2",
//     cursor: "pointer",
//     fontWeight: "600"
// };

// export default UserLookup;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "./config";

function UserLookup() {
    const navigate = useNavigate();

    const [fullNameInput, setFullNameInput] = useState("");
    const [searchedName, setSearchedName] = useState("");
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCheckUser = async () => {
        if (!fullNameInput.trim()) {
            alert("Please enter a user full name.");
            return;
        }

        setLoading(true);
        setUserData(null);

        try {
            const response = await fetch(
                `${API_URL}/api/auth/user/fullname/${encodeURIComponent(fullNameInput)}`
            );

            const data = await response.json();

            if (data.success) {
                setUserData(data.user);
                setSearchedName(fullNameInput);
            } else {
                alert("User not found.");
            }
        } catch (err) {
            console.error("Fetch Error:", err);
            alert("Connection error. Ensure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    const handleCopyUserId = async () => {
        try {
            await navigator.clipboard.writeText(userData._id);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error("Copy failed:", error);
            alert("Failed to copy User ID");
        }
    };

    const imageUrl = userData?.profileImage
        ? `${API_URL}/${userData.profileImage.replace(/\\/g, "/")}`
        : `https://ui-avatars.com/api/?background=0D9488&color=fff&bold=true&size=120&name=${encodeURIComponent(userData?.fullName || "User")}`;

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                {/* Header */}
                <div style={styles.header}>
                    <div style={styles.iconCircle}>🔍</div>
                    <h1 style={styles.title}>User Lookup</h1>
                    <p style={styles.subtitle}>Search and view user details</p>
                </div>

                {/* Search Section */}
                <div style={styles.searchSection}>
                    <input
                        type="text"
                        placeholder="Full name"
                        value={fullNameInput}
                        onChange={(e) => setFullNameInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleCheckUser()}
                        style={styles.input}
                    />
                    <button onClick={handleCheckUser} disabled={loading} style={styles.button}>
                        {loading ? "Searching..." : "Search"}
                    </button>
                </div>

                {/* Results */}
                {searchedName && !userData && !loading && (
                    <div style={styles.messageBox}>
                        No user found with name "{searchedName}"
                    </div>
                )}

                {/* User Information */}
                {userData && (
                    <div style={styles.userContainer}>
                        {/* Profile Image */}
                        <div style={styles.imageWrapper}>
                            <img src={imageUrl} alt={userData.fullName} style={styles.image} />
                        </div>

                        {/* Name */}
                        <h2 style={styles.userName}>{userData.fullName}</h2>

                        {/* User ID with Copy */}
                        <div style={styles.idSection}>
                            <span style={styles.idLabel}>User ID</span>
                            <div style={styles.idWrapper}>
                                <code style={styles.idValue}>{userData._id}</code>
                                <button onClick={handleCopyUserId} style={styles.copyBtn}>
                                    {copied ? "Copied" : "Copy"}
                                </button>
                            </div>
                        </div>

                        {/* Details Grid */}
                        <div style={styles.grid}>
                            <div style={styles.gridItem}>
                                <span style={styles.gridLabel}>Email</span>
                                <span style={styles.gridValue}>{userData.email}</span>
                            </div>

                            <div style={styles.gridItem}>
                                <span style={styles.gridLabel}>Phone</span>
                                <span style={styles.gridValue}>{userData.phone || "—"}</span>
                            </div>

                            <div style={styles.gridItem}>
                                <span style={styles.gridLabel}>Gender</span>
                                <span style={styles.gridValue}>{userData.gender || "—"}</span>
                            </div>

                            <div style={styles.gridItem}>
                                <span style={styles.gridLabel}>Date of Birth</span>
                                <span style={styles.gridValue}>
                                    {userData.dob ? new Date(userData.dob).toLocaleDateString() : "—"}
                                </span>
                            </div>

                            <div style={styles.gridItem}>
                                <span style={styles.gridLabel}>Address</span>
                                <span style={styles.gridValue}>{userData.address || "—"}</span>
                            </div>

                            <div style={styles.gridItem}>
                                <span style={styles.gridLabel}>Member Since</span>
                                <span style={styles.gridValue}>
                                    {userData.createdAt ? new Date(userData.createdAt).toLocaleDateString() : "—"}
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Back Button */}
                <button onClick={() => navigate("/overview")} style={styles.backBtn}>
                    ← Back
                </button>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        backgroundColor: "#f3f4f6",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
    card: {
        maxWidth: "720px",
        width: "100%",
        backgroundColor: "#ffffff",
        borderRadius: "16px",
        padding: "40px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.1)",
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
        backgroundColor: "#f3f4f6",
        borderRadius: "32px",
        fontSize: "28px",
    },
    title: {
        fontSize: "24px",
        fontWeight: "600",
        color: "#111827",
        margin: "0 0 8px 0",
    },
    subtitle: {
        fontSize: "14px",
        color: "#6b7280",
        margin: 0,
    },
    searchSection: {
        display: "flex",
        gap: "8px",
        marginBottom: "24px",
    },
    input: {
        flex: 1,
        padding: "10px 12px",
        fontSize: "14px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        outline: "none",
        transition: "border-color 0.2s",
    },
    button: {
        padding: "10px 20px",
        fontSize: "14px",
        fontWeight: "500",
        color: "#ffffff",
        backgroundColor: "#0D9488",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "background-color 0.2s",
    },
    messageBox: {
        textAlign: "center",
        padding: "32px",
        color: "#dc2626",
        backgroundColor: "#fef2f2",
        borderRadius: "8px",
        fontSize: "14px",
    },
    userContainer: {
        marginTop: "16px",
        textAlign: "center",
    },
    imageWrapper: {
        display: "flex",
        justifyContent: "center",
        marginBottom: "16px",
    },
    image: {
        width: "96px",
        height: "96px",
        borderRadius: "48px",
        objectFit: "cover",
        border: "3px solid #ffffff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    },
    userName: {
        fontSize: "20px",
        fontWeight: "600",
        color: "#111827",
        margin: "0 0 16px 0",
    },
    idSection: {
        marginBottom: "24px",
        padding: "12px",
        backgroundColor: "#f9fafb",
        borderRadius: "8px",
        textAlign: "left",
    },
    idLabel: {
        display: "block",
        fontSize: "12px",
        fontWeight: "500",
        color: "#6b7280",
        marginBottom: "6px",
        textTransform: "uppercase",
        letterSpacing: "0.5px",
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
        padding: "4px 10px",
        fontSize: "12px",
        fontWeight: "500",
        color: "#0D9488",
        backgroundColor: "#ffffff",
        border: "1px solid #d1d5db",
        borderRadius: "6px",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    grid: {
        display: "grid",
        gap: "12px",
        marginBottom: "24px",
    },
    gridItem: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 0",
        borderBottom: "1px solid #f3f4f6",
    },
    gridLabel: {
        fontSize: "13px",
        fontWeight: "500",
        color: "#6b7280",
    },
    gridValue: {
        fontSize: "13px",
        color: "#111827",
        fontWeight: "500",
        textAlign: "right",
        wordBreak: "break-word",
        maxWidth: "60%",
    },
    backBtn: {
        width: "100%",
        padding: "10px",
        fontSize: "14px",
        fontWeight: "500",
        color: "#6b7280",
        backgroundColor: "transparent",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.2s",
        marginTop: "8px",
    },
};

export default UserLookup;