// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API_URL from "./config";

// const ChatDoctorList = () => {
//     const AdminId = "69c936a9f1c723eca429864e";
//     const navigate = useNavigate();

//     const [chatUsers, setChatUsers] = useState([]);
//     const [loading, setLoading] = useState(true);

//     const APPOINTMENT_API = `${API_URL}/api/attendance/all`;
//     const USERS_API = `${API_URL}/api/auth/users`;

//     const fetchChatUsers = async () => {
//         try {
//             setLoading(true);

//             // ✅ fetch both APIs
//             const [appointmentRes, usersRes] = await Promise.all([
//                 fetch(APPOINTMENT_API),
//                 fetch(USERS_API),
//             ]);

//             const appointmentData = await appointmentRes.json();
//             const usersData = await usersRes.json();

//             const users = Array.isArray(usersData)
//                 ? usersData
//                 : usersData.users || [];

//             const usersMap = new Map();
//             users.forEach((user) => {
//                 usersMap.set(user._id, user);
//             });

//             let appointments = Array.isArray(appointmentData)
//                 ? appointmentData
//                 : appointmentData.appointments || [];

//             const uniqueUsersMap = new Map();

//             appointments.forEach((item) => {
//                 const userObj = item.userId || item.patientId;
//                 if (!userObj || !userObj._id) return;

//                 const patientId = userObj._id;

//                 // ✅ attach latest profileImage from users API
//                 const fullUser = usersMap.get(patientId);

//                 const mergedItem = {
//                     ...item,
//                     userId: {
//                         ...userObj,
//                         profileImage: fullUser?.profileImage,
//                     },
//                 };

//                 if (!uniqueUsersMap.has(patientId)) {
//                     uniqueUsersMap.set(patientId, mergedItem);
//                 } else {
//                     const existing = uniqueUsersMap.get(patientId);
//                     const existingDate = new Date(
//                         existing.scheduledAt || existing.createdAt
//                     ).getTime();

//                     const newDate = new Date(
//                         item.scheduledAt || item.createdAt
//                     ).getTime();

//                     if (newDate > existingDate) {
//                         uniqueUsersMap.set(patientId, mergedItem);
//                     }
//                 }
//             });

//             setChatUsers(Array.from(uniqueUsersMap.values()));
//         } catch (err) {
//             console.error("Fetch error:", err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchChatUsers();
//     }, []);

//     const getProfileImage = (user) => {
//         if (!user?.profileImage) {
//             return "https://via.placeholder.com/100";
//         }

//         return `${API_URL}/${user.profileImage.replace(/\\/g, "/")}`;
//     };

//     const handleUserClick = (item) => {
//         const user = item.userId || item.patientId;

//         navigate("/chat", {
//             state: {
//                 roomId: item._id,
//                 userId: AdminId,
//                 otherParticipantName: user.fullName || "User",
//                 otherParticipantPhoto: getProfileImage(user),
//                 currentUserRole: "Admin",
//                 patientId: user._id,
//             },
//         });
//     };

//     if (loading) {
//         return (
//             <div style={styles.loader}>
//                 <div style={styles.spinner}></div>
//                 <p style={{ marginTop: "10px", color: "#667eea" }}>
//                     Loading Patient Inboxes...
//                 </p>
//             </div>
//         );
//     }

//     return (
//         <div style={styles.container}>
//             <div style={styles.header}>
//                 <h2 style={styles.headerTitle}>Patient Messages</h2>
//                 <span style={styles.countBadge}>
//                     {chatUsers.length} Active Chats
//                 </span>
//             </div>

//             <div style={styles.list}>
//                 {chatUsers.map((item) => {
//                     const user = item.userId || item.patientId;

//                     return (
//                         <div
//                             key={user._id}
//                             style={styles.card}
//                             onClick={() => handleUserClick(item)}
//                         >
//                             <img
//                                 src={getProfileImage(user)}
//                                 alt="profile"
//                                 style={styles.avatar}
//                             />

//                             <div style={styles.infoContainer}>
//                                 <h4 style={styles.name}>
//                                     {user.fullName}
//                                 </h4>

//                                 <div style={styles.statusRow}>
//                                     <span
//                                         style={{
//                                             ...styles.statusDot,
//                                             backgroundColor:
//                                                 item.status === "completed"
//                                                     ? "#10b981"
//                                                     : "#f59e0b",
//                                         }}
//                                     ></span>

//                                     <p style={styles.status}>
//                                         Appt Status: {item.status}
//                                     </p>
//                                 </div>
//                             </div>

//                             <div style={styles.arrow}>Open Chat →</div>
//                         </div>
//                     );
//                 })}
//             </div>
//         </div>
//     );
// };

// const styles = {
//     container: {
//         padding: "20px",
//         maxWidth: "800px",
//         margin: "0 auto",
//         fontFamily: "'Inter', sans-serif",
//     },
//     header: {
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "space-between",
//         marginBottom: "20px",
//         borderBottom: "2px solid #f1f5f9",
//         paddingBottom: "10px",
//     },
//     headerTitle: {
//         fontSize: "24px",
//         margin: 0,
//         color: "#1e293b",
//     },
//     countBadge: {
//         background: "#e0e7ff",
//         color: "#4338ca",
//         padding: "4px 12px",
//         borderRadius: "20px",
//         fontSize: "12px",
//         fontWeight: "bold",
//     },
//     list: {
//         display: "flex",
//         flexDirection: "column",
//         gap: "12px",
//     },
//     card: {
//         display: "flex",
//         flexDirection: "row",
//         backgroundColor: "#fff",
//         padding: "16px",
//         borderRadius: "12px",
//         alignItems: "center",
//         boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
//         cursor: "pointer",
//         transition: "all 0.2s ease",
//         border: "1px solid #e2e8f0",
//     },
//     avatar: {
//         width: "50px",
//         height: "50px",
//         borderRadius: "50%",
//         marginRight: "15px",
//         objectFit: "cover",
//         border: "2px solid #667eea",
//     },
//     infoContainer: { flex: 1 },
//     name: {
//         margin: 0,
//         fontSize: "17px",
//         fontWeight: "600",
//         color: "#1e293b",
//     },
//     statusRow: {
//         display: "flex",
//         alignItems: "center",
//         marginTop: "4px",
//     },
//     statusDot: {
//         width: "8px",
//         height: "8px",
//         borderRadius: "50%",
//         marginRight: "6px",
//     },
//     status: {
//         margin: 0,
//         fontSize: "13px",
//         color: "#64748b",
//         textTransform: "capitalize",
//     },
//     arrow: {
//         color: "#667eea",
//         fontSize: "14px",
//         fontWeight: "bold",
//     },
//     loader: {
//         height: "60vh",
//         display: "flex",
//         flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     spinner: {
//         width: "40px",
//         height: "40px",
//         border: "4px solid #f3f3f3",
//         borderTop: "4px solid #667eea",
//         borderRadius: "50%",
//         animation: "spin 1s linear infinite",
//     },
// };

// export default ChatDoctorList;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "./config";

const ChatDoctorList = () => {
    // Current logged-in Admin ID
    const AdminId = "69c936a9f1c723eca429864e";
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Endpoint for all registered users
    const USERS_API = `${API_URL}/api/auth/users`;

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await fetch(USERS_API);
            const data = await response.json();

            if (data.success) {
                // Filter out the admin themselves so they don't chat with themselves
                const filteredUsers = data.users.filter(u => u._id !== AdminId);
                setUsers(filteredUsers);
            }
        } catch (err) {
            console.error("Error fetching registered users:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const getProfileImage = (user) => {
        // Use the profileImage field from your JSON
        if (!user?.profileImage) {
            return "https://via.placeholder.com/100";
        }
        // Normalize backslashes from Windows-style paths (uploads\image.jpg) to URL slashes
        return `${API_URL}/${user.profileImage.replace(/\\/g, "/")}`;
    };

    const handleUserClick = (user) => {
        navigate("/chat", {
            state: {
                roomId: user._id, // Using user ID as a consistent Room ID for Admin-User chat
                userId: AdminId,
                otherParticipantName: user.fullName || "User",
                otherParticipantPhoto: getProfileImage(user),
                currentUserRole: "Admin",
                patientId: user._id,
            },
        });
    };

    if (loading) {
        return (
            <div style={styles.loader}>
                <div style={styles.spinner}></div>
                <p style={{ marginTop: "15px", color: "#4f46e5" }}>Loading Patient Directory...</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h2 style={styles.headerTitle}>User Messages</h2>
                    <p style={styles.subHeader}>Select a registered user to start chatting</p>
                </div>
                <span style={styles.countBadge}>
                    {users.length} Total Users
                </span>
            </div>

            <div style={styles.list}>
                {users.length > 0 ? (
                    users.map((user) => (
                        <div
                            key={user._id}
                            style={styles.card}
                            onClick={() => handleUserClick(user)}
                        >
                            <img
                                src={getProfileImage(user)}
                                alt={user.fullName}
                                style={styles.avatar}
                            />

                            <div style={styles.infoContainer}>
                                <h4 style={styles.name}>{user.fullName}</h4>
                                <p style={styles.detailText}>{user.email}</p>
                                <div style={styles.metaRow}>
                                    <span style={styles.tag}>{user.gender || 'Not Specified'}</span>
                                    <span style={styles.dot}>•</span>
                                    <span style={styles.detailText}>Joined: {new Date(user.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>

                            <div style={styles.actionArea}>
                                <div style={styles.chatLink}>Open Chat →</div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={styles.emptyState}>No registered users found.</div>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: "30px 20px",
        maxWidth: "850px",
        margin: "0 auto",
        fontFamily: "'Inter', system-ui, sans-serif",
    },
    header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "25px",
        paddingBottom: "15px",
        borderBottom: "1px solid #e2e8f0",
    },
    headerTitle: {
        fontSize: "26px",
        margin: 0,
        color: "#0f172a",
        fontWeight: "700",
    },
    subHeader: {
        margin: "5px 0 0 0",
        color: "#64748b",
        fontSize: "14px",
    },
    countBadge: {
        background: "#e0e7ff",
        color: "#4338ca",
        padding: "6px 14px",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "600",
    },
    list: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
    },
    card: {
        display: "flex",
        flexDirection: "row",
        backgroundColor: "#fff",
        padding: "16px",
        borderRadius: "14px",
        alignItems: "center",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.04)",
        cursor: "pointer",
        transition: "all 0.2s ease",
        border: "1px solid #f1f5f9",
    },
    avatar: {
        width: "56px",
        height: "56px",
        borderRadius: "50%",
        marginRight: "16px",
        objectFit: "cover",
        border: "2px solid #eef2ff",
    },
    infoContainer: { flex: 1 },
    name: {
        margin: 0,
        fontSize: "17px",
        fontWeight: "600",
        color: "#1e293b",
    },
    detailText: {
        margin: "2px 0",
        fontSize: "13px",
        color: "#64748b",
    },
    metaRow: {
        display: "flex",
        alignItems: "center",
        marginTop: "4px",
        gap: "8px"
    },
    tag: {
        fontSize: "11px",
        background: "#f1f5f9",
        padding: "2px 8px",
        borderRadius: "4px",
        textTransform: "capitalize",
        color: "#475569"
    },
    dot: { color: "#cbd5e1" },
    chatLink: {
        color: "#4f46e5",
        fontSize: "14px",
        fontWeight: "600",
    },
    loader: {
        height: "60vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
    },
    spinner: {
        width: "40px",
        height: "40px",
        border: "4px solid #f3f3f3",
        borderTop: "4px solid #4f46e5",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
    },
    emptyState: {
        textAlign: "center",
        padding: "40px",
        color: "#94a3b8",
    }
};

export default ChatDoctorList;