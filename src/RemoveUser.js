import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API_URL from "./config";

function RemoveUser() {
    const { userId } = useParams(); // Gets ID from URL /remove-user/:userId
    const navigate = useNavigate();

    // If no ID in URL, we allow manual input
    const [idInput, setIdInput] = useState(userId || "");
    const [loading, setLoading] = useState(false);

    const deleteUser = async () => {
        if (!idInput) {
            alert("Please provide a User ID");
            return;
        }

        const confirmDelete = window.confirm(`Are you sure you want to delete user: ${idInput}?`);
        if (!confirmDelete) return;

        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/auth/delete/${idInput}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                }
            });

            if (response.ok) {
                alert("User deleted successfully!");
                navigate("/overview"); // Go back to admin panel
            } else {
                const error = await response.json();
                alert(`Error: ${error.message || "Could not delete user"}`);
            }
        } catch (err) {
            console.error("Delete Error:", err);
            alert("Network error. Check if backend is running at 192.168.254.27:8000");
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
            background: "linear-gradient(135deg, #f39c12, #e67e22)",
            padding: "20px",
            fontFamily: "sans-serif"
        }}>
            <div style={{
                background: "white",
                padding: "40px",
                borderRadius: "20px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                width: "100%",
                maxWidth: "400px",
                textAlign: "center"
            }}>
                <h2 style={{ color: "#e67e22" }}>Confirm Deletion</h2>
                <p style={{ color: "#666" }}>Enter the User ID to permanently remove the account from the system.</p>

                <input
                    type="text"
                    placeholder="Enter User ID"
                    value={idInput}
                    onChange={(e) => setIdInput(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "12px",
                        margin: "20px 0",
                        borderRadius: "8px",
                        border: "1px solid #ddd",
                        fontSize: "1rem"
                    }}
                />

                <div style={{ display: "flex", gap: "10px" }}>
                    <button
                        onClick={() => navigate("/overview")}
                        style={{
                            flex: 1,
                            padding: "12px",
                            borderRadius: "10px",
                            border: "none",
                            background: "#bdc3c7",
                            cursor: "pointer"
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={deleteUser}
                        disabled={loading}
                        style={{
                            flex: 1,
                            padding: "12px",
                            borderRadius: "10px",
                            border: "none",
                            background: "#e74c3c",
                            color: "white",
                            fontWeight: "bold",
                            cursor: loading ? "not-allowed" : "pointer"
                        }}
                    >
                        {loading ? "Deleting..." : "Delete User"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RemoveUser;