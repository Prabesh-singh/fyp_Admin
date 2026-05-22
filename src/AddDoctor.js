import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    FaUserMd, FaEnvelope, FaLock, FaStethoscope,
    FaPhone, FaImage, FaArrowLeft, FaExclamationTriangle, FaUpload
} from "react-icons/fa";
import API_URL from "./config";

// CHANGE THIS to your working backend IP from Postman
const API_BASE_URL = `${API_URL}`;

function AddDoctor() {
    const navigate = useNavigate();

    const [doctorData, setDoctorData] = useState({
        name: "",
        email: "",
        password: "",
        specialization: "",
        experienceYears: "",
        phone: "",
        profilePic: null
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ text: "", type: "" });
    const [previewImage, setPreviewImage] = useState("");
    const [verificationConfirmed, setVerificationConfirmed] = useState(false);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === "profilePic") {
            const file = files[0];
            if (file) {
                setDoctorData({ ...doctorData, profilePic: file });
                setPreviewImage(URL.createObjectURL(file));
            }
        } else {
            setDoctorData({ ...doctorData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!verificationConfirmed) {
            setMessage({ text: "Please confirm document verification", type: "error" });
            return;
        }

        setLoading(true);
        setMessage({ text: "", type: "" });

        // Build FormData exactly like Postman does
        const formData = new FormData();
        formData.append("name", doctorData.name);
        formData.append("email", doctorData.email);
        formData.append("password", doctorData.password);
        formData.append("specialization", doctorData.specialization);
        formData.append("experienceYears", doctorData.experienceYears);
        formData.append("phone", doctorData.phone);

        // IMPORTANT: Key must be 'image' to match your Postman/Backend
        if (doctorData.profilePic) {
            formData.append("image", doctorData.profilePic);
        }

        try {
            const res = await axios.post(
                `${API_BASE_URL}/api/doctor/register`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" }
                }
            );

            if (res.data) {
                setMessage({ text: "✅ Doctor added successfully!", type: "success" });
                setTimeout(() => navigate("/overview"), 2000);
            }
        } catch (err) {
            console.error("Upload Error:", err);
            setMessage({
                text: err.response?.data?.message || "❌ Failed to add doctor.",
                type: "error"
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={containerStyle}>
            <button onClick={() => navigate("/overview")} style={backButtonStyle}>
                <FaArrowLeft /> Back
            </button>

            <div style={cardStyle}>
                <div style={{ textAlign: "center", marginBottom: "20px" }}>
                    <div style={iconHeaderStyle}><FaUserMd /></div>
                    <h2 style={titleStyle}>Register Doctor</h2>
                </div>

                <div style={alertStyle}>
                    <FaExclamationTriangle />
                    <span style={{ marginLeft: "10px" }}>Verify Medical License before saving.</span>
                </div>

                {previewImage && (
                    <div style={{ textAlign: "center", marginBottom: "15px" }}>
                        <img src={previewImage} alt="Preview" style={previewImageStyle} />
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={gridStyle}>
                        <input type="text" name="name" placeholder="Full Name" onChange={handleChange} required style={inputStyle} />
                        <input type="email" name="email" placeholder="Email" onChange={handleChange} required style={inputStyle} />
                        <input type="password" name="password" placeholder="Password" onChange={handleChange} required style={inputStyle} />

                        <select name="specialization" onChange={handleChange} style={inputStyle}>
                            <option value="">Select Specialization</option>
                            <option value="Cardiology">General Physician</option>
                            <option value="Cardiology">Cardiology</option>
                            <option value="Neurology">Neurology</option>
                            <option value="Pediatrics">Pediatrics</option>
                            <option value="Orthopedic Surgeon">Orthopedic Surgeon</option>
                            <option value="Pediatrician">Pediatrician</option>
                            <option value="Gynecologist">Gynecologist</option>
                            <option value="Ophthalmologist">Ophthalmologist</option>
                            <option value="Psychiatrist">Psychiatrist</option>
                            <option value="Dermatologist">Dermatologist</option>
                            <option value="Oncologist">Oncologist</option>
                            <option value="Endocrinologist">Endocrinologist</option>
                            <option value="Other">Other</option>


                        </select>

                        <input type="number" name="experienceYears" placeholder="Exp Years" onChange={handleChange} style={inputStyle} />
                        <input type="text" name="phone" placeholder="Phone Number" onChange={handleChange} style={inputStyle} />
                    </div>

                    <div style={fileUploadWrapper}>
                        <FaUpload color="#667eea" />
                        <label style={{ cursor: "pointer", marginLeft: "10px" }}>
                            Choose Profile Photo
                            <input type="file" name="profilePic" accept="image/*" onChange={handleChange} style={{ display: "none" }} />
                        </label>
                    </div>

                    <div style={checkboxContainerStyle}>
                        <input type="checkbox" id="v" checked={verificationConfirmed} onChange={(e) => setVerificationConfirmed(e.target.checked)} />
                        <label htmlFor="v" style={{ marginLeft: "10px", fontSize: "0.85rem" }}>Confirm Verification</label>
                    </div>

                    {message.text && (
                        <div style={{ ...messageStyle, backgroundColor: message.type === "success" ? "#d4edda" : "#f8d7da" }}>
                            {message.text}
                        </div>
                    )}

                    <button type="submit" disabled={loading} style={submitButtonStyle}>
                        {loading ? "Registering..." : "Add Doctor"}
                    </button>
                </form>
            </div>
        </div>
    );
}

// --- MINIMAL STYLES ---
const containerStyle = { minHeight: "100vh", background: "#f0f2f5", padding: "40px" };
const cardStyle = { maxWidth: "600px", margin: "auto", background: "white", padding: "30px", borderRadius: "15px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" };
const iconHeaderStyle = { width: "60px", height: "60px", background: "#667eea", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", margin: "0 auto 10px", fontSize: "1.5rem" };
const titleStyle = { margin: 0, color: "#333" };
const alertStyle = { background: "#fff3cd", padding: "10px", borderRadius: "8px", marginBottom: "20px", display: "flex", alignItems: "center", fontSize: "0.9rem", color: "#856404" };
const gridStyle = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" };
const inputStyle = { padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "0.9rem" };
const fileUploadWrapper = { border: "2px dashed #667eea", padding: "15px", textAlign: "center", borderRadius: "10px", marginBottom: "15px", background: "#f8faff" };
const previewImageStyle = { width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover", border: "3px solid #667eea" };
const checkboxContainerStyle = { marginBottom: "20px", display: "flex", alignItems: "center" };
const submitButtonStyle = { width: "100%", padding: "12px", background: "#667eea", color: "white", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" };
const backButtonStyle = { border: "none", background: "none", cursor: "pointer", color: "#667eea", fontWeight: "bold", marginBottom: "10px" };
const messageStyle = { padding: "10px", borderRadius: "8px", marginBottom: "15px", textAlign: "center" };

export default AddDoctor;

