// import { useState } from "react";
// import API_URL from "./config";

// // Ensure this matches your route: router.post("/upload", upload.single('file'), uploadLabReport);
// const API_URLS = `${API_URL}/api/lab-reports/upload`;

// const defaultData = {
//     patientId: "",
//     patientName: "",
//     uploadedBy: "691111111111111111111111", // Keeping your admin ID
//     title: "",
//     description: "",
//     reportType: "blood",
// };

// const REPORT_TYPES = ["blood", "urine", "xray", "mri", "ct_scan", "ecg", "other"];

// export default function LabReportUpload() {
//     const [form, setForm] = useState(defaultData);
//     const [file, setFile] = useState(null); // To store the actual file object
//     const [preview, setPreview] = useState(""); // For local preview
//     const [status, setStatus] = useState("idle");
//     const [errorMsg, setErrorMsg] = useState("");

//     const handleChange = (e) => {
//         setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//     };

//     // Handle File Selection
//     const handleFileChange = (e) => {
//         const selectedFile = e.target.files[0];
//         if (selectedFile) {
//             setFile(selectedFile);
//             // Only create preview if it's an image
//             if (selectedFile.type.startsWith("image/")) {
//                 setPreview(URL.createObjectURL(selectedFile));
//             } else {
//                 setPreview(""); // Clear preview for PDFs/etc.
//             }
//         }
//     };

//     const handleSubmit = async () => {
//         if (!file) {
//             setErrorMsg("Please select a file to upload.");
//             setStatus("error");
//             return;
//         }

//         setStatus("loading");
//         setErrorMsg("");

//         try {
//             // Create FormData object
//             const formData = new FormData();
//             formData.append("patientId", form.patientId);
//             formData.append("uploadedBy", form.uploadedBy);
//             formData.append("title", form.title);
//             formData.append("description", form.description);
//             formData.append("reportType", form.reportType);

//             // The key "file" must match your backend: upload.single('file')
//             formData.append("file", file);

//             const res = await fetch(API_URLS, {
//                 method: "POST",
//                 // IMPORTANT: Do NOT set "Content-Type" header when sending FormData
//                 body: formData,
//             });

//             const data = await res.json();
//             if (!res.ok) throw new Error(data?.message || `Error ${res.status}`);

//             setStatus("success");
//             handleReset(); // Optional: reset after success
//         } catch (err) {
//             setErrorMsg(err.message || "Something went wrong.");
//             setStatus("error");
//         }
//     };

//     const handleReset = () => {
//         setForm(defaultData);
//         setFile(null);
//         setPreview("");
//         setStatus("idle");
//         setErrorMsg("");
//     };

//     return (
//         <div style={{ minHeight: "100vh", padding: "2rem", background: "#f3f4f6", fontFamily: "'Inter', sans-serif" }}>
//             <div style={{ maxWidth: "800px", margin: "0 auto" }}>
//                 <div style={{ textAlign: "center", marginBottom: "2rem" }}>
//                     <h1 style={{ fontSize: "2.2rem", fontWeight: 700, color: "#1e40af" }}>📄 Lab Report Upload</h1>
//                     <p style={{ color: "#4b5563" }}>Upload diagnostic files from your device.</p>
//                 </div>

//                 <div style={{ background: "#fff", borderRadius: "16px", padding: "2rem", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}>
//                     <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>

//                         <div>
//                             <label style={labelStyle}>Patient ID *</label>
//                             <input type="text" name="patientId" value={form.patientId} onChange={handleChange} placeholder="Patient ID" style={inputStyle} />
//                         </div>

//                         <div>
//                             <label style={labelStyle}>Report Type *</label>
//                             <select name="reportType" value={form.reportType} onChange={handleChange} style={inputStyle}>
//                                 {REPORT_TYPES.map((type) => (
//                                     <option key={type} value={type}>{type.toUpperCase()}</option>
//                                 ))}
//                             </select>
//                         </div>

//                         <div style={{ gridColumn: "span 2" }}>
//                             <label style={labelStyle}>Report Title *</label>
//                             <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="e.g., Blood Test June" style={inputStyle} />
//                         </div>

//                         <div style={{ gridColumn: "span 2" }}>
//                             <label style={labelStyle}>Description</label>
//                             <textarea name="description" value={form.description} onChange={handleChange} placeholder="Notes..." style={{ ...inputStyle, minHeight: "80px" }} />
//                         </div>

//                         {/* DEVICE FILE UPLOAD INPUT */}
//                         <div style={{ gridColumn: "span 2" }}>
//                             <label style={labelStyle}>Select Report File (PDF/Image) *</label>
//                             <div style={fileUploadBox}>
//                                 <input
//                                     type="file"
//                                     accept="image/*,application/pdf"
//                                     onChange={handleFileChange}
//                                     style={{ cursor: "pointer" }}
//                                 />
//                                 {file && <p style={{ marginTop: "10px", fontSize: "0.85rem", color: "#2563eb" }}>Selected: {file.name}</p>}
//                             </div>
//                         </div>

//                         {/* PREVIEW SECTION */}
//                         {preview && (
//                             <div style={{ gridColumn: "span 2", textAlign: "center" }}>
//                                 <img src={preview} alt="Preview" style={{ maxWidth: "200px", borderRadius: "8px", border: "1px solid #ddd" }} />
//                             </div>
//                         )}
//                     </div>

//                     <div style={{ marginTop: "2rem", display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
//                         <button onClick={handleReset} style={secondaryBtn}>Reset</button>
//                         <button onClick={handleSubmit} disabled={status === "loading"} style={primaryBtn}>
//                             {status === "loading" ? "Uploading..." : "Upload to Server"}
//                         </button>
//                     </div>

//                     {status === "success" && (
//                         <div style={successAlert}>Report uploaded and saved successfully! ✅</div>
//                     )}
//                     {status === "error" && (
//                         <div style={errorAlert}>{errorMsg} ❌</div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }

// // Styles
// const labelStyle = { fontWeight: 500, color: "#374151", marginBottom: "0.5rem", display: "block" };
// const inputStyle = { width: "100%", padding: "0.75rem", borderRadius: "10px", border: "1px solid #d1d5db", boxSizing: "border-box" };
// const fileUploadBox = { padding: "1.5rem", border: "2px dashed #d1d5db", borderRadius: "12px", background: "#f9fafb", textAlign: "center" };
// const primaryBtn = { padding: "0.75rem 1.5rem", borderRadius: "10px", background: "#2563eb", color: "#fff", border: "none", cursor: "pointer", fontWeight: 600 };
// const secondaryBtn = { padding: "0.75rem 1.5rem", borderRadius: "10px", background: "#f3f4f6", color: "#374151", border: "1px solid #d1d5db", cursor: "pointer" };
// const successAlert = { marginTop: "1.5rem", padding: "1rem", background: "#d1fae5", color: "#065f46", borderRadius: "8px", borderLeft: "4px solid #16a34a" };
// const errorAlert = { marginTop: "1.5rem", padding: "1rem", background: "#fee2e2", color: "#991b1b", borderRadius: "8px", borderLeft: "4px solid #dc2626" };


import { useState } from "react";
import API_URL from "./config";

const API_URLS = `${API_URL}/api/lab-reports/upload`;

const defaultData = {
    patientId: "",
    uploadedBy: "691111111111111111111111", // your admin ID
    title: "",
    description: "",
    reportType: "blood",
};

const REPORT_TYPES = [
    "blood",
    "urine",
    "xray",
    "mri",
    "ct_scan",
    "ecg",
    "other",
];

export default function LabReportUpload() {
    const [form, setForm] = useState(defaultData);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [status, setStatus] = useState("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        setFile(selectedFile);

        // preview only for images
        if (selectedFile.type.startsWith("image/")) {
            setPreview(URL.createObjectURL(selectedFile));
        } else {
            setPreview("");
        }
    };

    const handleSubmit = async () => {
        // validation
        if (!form.patientId.trim()) {
            setErrorMsg("Patient ID is required.");
            setStatus("error");
            return;
        }

        if (!form.title.trim()) {
            setErrorMsg("Report title is required.");
            setStatus("error");
            return;
        }

        if (!file) {
            setErrorMsg("Please select a report file.");
            setStatus("error");
            return;
        }

        setStatus("loading");
        setErrorMsg("");

        try {
            const formData = new FormData();
            formData.append("patientId", form.patientId);
            formData.append("uploadedBy", form.uploadedBy);
            formData.append("title", form.title);
            formData.append("description", form.description);
            formData.append("reportType", form.reportType);
            formData.append("file", file);

            const res = await fetch(API_URLS, {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data?.message || "Failed to upload report");
            }

            setStatus("success");
            setErrorMsg("");
            handleReset();
        } catch (error) {
            console.error("Upload Error:", error);
            setStatus("error");
            setErrorMsg(error.message || "Server error");
        }
    };

    const handleReset = () => {
        setForm(defaultData);
        setFile(null);
        setPreview("");
        setStatus("idle");
        setErrorMsg("");
    };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <h1 style={titleStyle}>📄 Upload Lab Report</h1>
                <p style={subTitleStyle}>
                    Upload patient diagnostic report securely
                </p>

                <div style={gridStyle}>
                    <div>
                        <label style={labelStyle}>Patient ID *</label>
                        <input
                            type="text"
                            name="patientId"
                            value={form.patientId}
                            onChange={handleChange}
                            placeholder="Enter patient MongoDB ID"
                            style={inputStyle}
                        />
                    </div>

                    <div>
                        <label style={labelStyle}>Report Type *</label>
                        <select
                            name="reportType"
                            value={form.reportType}
                            onChange={handleChange}
                            style={inputStyle}
                        >
                            {REPORT_TYPES.map((type) => (
                                <option key={type} value={type}>
                                    {type.toUpperCase()}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div style={{ gridColumn: "span 2" }}>
                        <label style={labelStyle}>Report Title *</label>
                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. Blood Test Report"
                            style={inputStyle}
                        />
                    </div>

                    <div style={{ gridColumn: "span 2" }}>
                        <label style={labelStyle}>Description</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Write notes..."
                            style={{ ...inputStyle, minHeight: "100px" }}
                        />
                    </div>

                    <div style={{ gridColumn: "span 2" }}>
                        <label style={labelStyle}>Upload File *</label>
                        <div style={fileUploadBox}>
                            <input
                                type="file"
                                accept=".pdf,image/*"
                                onChange={handleFileChange}
                            />
                            {file && (
                                <p style={fileTextStyle}>
                                    Selected: {file.name}
                                </p>
                            )}
                        </div>
                    </div>

                    {preview && (
                        <div style={{ gridColumn: "span 2", textAlign: "center" }}>
                            <img
                                src={preview}
                                alt="Preview"
                                style={previewImageStyle}
                            />
                        </div>
                    )}
                </div>

                <div style={buttonRowStyle}>
                    <button onClick={handleReset} style={secondaryBtn}>
                        Reset
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={status === "loading"}
                        style={primaryBtn}
                    >
                        {status === "loading"
                            ? "Uploading..."
                            : "Upload Report"}
                    </button>
                </div>

                {status === "success" && (
                    <div style={successAlert}>
                        ✅ Report uploaded successfully
                    </div>
                )}

                {status === "error" && (
                    <div style={errorAlert}>❌ {errorMsg}</div>
                )}
            </div>
        </div>
    );
}

/* ---------- Styles ---------- */

const containerStyle = {
    minHeight: "100vh",
    background: "#f3f4f6",
    padding: "2rem",
};

const cardStyle = {
    maxWidth: "800px",
    margin: "0 auto",
    background: "#fff",
    borderRadius: "16px",
    padding: "2rem",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
};

const titleStyle = {
    fontSize: "2rem",
    fontWeight: 700,
    color: "#1e40af",
    marginBottom: "0.5rem",
};

const subTitleStyle = {
    color: "#6b7280",
    marginBottom: "2rem",
};

const gridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1.5rem",
};

const labelStyle = {
    fontWeight: 600,
    marginBottom: "0.5rem",
    display: "block",
    color: "#374151",
};

const inputStyle = {
    width: "100%",
    padding: "0.8rem",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    outline: "none",
    boxSizing: "border-box",
};

const fileUploadBox = {
    padding: "1.5rem",
    border: "2px dashed #cbd5e1",
    borderRadius: "12px",
    background: "#f9fafb",
};

const fileTextStyle = {
    marginTop: "0.7rem",
    color: "#2563eb",
    fontSize: "0.9rem",
};

const previewImageStyle = {
    maxWidth: "220px",
    borderRadius: "10px",
    border: "1px solid #ddd",
};

const buttonRowStyle = {
    display: "flex",
    justifyContent: "flex-end",
    gap: "1rem",
    marginTop: "2rem",
};

const primaryBtn = {
    padding: "0.8rem 1.5rem",
    border: "none",
    borderRadius: "10px",
    background: "#2563eb",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
};

const secondaryBtn = {
    padding: "0.8rem 1.5rem",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    background: "#fff",
    cursor: "pointer",
};

const successAlert = {
    marginTop: "1.5rem",
    padding: "1rem",
    background: "#d1fae5",
    color: "#065f46",
    borderRadius: "8px",
};

const errorAlert = {
    marginTop: "1.5rem",
    padding: "1rem",
    background: "#fee2e2",
    color: "#991b1b",
    borderRadius: "8px",
};