// import React, { useState } from "react";
// import {
//   FaSearch,
//   FaCheckCircle,
//   FaUserMd,
//   FaUser,
//   FaCalendarAlt,
//   FaClock,
//   FaExclamationTriangle,
//   FaIdCard,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaVenusMars,
//   FaMapMarkerAlt,
//   FaStethoscope,
//   FaCheck,
//   FaSpinner
// } from "react-icons/fa";
// import API_URL from "./config";

// const VerifyAppointment = () => {
//   const [appointmentId, setAppointmentId] = useState("");
//   const [appointmentData, setAppointmentData] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [notification, setNotification] = useState({ show: false, type: "", message: "" });
//   const [status, setStatus] = useState({
//     isExpired: false,
//     isCheckedIn: false
//   });

//   const showNotification = (type, message) => {
//     setNotification({ show: true, type, message });
//     setTimeout(() => setNotification({ show: false, type: "", message: "" }), 5000);
//   };

//   const verifyAppointment = async () => {
//     if (!appointmentId.trim()) {
//       showNotification("error", "Please enter an appointment ID");
//       return;
//     }

//     setIsLoading(true);
//     setAppointmentData(null);
//     setStatus({ isExpired: false, isCheckedIn: false });

//     try {
//       const response = await fetch(`${API_URL}/api/attendance/all`);
//       const data = await response.json();

//       if (!data.success) {
//         throw new Error("Failed to fetch appointments");
//       }

//       const matchedAppointment = data.appointments.find(
//         (item) => item._id === appointmentId.trim() ||
//           item.availabilityId === appointmentId.trim()
//       );

//       if (!matchedAppointment) {
//         showNotification("error", "Appointment not found");
//         return;
//       }

//       // Check if appointment is expired
//       const appointmentDateTime = new Date(
//         `${matchedAppointment.appointmentDate.split("T")[0]} ${matchedAppointment.slotTime}`
//       );
//       const today = new Date();
//       today.setHours(0, 0, 0, 0);

//       const isExpired = appointmentDateTime < today;

//       // Check if already checked in
//       const isCheckedIn = matchedAppointment.bookingStatus === "Checked" ||
//         matchedAppointment.checked === true;

//       setStatus({ isExpired, isCheckedIn });
//       setAppointmentData(matchedAppointment);

//       if (isExpired) {
//         showNotification("warning", "This appointment has expired");
//       } else if (isCheckedIn) {
//         showNotification("info", "This appointment has already been checked in");
//       } else {
//         showNotification("success", "Appointment verified successfully");
//       }

//     } catch (error) {
//       console.error("Verification error:", error);
//       showNotification("error", "Server error occurred");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleCheckIn = async () => {
//     if (!appointmentData) return;

//     if (status.isExpired) {
//       showNotification("error", "Cannot check in expired appointment");
//       return;
//     }

//     if (status.isCheckedIn) {
//       showNotification("warning", "Appointment already checked in");
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const response = await fetch(
//         `${API_URL}/api/attendance/check/${appointmentData._id}`,
//         { method: "PUT" }
//       );

//       const data = await response.json();

//       if (data.success) {
//         setStatus({ ...status, isCheckedIn: true });
//         showNotification("success", "Check-in successful!");
//       } else {
//         showNotification("error", "Check-in failed");
//       }
//     } catch (error) {
//       console.error("Check-in error:", error);
//       showNotification("error", "Error processing check-in");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleReset = () => {
//     setAppointmentId("");
//     setAppointmentData(null);
//     setStatus({ isExpired: false, isCheckedIn: false });
//     setNotification({ show: false, type: "", message: "" });
//   };

//   return (
//     <div className="verify-container">
//       <div className="verify-card">
//         {/* Header */}
//         <div className="card-header">
//           <h1>Verify Appointment</h1>
//           <p>Search and confirm patient appointments</p>
//         </div>

//         {/* Search Section */}
//         <div className="search-section">
//           <div className="search-input-wrapper">
//             <FaIdCard className="input-icon" />
//             <input
//               type="text"
//               value={appointmentId}
//               onChange={(e) => setAppointmentId(e.target.value)}
//               placeholder="Enter Appointment ID or Availability ID"
//               onKeyPress={(e) => e.key === "Enter" && verifyAppointment()}
//               disabled={isLoading}
//             />
//           </div>

//           <div className="search-actions">
//             <button
//               className="btn btn-primary"
//               onClick={verifyAppointment}
//               disabled={isLoading}
//             >
//               {isLoading ? <FaSpinner className="spin" /> : <FaSearch />}
//               {isLoading ? "Verifying..." : "Verify"}
//             </button>

//             {appointmentData && (
//               <button className="btn btn-secondary" onClick={handleReset}>
//                 Clear
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Notification */}
//         {notification.show && (
//           <div className={`notification notification-${notification.type}`}>
//             {notification.type === "success" && <FaCheckCircle />}
//             {notification.type === "error" && <FaExclamationTriangle />}
//             {notification.type === "warning" && <FaExclamationTriangle />}
//             {notification.type === "info" && <FaClock />}
//             <span>{notification.message}</span>
//           </div>
//         )}

//         {/* Appointment Details */}
//         {appointmentData && (
//           <div className="appointment-details">
//             {/* Status Banner */}
//             {(status.isExpired || status.isCheckedIn) && (
//               <div className={`status-banner ${status.isExpired ? "expired" : "checked"}`}>
//                 {status.isExpired ? (
//                   <>
//                     <FaClock />
//                     <strong>Expired Appointment</strong>
//                     <span>This appointment cannot be checked in</span>
//                   </>
//                 ) : (
//                   <>
//                     <FaCheckCircle />
//                     <strong>Already Checked In</strong>
//                     <span>Patient has already been attended</span>
//                   </>
//                 )}
//               </div>
//             )}

//             {/* Patient Info */}
//             <div className="info-section">
//               <div className="section-header">
//                 <FaUser />
//                 <h2>Patient Information</h2>
//               </div>

//               <div className="info-grid">
//                 {appointmentData.patientId?.profileImage && (
//                   <div className="avatar-section">
//                     <img
//                       src={`${API_URL}/${appointmentData.patientId.profileImage}`}
//                       alt="Patient"
//                       className="avatar"
//                     />
//                   </div>
//                 )}

//                 <div className="info-item">
//                   <FaUser className="info-icon" />
//                   <div>
//                     <label>Full Name</label>
//                     <p>{appointmentData.patientId?.fullName || "N/A"}</p>
//                   </div>
//                 </div>

//                 <div className="info-item">
//                   <FaEnvelope className="info-icon" />
//                   <div>
//                     <label>Email</label>
//                     <p>{appointmentData.patientId?.email || "N/A"}</p>
//                   </div>
//                 </div>

//                 <div className="info-item">
//                   <FaPhoneAlt className="info-icon" />
//                   <div>
//                     <label>Phone Number</label>
//                     <p>{appointmentData.patientId?.phone || "N/A"}</p>
//                   </div>
//                 </div>

//                 <div className="info-item">
//                   <FaVenusMars className="info-icon" />
//                   <div>
//                     <label>Gender</label>
//                     <p>{appointmentData.patientId?.gender || "N/A"}</p>
//                   </div>
//                 </div>

//                 <div className="info-item">
//                   <FaMapMarkerAlt className="info-icon" />
//                   <div>
//                     <label>Address</label>
//                     <p>{appointmentData.patientId?.address || "N/A"}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Doctor Info */}
//             <div className="info-section">
//               <div className="section-header">
//                 <FaUserMd />
//                 <h2>Doctor Information</h2>
//               </div>

//               <div className="info-grid">
//                 {appointmentData.doctorId?.profilePic && (
//                   <div className="avatar-section">
//                     <img
//                       src={`${API_URL}/${appointmentData.doctorId.profilePic}`}
//                       alt="Doctor"
//                       className="avatar"
//                     />
//                   </div>
//                 )}

//                 <div className="info-item">
//                   <FaUserMd className="info-icon" />
//                   <div>
//                     <label>Doctor Name</label>
//                     <p>{appointmentData.doctorId?.name || "N/A"}</p>
//                   </div>
//                 </div>

//                 <div className="info-item">
//                   <FaStethoscope className="info-icon" />
//                   <div>
//                     <label>Specialization</label>
//                     <p>{appointmentData.doctorId?.specialization || "N/A"}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Appointment Info */}
//             <div className="info-section">
//               <div className="section-header">
//                 <FaCalendarAlt />
//                 <h2>Appointment Details</h2>
//               </div>

//               <div className="info-grid">
//                 <div className="info-item">
//                   <FaCalendarAlt className="info-icon" />
//                   <div>
//                     <label>Date</label>
//                     <p>{new Date(appointmentData.appointmentDate).toLocaleDateString()}</p>
//                   </div>
//                 </div>

//                 <div className="info-item">
//                   <FaClock className="info-icon" />
//                   <div>
//                     <label>Time</label>
//                     <p>{appointmentData.slotTime}</p>
//                   </div>
//                 </div>

//                 <div className="info-item">
//                   <FaIdCard className="info-icon" />
//                   <div>
//                     <label>Appointment ID</label>
//                     <p>{appointmentData.availabilityId}</p>
//                   </div>
//                 </div>

//                 <div className="info-item">
//                   <FaCheckCircle className="info-icon" />
//                   <div>
//                     <label>Status</label>
//                     <p className={`status-badge ${appointmentData.bookingStatus?.toLowerCase()}`}>
//                       {appointmentData.bookingStatus || "Pending"}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Check-in Button */}
//             {!status.isExpired && !status.isCheckedIn && (
//               <button
//                 className="btn-checkin"
//                 onClick={handleCheckIn}
//                 disabled={isLoading}
//               >
//                 {isLoading ? <FaSpinner className="spin" /> : <FaCheck />}
//                 Confirm Check-in
//               </button>
//             )}
//           </div>
//         )}
//       </div>

//       <style jsx>{`
//         .verify-container {
//           min-height: 100vh;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           padding: 40px 20px;
//           font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//         }

//         .verify-card {
//           max-width: 900px;
//           margin: 0 auto;
//           background: white;
//           border-radius: 20px;
//           box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
//           overflow: hidden;
//         }

//         .card-header {
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           padding: 30px;
//           text-align: center;
//         }

//         .card-header h1 {
//           margin: 0 0 8px 0;
//           font-size: 28px;
//           font-weight: 600;
//         }

//         .card-header p {
//           margin: 0;
//           opacity: 0.9;
//           font-size: 14px;
//         }

//         .search-section {
//           padding: 30px;
//           background: #f8f9fa;
//           border-bottom: 1px solid #e9ecef;
//         }

//         .search-input-wrapper {
//           position: relative;
//           margin-bottom: 15px;
//         }

//         .input-icon {
//           position: absolute;
//           left: 15px;
//           top: 50%;
//           transform: translateY(-50%);
//           color: #adb5bd;
//           font-size: 16px;
//         }

//         .search-input-wrapper input {
//           width: 100%;
//           padding: 12px 15px 12px 45px;
//           border: 2px solid #dee2e6;
//           border-radius: 10px;
//           font-size: 14px;
//           transition: all 0.3s;
//         }

//         .search-input-wrapper input:focus {
//           outline: none;
//           border-color: #667eea;
//           box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
//         }

//         .search-actions {
//           display: flex;
//           gap: 10px;
//         }

//         .btn {
//           flex: 1;
//           padding: 12px 20px;
//           border: none;
//           border-radius: 10px;
//           font-size: 14px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//         }

//         .btn-primary {
//           background: #667eea;
//           color: white;
//         }

//         .btn-primary:hover:not(:disabled) {
//           background: #5a67d8;
//           transform: translateY(-1px);
//         }

//         .btn-secondary {
//           background: #6c757d;
//           color: white;
//         }

//         .btn-secondary:hover {
//           background: #5a6268;
//         }

//         .btn:disabled {
//           opacity: 0.6;
//           cursor: not-allowed;
//         }

//         .notification {
//           margin: 20px 30px;
//           padding: 15px 20px;
//           border-radius: 10px;
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           animation: slideDown 0.3s ease;
//         }

//         @keyframes slideDown {
//           from {
//             opacity: 0;
//             transform: translateY(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .notification-success {
//           background: #d4edda;
//           color: #155724;
//           border-left: 4px solid #28a745;
//         }

//         .notification-error {
//           background: #f8d7da;
//           color: #721c24;
//           border-left: 4px solid #dc3545;
//         }

//         .notification-warning {
//           background: #fff3cd;
//           color: #856404;
//           border-left: 4px solid #ffc107;
//         }

//         .notification-info {
//           background: #d1ecf1;
//           color: #0c5460;
//           border-left: 4px solid #17a2b8;
//         }

//         .appointment-details {
//           padding: 30px;
//         }

//         .status-banner {
//           padding: 15px 20px;
//           border-radius: 10px;
//           margin-bottom: 25px;
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           font-size: 14px;
//         }

//         .status-banner.expired {
//           background: #f8d7da;
//           color: #721c24;
//           border-left: 4px solid #dc3545;
//         }

//         .status-banner.checked {
//           background: #d4edda;
//           color: #155724;
//           border-left: 4px solid #28a745;
//         }

//         .info-section {
//           margin-bottom: 30px;
//           border: 1px solid #e9ecef;
//           border-radius: 12px;
//           overflow: hidden;
//         }

//         .section-header {
//           background: #f8f9fa;
//           padding: 15px 20px;
//           border-bottom: 1px solid #e9ecef;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//         }

//         .section-header h2 {
//           margin: 0;
//           font-size: 18px;
//           font-weight: 600;
//           color: #495057;
//         }

//         .section-header svg {
//           color: #667eea;
//           font-size: 18px;
//         }

//         .info-grid {
//           padding: 20px;
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//           gap: 20px;
//         }

//         .avatar-section {
//           grid-column: 1 / -1;
//           text-align: center;
//           padding-bottom: 10px;
//         }

//         .avatar {
//           width: 80px;
//           height: 80px;
//           border-radius: 50%;
//           object-fit: cover;
//           border: 3px solid #667eea;
//         }

//         .info-item {
//           display: flex;
//           align-items: flex-start;
//           gap: 12px;
//         }

//         .info-icon {
//           color: #667eea;
//           font-size: 16px;
//           margin-top: 2px;
//         }

//         .info-item label {
//           display: block;
//           font-size: 12px;
//           color: #6c757d;
//           margin-bottom: 4px;
//           text-transform: uppercase;
//           font-weight: 600;
//           letter-spacing: 0.5px;
//         }

//         .info-item p {
//           margin: 0;
//           font-size: 14px;
//           color: #212529;
//           font-weight: 500;
//         }

//         .status-badge {
//           display: inline-block;
//           padding: 4px 12px;
//           border-radius: 12px;
//           font-size: 12px;
//           font-weight: 600;
//         }

//         .status-badge.checked {
//           background: #d4edda;
//           color: #155724;
//         }

//         .status-badge.pending {
//           background: #fff3cd;
//           color: #856404;
//         }

//         .btn-checkin {
//           width: 100%;
//           padding: 14px;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           border: none;
//           border-radius: 10px;
//           font-size: 16px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//         }

//         .btn-checkin:hover:not(:disabled) {
//           transform: translateY(-2px);
//           box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
//         }

//         .btn-checkin:disabled {
//           opacity: 0.6;
//           cursor: not-allowed;
//         }

//         .spin {
//           animation: spin 1s linear infinite;
//         }

//         @keyframes spin {
//           from {
//             transform: rotate(0deg);
//           }
//           to {
//             transform: rotate(360deg);
//           }
//         }

//         @media (max-width: 768px) {
//           .verify-card {
//             border-radius: 12px;
//           }

//           .card-header {
//             padding: 20px;
//           }

//           .search-section,
//           .appointment-details {
//             padding: 20px;
//           }

//           .info-grid {
//             grid-template-columns: 1fr;
//             gap: 15px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default VerifyAppointment;



import React, { useState, useEffect } from "react";
import {
  FaSearch,
  FaCheckCircle,
  FaUserMd,
  FaUser,
  FaCalendarAlt,
  FaClock,
  FaExclamationTriangle,
  FaIdCard,
  FaPhoneAlt,
  FaEnvelope,
  FaVenusMars,
  FaMapMarkerAlt,
  FaStethoscope,
  FaCheck,
  FaSpinner,
  FaBan,
  FaHourglassHalf,
} from "react-icons/fa";
import API_URL from "./config";

// ✅ localStorage key for storing checked-in IDs (persists across reloads)
const CHECKED_IN_KEY = "checkedInAppointments";

const getCheckedInIds = () => {
  try {
    const data = localStorage.getItem(CHECKED_IN_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const addCheckedInId = (id) => {
  const ids = getCheckedInIds();
  if (!ids.includes(id)) {
    ids.push(id);
    localStorage.setItem(CHECKED_IN_KEY, JSON.stringify(ids));
  }
};

// ✅ Convert appointment date + slotTime into a real Date object
const getAppointmentDateTime = (appointment) => {
  if (!appointment) return null;
  try {
    const datePart = appointment.appointmentDate.split("T")[0];
    const timePart = appointment.slotTime || "23:59";
    const dt = new Date(`${datePart} ${timePart}`);
    if (isNaN(dt.getTime())) return null;
    return dt;
  } catch {
    return null;
  }
};

// ✅ Compute the time-status note (early / on-time / late)
const getTimeStatus = (appointment) => {
  const dt = getAppointmentDateTime(appointment);
  if (!dt) return null;

  const now = new Date();
  const diffMs = dt.getTime() - now.getTime(); // positive = future, negative = past
  const diffMin = Math.round(diffMs / 60000);
  const absMin = Math.abs(diffMin);
  const hours = Math.floor(absMin / 60);
  const minutes = absMin % 60;

  // Build human-readable duration
  const parts = [];
  if (hours > 0) parts.push(`${hours} hour${hours > 1 ? "s" : ""}`);
  if (minutes > 0) parts.push(`${minutes} minute${minutes > 1 ? "s" : ""}`);
  if (parts.length === 0) parts.push("less than a minute");
  const durationText = parts.join(" ");

  // ✅ Late: any time after the appointment time
  if (diffMin < 0) {
    return {
      type: "late",
      title: "Late — Appointment Not Valid",
      message: `The appointment was ${durationText} ago. Check-in is not allowed.`,
    };
  }

  // ✅ On time: within 15 minutes of the appointment
  if (diffMin <= 15) {
    return {
      type: "ontime",
      title: "On Time — Ready to Check In",
      message:
        diffMin === 0
          ? "The appointment time has arrived."
          : `Appointment starts in ${durationText}. Patient can check in now.`,
    };
  }

  // ✅ Early: more than 15 minutes before
  return {
    type: "early",
    title: "Early Arrival",
    message: `Patient arrived ${durationText} before the appointment. Please ask them to wait.`,
  };
};

const VerifyAppointment = () => {
  const [appointmentId, setAppointmentId] = useState("");
  const [appointmentData, setAppointmentData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, type: "", message: "" });
  const [status, setStatus] = useState({
    isExpired: false,
    isCheckedIn: false,
  });

  // ✅ Live clock — refreshes the time-status note every minute
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60000); // every 60s
    return () => clearInterval(id);
  }, []);

  const showNotification = (type, message) => {
    setNotification({ show: true, type, message });
    setTimeout(() => setNotification({ show: false, type: "", message: "" }), 5000);
  };

  // ================= HELPERS =================
  const isAppointmentPast = (appointment) => {
    const dt = getAppointmentDateTime(appointment);
    if (!dt) return false;
    return dt.getTime() < new Date().getTime();
  };

  const isAppointmentCheckedIn = (appointment) => {
    if (!appointment) return false;
    const checkedIds = getCheckedInIds();
    return (
      appointment.bookingStatus === "Checked" ||
      appointment.bookingStatus === "Checked-in" ||
      appointment.checked === true ||
      checkedIds.includes(appointment._id)
    );
  };

  // ================= VERIFY =================
  const verifyAppointment = async () => {
    if (!appointmentId.trim()) {
      showNotification("error", "Please enter an appointment ID");
      return;
    }

    setIsLoading(true);
    setAppointmentData(null);
    setStatus({ isExpired: false, isCheckedIn: false });

    try {
      const response = await fetch(`${API_URL}/api/attendance/all`);
      const data = await response.json();

      if (!data.success) throw new Error("Failed to fetch appointments");

      const matchedAppointment = data.appointments.find(
        (item) =>
          item._id === appointmentId.trim() ||
          item.availabilityId === appointmentId.trim()
      );

      if (!matchedAppointment) {
        showNotification("error", "Appointment not found");
        return;
      }

      const isExpired = isAppointmentPast(matchedAppointment);
      const isCheckedIn = isAppointmentCheckedIn(matchedAppointment);

      setStatus({ isExpired, isCheckedIn });
      setAppointmentData(matchedAppointment);

      if (isCheckedIn) {
        showNotification("warning", "Already Checked In — this appointment was already attended");
      } else if (isExpired) {
        showNotification("error", "Late — appointment is not valid anymore");
      } else {
        showNotification("success", "Appointment verified successfully");
      }
    } catch (error) {
      console.error("Verification error:", error);
      showNotification("error", `Server error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // ================= CHECK-IN (Frontend Only) =================
  const handleCheckIn = () => {
    if (!appointmentData) return;

    if (isAppointmentCheckedIn(appointmentData)) {
      setStatus((s) => ({ ...s, isCheckedIn: true }));
      showNotification("warning", "Already Checked In — this appointment was already attended");
      return;
    }

    if (isAppointmentPast(appointmentData)) {
      setStatus((s) => ({ ...s, isExpired: true }));
      showNotification("error", "Late — appointment is not valid anymore");
      return;
    }

    addCheckedInId(appointmentData._id);

    setStatus((s) => ({ ...s, isCheckedIn: true }));
    setAppointmentData({
      ...appointmentData,
      bookingStatus: "Checked",
      checked: true,
    });

    showNotification("success", "Check-in successful!");
  };

  const handleReset = () => {
    setAppointmentId("");
    setAppointmentData(null);
    setStatus({ isExpired: false, isCheckedIn: false });
    setNotification({ show: false, type: "", message: "" });
  };

  const canCheckIn = appointmentData && !status.isExpired && !status.isCheckedIn;

  // ✅ Live time-status (early / on-time / late)
  const timeStatus = appointmentData ? getTimeStatus(appointmentData) : null;

  return (
    <div className="verify-container">
      <div className="verify-card">
        <div className="card-header">
          <h1>Verify Appointment</h1>
          <p>Search and confirm patient appointments</p>
        </div>

        <div className="search-section">
          <div className="search-input-wrapper">
            <FaIdCard className="input-icon" />
            <input
              type="text"
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              placeholder="Enter Appointment ID or Availability ID"
              onKeyPress={(e) => e.key === "Enter" && verifyAppointment()}
              disabled={isLoading}
            />
          </div>

          <div className="search-actions">
            <button
              className="btn btn-primary"
              onClick={verifyAppointment}
              disabled={isLoading}
            >
              {isLoading ? <FaSpinner className="spin" /> : <FaSearch />}
              {isLoading ? "Verifying..." : "Verify"}
            </button>

            {appointmentData && (
              <button className="btn btn-secondary" onClick={handleReset}>
                Clear
              </button>
            )}
          </div>
        </div>

        {notification.show && (
          <div className={`notification notification-${notification.type}`}>
            {notification.type === "success" && <FaCheckCircle />}
            {notification.type === "error" && <FaExclamationTriangle />}
            {notification.type === "warning" && <FaExclamationTriangle />}
            {notification.type === "info" && <FaClock />}
            <span>{notification.message}</span>
          </div>
        )}

        {appointmentData && (
          <div className="appointment-details">
            {status.isCheckedIn && (
              <div className="status-banner checked">
                <FaCheckCircle />
                <div>
                  <strong>Already Checked In</strong>
                  <span>This patient has already been attended. No further check-in is needed.</span>
                </div>
              </div>
            )}

            {!status.isCheckedIn && status.isExpired && (
              <div className="status-banner expired">
                <FaBan />
                <div>
                  <strong>Late — Appointment Not Valid</strong>
                  <span>The appointment time has passed. Check-in is no longer allowed.</span>
                </div>
              </div>
            )}

            <div className="info-section">
              <div className="section-header">
                <FaUser />
                <h2>Patient Information</h2>
              </div>

              <div className="info-grid">
                {appointmentData.patientId?.profileImage && (
                  <div className="avatar-section">
                    <img
                      src={`${API_URL}/${appointmentData.patientId.profileImage}`}
                      alt="Patient"
                      className="avatar"
                    />
                  </div>
                )}

                <div className="info-item">
                  <FaUser className="info-icon" />
                  <div>
                    <label>Full Name</label>
                    <p>{appointmentData.patientId?.fullName || "N/A"}</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaEnvelope className="info-icon" />
                  <div>
                    <label>Email</label>
                    <p>{appointmentData.patientId?.email || "N/A"}</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaPhoneAlt className="info-icon" />
                  <div>
                    <label>Phone Number</label>
                    <p>{appointmentData.patientId?.phone || "N/A"}</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaVenusMars className="info-icon" />
                  <div>
                    <label>Gender</label>
                    <p>{appointmentData.patientId?.gender || "N/A"}</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaMapMarkerAlt className="info-icon" />
                  <div>
                    <label>Address</label>
                    <p>{appointmentData.patientId?.address || "N/A"}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="info-section">
              <div className="section-header">
                <FaUserMd />
                <h2>Doctor Information</h2>
              </div>

              <div className="info-grid">
                {appointmentData.doctorId?.profilePic && (
                  <div className="avatar-section">
                    <img
                      src={`${API_URL}/${appointmentData.doctorId.profilePic}`}
                      alt="Doctor"
                      className="avatar"
                    />
                  </div>
                )}

                <div className="info-item">
                  <FaUserMd className="info-icon" />
                  <div>
                    <label>Doctor Name</label>
                    <p>{appointmentData.doctorId?.name || "N/A"}</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaStethoscope className="info-icon" />
                  <div>
                    <label>Specialization</label>
                    <p>{appointmentData.doctorId?.specialization || "N/A"}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="info-section">
              <div className="section-header">
                <FaCalendarAlt />
                <h2>Appointment Details</h2>
              </div>

              <div className="info-grid">
                <div className="info-item">
                  <FaCalendarAlt className="info-icon" />
                  <div>
                    <label>Date</label>
                    <p>{new Date(appointmentData.appointmentDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaClock className="info-icon" />
                  <div>
                    <label>Time</label>
                    <p>{appointmentData.slotTime}</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaIdCard className="info-icon" />
                  <div>
                    <label>Appointment ID</label>
                    <p>{appointmentData.availabilityId}</p>
                  </div>
                </div>

                <div className="info-item">
                  <FaCheckCircle className="info-icon" />
                  <div>
                    <label>Status</label>
                    <p
                      className={`status-badge ${status.isCheckedIn
                        ? "checked"
                        : status.isExpired
                          ? "expired"
                          : (appointmentData.bookingStatus || "pending").toLowerCase()
                        }`}
                    >
                      {status.isCheckedIn
                        ? "Checked-in"
                        : status.isExpired
                          ? "Late"
                          : appointmentData.bookingStatus || "Pending"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ NEW: Live time-status note */}
            {timeStatus && !status.isCheckedIn && (
              <div className={`time-note time-${timeStatus.type}`}>
                <div className="time-note-icon">
                  {timeStatus.type === "early" && <FaHourglassHalf />}
                  {timeStatus.type === "ontime" && <FaCheckCircle />}
                  {timeStatus.type === "late" && <FaBan />}
                </div>
                <div className="time-note-text">
                  <strong>{timeStatus.title}</strong>
                  <span>{timeStatus.message}</span>
                </div>
              </div>
            )}

            {canCheckIn ? (
              <button
                className="btn-checkin"
                onClick={handleCheckIn}
                disabled={isLoading}
              >
                <FaCheck />
                Confirm Check-in
              </button>
            ) : (
              <button className="btn-checkin disabled-btn" disabled>
                <FaBan />
                {status.isCheckedIn
                  ? "Already Checked In"
                  : "Late — Not Valid"}
              </button>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .verify-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 40px 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        .verify-card {
          max-width: 900px;
          margin: 0 auto;
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          overflow: hidden;
        }
        .card-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px;
          text-align: center;
        }
        .card-header h1 { margin: 0 0 8px 0; font-size: 28px; font-weight: 600; }
        .card-header p { margin: 0; opacity: 0.9; font-size: 14px; }
        .search-section { padding: 30px; background: #f8f9fa; border-bottom: 1px solid #e9ecef; }
        .search-input-wrapper { position: relative; margin-bottom: 15px; }
        .input-icon { position: absolute; left: 15px; top: 50%; transform: translateY(-50%); color: #adb5bd; font-size: 16px; }
        .search-input-wrapper input {
          width: 100%; padding: 12px 15px 12px 45px; border: 2px solid #dee2e6;
          border-radius: 10px; font-size: 14px; transition: all 0.3s;
        }
        .search-input-wrapper input:focus {
          outline: none; border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        .search-actions { display: flex; gap: 10px; }
        .btn {
          flex: 1; padding: 12px 20px; border: none; border-radius: 10px;
          font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .btn-primary { background: #667eea; color: white; }
        .btn-primary:hover:not(:disabled) { background: #5a67d8; transform: translateY(-1px); }
        .btn-secondary { background: #6c757d; color: white; }
        .btn-secondary:hover { background: #5a6268; }
        .btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .notification {
          margin: 20px 30px; padding: 15px 20px; border-radius: 10px;
          display: flex; align-items: center; gap: 12px;
          animation: slideDown 0.3s ease; font-weight: 500; word-break: break-word;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .notification-success { background: #d4edda; color: #155724; border-left: 4px solid #28a745; }
        .notification-error { background: #f8d7da; color: #721c24; border-left: 4px solid #dc3545; }
        .notification-warning { background: #fff3cd; color: #856404; border-left: 4px solid #ffc107; }
        .notification-info { background: #d1ecf1; color: #0c5460; border-left: 4px solid #17a2b8; }
        .appointment-details { padding: 30px; }
        .status-banner {
          padding: 18px 22px; border-radius: 12px; margin-bottom: 25px;
          display: flex; align-items: center; gap: 14px; font-size: 14px;
        }
        .status-banner svg { font-size: 28px; flex-shrink: 0; }
        .status-banner div { display: flex; flex-direction: column; }
        .status-banner strong { font-size: 16px; margin-bottom: 3px; }
        .status-banner span { font-size: 13px; opacity: 0.9; }
        .status-banner.expired { background: #f8d7da; color: #721c24; border-left: 4px solid #dc3545; }
        .status-banner.checked { background: #d4edda; color: #155724; border-left: 4px solid #28a745; }
        .info-section { margin-bottom: 30px; border: 1px solid #e9ecef; border-radius: 12px; overflow: hidden; }
        .section-header {
          background: #f8f9fa; padding: 15px 20px; border-bottom: 1px solid #e9ecef;
          display: flex; align-items: center; gap: 10px;
        }
        .section-header h2 { margin: 0; font-size: 18px; font-weight: 600; color: #495057; }
        .section-header svg { color: #667eea; font-size: 18px; }
        .info-grid {
          padding: 20px; display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;
        }
        .avatar-section { grid-column: 1 / -1; text-align: center; padding-bottom: 10px; }
        .avatar { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid #667eea; }
        .info-item { display: flex; align-items: flex-start; gap: 12px; }
        .info-icon { color: #667eea; font-size: 16px; margin-top: 2px; }
        .info-item label {
          display: block; font-size: 12px; color: #6c757d; margin-bottom: 4px;
          text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px;
        }
        .info-item p { margin: 0; font-size: 14px; color: #212529; font-weight: 500; }
        .status-badge { display: inline-block; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; }
        .status-badge.checked, .status-badge.checked-in { background: #d4edda; color: #155724; }
        .status-badge.pending { background: #fff3cd; color: #856404; }
        .status-badge.expired { background: #f8d7da; color: #721c24; }

        /* ✅ NEW: Time-status note styles */
        .time-note {
          display: flex; align-items: center; gap: 14px;
          padding: 16px 20px; border-radius: 12px; margin-bottom: 20px;
          border-left: 4px solid;
        }
        .time-note-icon { font-size: 24px; flex-shrink: 0; }
        .time-note-text { display: flex; flex-direction: column; }
        .time-note-text strong { font-size: 15px; margin-bottom: 2px; }
        .time-note-text span { font-size: 13px; opacity: 0.9; }
        .time-early { background: #fff3cd; color: #856404; border-left-color: #ffc107; }
        .time-ontime { background: #d4edda; color: #155724; border-left-color: #28a745; }
        .time-late { background: #f8d7da; color: #721c24; border-left-color: #dc3545; }

        .btn-checkin {
          width: 100%; padding: 14px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white; border: none; border-radius: 10px;
          font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s;
          display: flex; align-items: center; justify-content: center; gap: 10px;
        }
        .btn-checkin:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4); }
        .btn-checkin:disabled, .btn-checkin.disabled-btn {
          opacity: 0.7; cursor: not-allowed; background: #adb5bd; box-shadow: none; transform: none;
        }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .verify-card { border-radius: 12px; }
          .card-header { padding: 20px; }
          .search-section, .appointment-details { padding: 20px; }
          .info-grid { grid-template-columns: 1fr; gap: 15px; }
        }
      `}</style>
    </div>
  );
};

export default VerifyAppointment;