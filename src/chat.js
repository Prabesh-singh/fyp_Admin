import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import API_URL from "./config";

const Chat = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const scrollRef = useRef(null);

    // 1. Extract data - We need the user's ID to build the correct Room ID
    const rawRoomId = state?.roomId;
    const adminId = state?.userId;
    const patientId = state?.patientId; // Ensure you pass the Patient's ID in state when navigating here
    const otherName = state?.otherParticipantName;
    const role = (state?.currentUserRole || "admin").toLowerCase();

    // 2. ROOM SYNC LOGIC: Force the admin into the "room_adminId_userId" format
    // if the roomId passed isn't already in that format.
    const syncRoomId = rawRoomId?.startsWith("room_")
        ? rawRoomId
        : `room_${adminId}_${patientId}`;

    const [socket, setSocket] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    useEffect(() => {
        if (!syncRoomId || !adminId) {
            console.error("Missing Room or Admin ID");
            navigate("/messages");
            return;
        }

        // Load History using the SYNCED Room ID
        const loadChatHistory = async () => {
            try {
                const response = await fetch(`${API_URL}/api/chat/messages/${syncRoomId}/${adminId}`);
                const data = await response.json();
                if (Array.isArray(data)) setMessages(data);
            } catch (error) {
                console.error("History load error:", error);
            }
        };

        loadChatHistory();

        const s = io(`${API_URL}`, { transports: ["websocket"] });

        s.on("connect", () => {
            console.log("Admin connected to socket. Joining room:", syncRoomId);
            s.emit("join_room", {
                roomId: syncRoomId,
                userId: adminId,
                senderRole: role
            });
        });

        s.on("receive_message", (msg) => {
            // Only add message if it belongs to this room
            if (msg.roomId === syncRoomId) {
                setMessages((prev) => [...prev, msg]);
            }
        });

        setSocket(s);

        return () => {
            s.disconnect();
        };
    }, [syncRoomId, adminId, navigate, role]);

    const sendMessage = (e) => {
        if (e) e.preventDefault();
        if (!newMessage.trim() || !socket) return;

        const messageData = {
            roomId: syncRoomId, // Send to the synced room
            senderId: adminId,
            senderRole: role,
            text: newMessage,
        };

        socket.emit("send_message", messageData);
        setNewMessage("");
    };

    return (
        <div style={styles.pageWrapper}>
            <div style={styles.container}>
                <div style={styles.header}>
                    <button onClick={() => navigate("/messages")} style={styles.backBtn}>←</button>
                    <div style={styles.headerInfo}>
                        <h3 style={styles.headerText}>Support: {otherName || "Patient"}</h3>
                        <span style={styles.subText}>Logged in as Admin | Room ID: ...{syncRoomId?.slice(-8)}</span>
                    </div>
                </div>

                <div style={styles.messageList}>
                    {messages.map((item, index) => {
                        const isMe = String(item.senderId) === String(adminId);
                        return (
                            <div key={index} style={{
                                display: "flex",
                                width: "100%",
                                justifyContent: isMe ? "flex-end" : "flex-start"
                            }}>
                                <div style={{
                                    padding: "10px 14px",
                                    borderRadius: "18px",
                                    maxWidth: "75%",
                                    fontSize: "14px",
                                    marginBottom: "5px",
                                    backgroundColor: isMe ? "#007AFF" : "#E5E5EA",
                                    color: isMe ? "#FFF" : "#000",
                                }}>
                                    {item.text}
                                </div>
                            </div>
                        );
                    })}
                    <div ref={scrollRef} />
                </div>

                <form onSubmit={sendMessage} style={styles.inputContainer}>
                    <input
                        style={styles.input}
                        placeholder="Type a reply..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <button type="submit" style={styles.sendBtn}>Send</button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    pageWrapper: { height: "100vh", backgroundColor: "#f0f2f5", display: "flex", justifyContent: "center", alignItems: "center" },
    container: { width: "100%", maxWidth: "500px", height: "90vh", backgroundColor: "#FFF", borderRadius: "12px", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
    header: { padding: "15px", borderBottom: "1px solid #EEE", display: "flex", alignItems: "center", backgroundColor: "#fff" },
    backBtn: { background: "none", border: "none", fontSize: "20px", cursor: "pointer", marginRight: "15px" },
    headerInfo: { display: "flex", flexDirection: "column" },
    headerText: { margin: 0, fontSize: "16px", fontWeight: "bold" },
    subText: { fontSize: "11px", color: "#888" },
    messageList: { flex: 1, padding: "15px", overflowY: "auto", display: "flex", flexDirection: "column", backgroundColor: "#F9FAFB" },
    inputContainer: { padding: "15px", display: "flex", gap: "10px", borderTop: "1px solid #EEE", backgroundColor: "#fff" },
    input: { flex: 1, padding: "10px 15px", borderRadius: "20px", border: "1px solid #DDD", outline: "none" },
    sendBtn: { backgroundColor: "#007AFF", color: "#FFF", border: "none", padding: "0 20px", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }
};

export default Chat;