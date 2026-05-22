import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API_URL from "./config";

function RemoveDoctor() {
    const { doctorId } = useParams(); // Matches the :doctorId parameter in App.js
    const navigate = useNavigate();

    // State for the ID (auto-filled if in URL, otherwise manual input)
    const [docIdInput, setDocIdInput] = useState(doctorId || "");
    const [loading, setLoading] = useState(false);

    const handleDeleteDoctor = async () => {
        if (!docIdInput) {
            alert("Please provide a Doctor ID to proceed.");
            return;
        }

        const confirmBox = window.confirm(`DANGER: Are you sure you want to remove Doctor ID: ${docIdInput}? This cannot be undone.`);
        if (!confirmBox) return;

        setLoading(true);

        try {
            // Using your specific API endpoint for doctors
            const response = await fetch(`${API_URL}/api/doctor/${docIdInput}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                }
            });

            if (response.ok) {
                alert("Doctor record successfully removed from the platform.");
                navigate("/overview");
            } else {
                const errorData = await response.json();
                alert(`Deletion failed: ${errorData.message || "Invalid ID or Server Error"}`);
            }
        } catch (err) {
            console.error("Connection Error:", err);
            alert("Could not connect to the server. Please verify the backend is running at 192.168.254.27:8000");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "linear-gradient(135deg, #e74c3c, #c0392b)", // Red theme for deletion
            padding: "20px",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
        }}>
            <div style={{
                background: "white",
                padding: "40px",
                borderRadius: "25px",
                boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
                width: "100%",
                maxWidth: "450px",
                textAlign: "center"
            }}>
                <div style={{ fontSize: "3rem", marginBottom: "10px" }}>🚫</div>
                <h2 style={{ color: "#c0392b", margin: "0 0 10px 0" }}>Remove Doctor</h2>
                <p style={{ color: "#666", lineHeight: "1.5" }}>
                    To deactivate and remove a medical professional, enter their unique <strong>Doctor ID</strong> below.
                </p>

                <input
                    type="text"
                    placeholder="Enter Doctor ID (e.g., 65a...)"
                    value={docIdInput}
                    onChange={(e) => setDocIdInput(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "15px",
                        margin: "25px 0",
                        borderRadius: "12px",
                        border: "2px solid #eee",
                        fontSize: "1rem",
                        outline: "none",
                        transition: "border-color 0.3s"
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#e74c3c"}
                    onBlur={(e) => e.target.style.borderColor = "#eee"}
                />

                <div style={{ display: "flex", gap: "15px" }}>
                    <button
                        onClick={() => navigate("/overview")}
                        style={{
                            flex: 1,
                            padding: "14px",
                            borderRadius: "12px",
                            border: "none",
                            background: "#ecf0f1",
                            color: "#7f8c8d",
                            fontWeight: "600",
                            cursor: "pointer",
                            transition: "background 0.3s"
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleDeleteDoctor}
                        disabled={loading}
                        style={{
                            flex: 1,
                            padding: "14px",
                            borderRadius: "12px",
                            border: "none",
                            background: "#e74c3c",
                            color: "white",
                            fontWeight: "600",
                            cursor: loading ? "not-allowed" : "pointer",
                            boxShadow: "0 4px 15px rgba(231, 76, 60, 0.3)"
                        }}
                    >
                        {loading ? "Removing..." : "Delete Doctor"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RemoveDoctor;