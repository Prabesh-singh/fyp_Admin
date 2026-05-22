// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Bar, Line, Doughnut } from "react-chartjs-2";
// import {
//     Chart as ChartJS,
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     LineElement,
//     PointElement,
//     ArcElement,
//     Title,
//     Tooltip,
//     Legend,
//     Filler
// } from "chart.js";
// import {
//     FaCalendarCheck,
//     FaStar,
//     FaUserMd,
//     FaChartLine,
//     FaArrowLeft,
//     FaMoneyBillWave,
//     FaClock,
//     FaCheckCircle,
//     FaExclamationTriangle,
//     FaDownload,
//     FaFilter,
//     FaEnvelope,
//     FaPhone,
//     FaMapMarkerAlt,
//     FaGraduationCap,
//     FaBriefcase,
//     FaUserFriends,
//     FaPercent,
//     FaTrophy,
//     FaChartBar,
//     FaHistory,
//     FaCreditCard,
//     FaWallet,
//     FaRegStar,
//     FaRegStarHalf,
//     FaQuoteLeft,
//     FaBan,
//     FaLock,
//     FaUnlockAlt
// } from "react-icons/fa";
// import { MdRateReview, MdPendingActions, MdDoneAll, MdCancel } from "react-icons/md";
// import API_URL from "./config";

// ChartJS.register(
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     LineElement,
//     PointElement,
//     ArcElement,
//     Title,
//     Tooltip,
//     Legend,
//     Filler
// );

// function DoctorAnalytics() {
//     const { doctorId } = useParams();
//     const navigate = useNavigate();

//     const [loading, setLoading] = useState(true);
//     const [doctorInfo, setDoctorInfo] = useState(null);
//     const [timeframe, setTimeframe] = useState("week");

//     // Core Metrics
//     const [appointmentsCount, setAppointmentsCount] = useState(0);
//     const [reviewsCount, setReviewsCount] = useState(0);
//     const [avgRating, setAvgRating] = useState(0);
//     const [ratingPercentage, setRatingPercentage] = useState(0);

//     // Advanced Metrics
//     const [completedAppointments, setCompletedAppointments] = useState(0);
//     const [pendingAppointments, setPendingAppointments] = useState(0);
//     const [cancelledAppointments, setCancelledAppointments] = useState(0);
//     const [confirmedAppointments, setConfirmedAppointments] = useState(0);

//     // Revenue Metrics
//     const [totalRevenue, setTotalRevenue] = useState(0);
//     const [pendingRevenue, setPendingRevenue] = useState(0);
//     const [completedRevenue, setCompletedRevenue] = useState(0);
//     const [avgRevenuePerAppointment, setAvgRevenuePerAppointment] = useState(0);
//     const [revenueByStatus, setRevenueByStatus] = useState({
//         completed: 0,
//         pending: 0,
//         confirmed: 0
//     });

//     // Patient Metrics
//     const [patientRetentionRate, setPatientRetentionRate] = useState(0);
//     const [uniquePatients, setUniquePatients] = useState(0);

//     // Graph Data
//     const [appointmentsGraph, setAppointmentsGraph] = useState([]);
//     const [ratingsGraph, setRatingsGraph] = useState([]);
//     const [revenueGraph, setRevenueGraph] = useState([]);
//     const [patientGrowthGraph, setPatientGrowthGraph] = useState([]);
//     const [appointmentStatusGraph, setAppointmentStatusGraph] = useState([]);

//     // AI Insights
//     const [performanceScore, setPerformanceScore] = useState(0);
//     const [insights, setInsights] = useState([]);
//     const [advice, setAdvice] = useState("");
//     const [adviceColor, setAdviceColor] = useState("#f7fafc");
//     const [recentReviews, setRecentReviews] = useState([]);

//     // All appointments data
//     const [allAppointments, setAllAppointments] = useState([]);
//     const [blockReason, setBlockReason] = useState("");
//     const [blockLoading, setBlockLoading] = useState(false);
//     const [showBlockModal, setShowBlockModal] = useState(false);

//     useEffect(() => {
//         if (!doctorId) return;
//         fetchAnalytics();
//         fetchDoctorInfo();
//     }, [doctorId, timeframe]);

//     const fetchDoctorInfo = async () => {
//         try {
//             const res = await fetch(`${API_URL}/api/doctor/${doctorId}`);
//             const data = await res.json();
//             setDoctorInfo(data);
//         } catch (err) {
//             console.error("Error fetching doctor info:", err);
//         }
//     };

//     const handleBlockToggle = async () => {
//         if (!doctorId) return;

//         // Only validate block reason when blocking (not when unblocking)
//         if (!doctorInfo?.attendanceBlocked && !blockReason.trim()) {
//             alert("Please enter a reason for blocking this doctor");
//             return;
//         }

//         setBlockLoading(true);

//         try {
//             const newStatus = !doctorInfo?.attendanceBlocked;

//             const res = await fetch(
//                 `${API_URL}/api/doctor/block/${doctorId}`,
//                 {
//                     method: "PUT",
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                         attendanceBlocked: newStatus,
//                         attendanceBlockReason: newStatus ? blockReason : "", // Clear reason when unblocking
//                     }),
//                 }
//             );

//             const data = await res.json();

//             if (data.success) {
//                 setDoctorInfo((prev) => ({
//                     ...prev,
//                     attendanceBlocked: newStatus,
//                     attendanceBlockReason: newStatus ? blockReason : "",
//                 }));

//                 setBlockReason("");
//                 alert(newStatus ? "Doctor has been blocked successfully" : "Doctor has been unblocked successfully");
//                 setShowBlockModal(false);
//             } else {
//                 alert(data.message || "Failed to update doctor status");
//             }
//         } catch (err) {
//             console.log(err);
//             alert("Server error occurred. Please try again.");
//         } finally {
//             setBlockLoading(false);
//         }
//     };

//     const calculateRevenueMetrics = (appointments) => {
//         let total = 0;
//         let pending = 0;
//         let completed = 0;
//         let confirmed = 0;

//         appointments.forEach(appointment => {
//             const amount = appointment.payment?.amount || 0;
//             const paymentStatus = appointment.payment?.status?.toLowerCase() || 'pending';
//             const appointmentStatus = appointment.status?.toLowerCase() || '';

//             total += amount;

//             if (paymentStatus === 'completed') {
//                 completed += amount;
//             } else if (paymentStatus === 'pending') {
//                 pending += amount;
//             }

//             if (appointmentStatus === 'confirmed') {
//                 confirmed += amount;
//             }
//         });

//         return {
//             total,
//             pending,
//             completed,
//             confirmed,
//             avgPerAppointment: appointments.length > 0 ? total / appointments.length : 0
//         };
//     };

//     const processTimeframeData = (appointments, timeframeType) => {
//         const today = new Date();
//         let dates = [];
//         let labels = [];

//         if (timeframeType === "week") {
//             dates = [...Array(7)].map((_, i) => {
//                 const d = new Date(today);
//                 d.setDate(today.getDate() - i);
//                 return d.toISOString().split("T")[0];
//             }).reverse();

//             const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
//             const todayIndex = today.getDay();
//             labels = [...Array(7)].map((_, i) => daysOfWeek[(todayIndex - 6 + i + 7) % 7]);
//         } else if (timeframeType === "month") {
//             dates = [...Array(30)].map((_, i) => {
//                 const d = new Date(today);
//                 d.setDate(today.getDate() - i);
//                 return d.toISOString().split("T")[0];
//             }).reverse();
//             labels = dates.map(date => {
//                 const d = new Date(date);
//                 return `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })}`;
//             });
//         } else {
//             dates = [...Array(12)].map((_, i) => {
//                 const d = new Date(today);
//                 d.setMonth(today.getMonth() - i);
//                 return d.toISOString().split("T")[0].substring(0, 7);
//             }).reverse();
//             labels = dates.map(date => {
//                 const [year, month] = date.split('-');
//                 return `${month}/${year.slice(2)}`;
//             });
//         }

//         const revenueByPeriod = dates.map(period => {
//             return appointments
//                 .filter(a => {
//                     const appointmentDate = new Date(a.scheduledAt).toISOString().split("T")[0];
//                     if (timeframeType === "year") {
//                         return appointmentDate.substring(0, 7) === period;
//                     }
//                     return appointmentDate === period;
//                 })
//                 .reduce((sum, a) => sum + (a.payment?.amount || 0), 0);
//         });

//         const appointmentsByPeriod = dates.map(period => {
//             return appointments.filter(a => {
//                 const appointmentDate = new Date(a.scheduledAt).toISOString().split("T")[0];
//                 if (timeframeType === "year") {
//                     return appointmentDate.substring(0, 7) === period;
//                 }
//                 return appointmentDate === period;
//             }).length;
//         });

//         return {
//             labels,
//             revenue: revenueByPeriod,
//             appointments: appointmentsByPeriod,
//             dates
//         };
//     };

//     const fetchAnalytics = async () => {
//         setLoading(true);
//         try {
//             const apptRes = await fetch(`${API_URL}/api/appointments/doctor/${doctorId}`);
//             const apptData = await apptRes.json();
//             const appointments = apptData.appointments || [];

//             setAllAppointments(appointments);
//             setAppointmentsCount(appointments.length);

//             const revenueMetrics = calculateRevenueMetrics(appointments);
//             setTotalRevenue(revenueMetrics.total);
//             setPendingRevenue(revenueMetrics.pending);
//             setCompletedRevenue(revenueMetrics.completed);
//             setAvgRevenuePerAppointment(revenueMetrics.avgPerAppointment);

//             setRevenueByStatus({
//                 completed: revenueMetrics.completed,
//                 pending: revenueMetrics.pending,
//                 confirmed: revenueMetrics.confirmed
//             });

//             const completed = appointments.filter(a => a.status?.toLowerCase() === "completed").length;
//             const pending = appointments.filter(a => a.status?.toLowerCase() === "pending").length;
//             const cancelled = appointments.filter(a => a.status?.toLowerCase() === "cancelled").length;
//             const confirmed = appointments.filter(a => a.status?.toLowerCase() === "confirmed").length;

//             setCompletedAppointments(completed);
//             setPendingAppointments(pending);
//             setCancelledAppointments(cancelled);
//             setConfirmedAppointments(confirmed);

//             const timeframeData = processTimeframeData(appointments, timeframe);
//             setRevenueGraph(timeframeData.revenue);
//             setAppointmentsGraph(timeframeData.appointments);
//             setAppointmentStatusGraph([completed, confirmed, pending, cancelled]);

//             const uniquePatientIds = new Set(appointments.map(a => a.userId?._id).filter(id => id));
//             setUniquePatients(uniquePatientIds.size);

//             const patientCounts = appointments.reduce((acc, a) => {
//                 const patientId = a.userId?._id;
//                 if (patientId) {
//                     acc[patientId] = (acc[patientId] || 0) + 1;
//                 }
//                 return acc;
//             }, {});
//             const returningPatients = Object.values(patientCounts).filter(c => c > 1).length;
//             const retentionRate = uniquePatientIds.size > 0
//                 ? (returningPatients / uniquePatientIds.size) * 100
//                 : 0;
//             setPatientRetentionRate(Math.round(retentionRate));

//             const sortedAppointments = [...appointments].sort((a, b) =>
//                 new Date(a.scheduledAt) - new Date(b.scheduledAt)
//             );

//             const growthData = timeframeData.dates.map(date => {
//                 const cutoffDate = new Date(date);
//                 if (timeframe === "year") {
//                     const [year, month] = date.split('-');
//                     cutoffDate.setFullYear(parseInt(year), parseInt(month) - 1, 1);
//                 }
//                 return sortedAppointments.filter(a => new Date(a.scheduledAt) <= cutoffDate).length;
//             });
//             setPatientGrowthGraph(growthData);

//             // Fetch doctor ratings - PRIMARY METRIC
//             const reviewRes = await fetch(`${API_URL}/api/rating/doctor/${doctorId}`);
//             const reviewData = await reviewRes.json();
//             const reviews = reviewData.reviews || [];

//             setReviewsCount(reviews.length);
//             setRecentReviews(reviews.slice(0, 3));

//             const ratings = reviews.map(r => Number(r.rating));
//             const totalRating = ratings.reduce((sum, r) => sum + r, 0);
//             const average = ratings.length > 0 ? totalRating / ratings.length : 0;
//             setAvgRating(parseFloat(average.toFixed(1)));

//             // Calculate rating percentage (out of 100)
//             const ratingPercent = (average / 5) * 100;
//             setRatingPercentage(Math.round(ratingPercent));

//             const ratingCounts = [1, 2, 3, 4, 5].map(n => ratings.filter(r => r === n).length);
//             setRatingsGraph(ratingCounts);

//             const positiveReviews = ratings.filter(r => r >= 4).length;
//             const satisfactionRate = reviews.length > 0 ? (positiveReviews / reviews.length) * 100 : 0;
//             const completionRate = appointments.length > 0 ?
//                 (completed + confirmed) / appointments.length : 0;

//             // Performance score heavily weighted by rating (60% rating, 20% completion, 20% satisfaction)
//             const score = calculatePerformanceScore(average, completionRate, satisfactionRate / 100, revenueMetrics.total);
//             setPerformanceScore(score);

//             generateInsights({
//                 appointments,
//                 revenueMetrics,
//                 avgRating: average,
//                 satisfactionRate,
//                 completionRate,
//                 timeframeData,
//                 ratingPercent
//             });

//             if (ratingPercent >= 90) {
//                 setAdvice("Outstanding Rating! Exceptional patient satisfaction. Patients highly recommend you.");
//                 setAdviceColor("#059669");
//             } else if (ratingPercent >= 80) {
//                 setAdvice("Excellent Rating! Great patient feedback. Keep delivering quality care.");
//                 setAdviceColor("#3b82f6");
//             } else if (ratingPercent >= 70) {
//                 setAdvice("Good Rating. Solid patient satisfaction. Focus on addressing feedback to improve.");
//                 setAdviceColor("#f59e0b");
//             } else if (ratingPercent >= 60) {
//                 setAdvice("Average Rating. Room for improvement. Review patient complaints and enhance care quality.");
//                 setAdviceColor("#f97316");
//             } else {
//                 setAdvice("Poor Rating! Immediate action needed. Patient satisfaction is critically low.");
//                 setAdviceColor("#ef4444");
//             }

//         } catch (err) {
//             console.error("Error fetching analytics:", err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const calculatePerformanceScore = (avgRating, completionRate, satisfactionRate, totalRevenue) => {
//         // Rating is now 60% of total score (primary metric)
//         const ratingScore = (avgRating / 5) * 60;
//         const completionScore = completionRate * 20;
//         const satisfactionScore = satisfactionRate * 15;
//         const revenueScore = Math.min(totalRevenue / 10000, 1) * 5;
//         return Math.round(ratingScore + completionScore + satisfactionScore + revenueScore);
//     };

//     const generateInsights = (data) => {
//         const insights = [];
//         const { appointments, revenueMetrics, avgRating, satisfactionRate, completionRate, timeframeData, ratingPercent } = data;

//         // Primary rating insight
//         if (avgRating >= 4.5) {
//             insights.push({
//                 type: "success",
//                 icon: "🏆",
//                 text: `Excellent ${avgRating}/5 star rating! You're in the top ${Math.round(ratingPercent)}% of doctors.`
//             });
//         } else if (avgRating >= 4.0) {
//             insights.push({
//                 type: "success",
//                 icon: "⭐",
//                 text: `Great rating of ${avgRating}/5 stars. Keep up the quality care!`
//             });
//         } else if (avgRating >= 3.0) {
//             insights.push({
//                 type: "warning",
//                 icon: "📝",
//                 text: `Rating of ${avgRating}/5 stars. Review feedback to identify improvement areas.`
//             });
//         } else {
//             insights.push({
//                 type: "danger",
//                 icon: "⚠️",
//                 text: `Low rating of ${avgRating}/5 stars. Urgent attention needed for patient satisfaction.`
//             });
//         }

//         // Rating distribution insight
//         const ratingDistribution = [1, 2, 3, 4, 5].map(n =>
//             data.ratingsGraph ? data.ratingsGraph[n - 1] : 0
//         );
//         const poorRatings = ratingDistribution[0] + ratingDistribution[1];
//         if (poorRatings > 0) {
//             insights.push({
//                 type: "info",
//                 icon: "📊",
//                 text: `${poorRatings} patients gave low ratings (1-2 stars). Consider following up with them.`
//             });
//         }

//         const appointmentsByHour = appointments.reduce((acc, a) => {
//             const hour = new Date(a.scheduledAt).getHours();
//             acc[hour] = (acc[hour] || 0) + 1;
//             return acc;
//         }, {});

//         const peakHour = Object.entries(appointmentsByHour).sort((a, b) => b[1] - a[1])[0];
//         if (peakHour) {
//             const hourNum = parseInt(peakHour[0]);
//             const timeStr = hourNum < 12 ? `${hourNum} AM` : hourNum === 12 ? '12 PM' : `${hourNum - 12} PM`;
//             insights.push({
//                 type: "info",
//                 icon: "⏰",
//                 text: `Peak booking time: ${timeStr} (${peakHour[1]} appointments)`
//             });
//         }

//         const totalRevenue = revenueMetrics.total;
//         const pendingRevenue = revenueMetrics.pending;
//         const pendingPercentage = totalRevenue > 0 ? (pendingRevenue / totalRevenue) * 100 : 0;

//         if (pendingPercentage > 30) {
//             insights.push({
//                 type: "warning",
//                 icon: "⚠️",
//                 text: `${pendingPercentage.toFixed(1)}% of revenue ($${pendingRevenue.toFixed(2)}) is pending collection`
//             });
//         }

//         const recentRevenue = timeframeData.revenue.slice(-3);
//         const revenueTrend = recentRevenue[2] > recentRevenue[1] ? "increasing" :
//             recentRevenue[2] < recentRevenue[1] ? "decreasing" : "stable";

//         insights.push({
//             type: revenueTrend === "increasing" ? "success" : revenueTrend === "decreasing" ? "warning" : "info",
//             icon: revenueTrend === "increasing" ? "📈" : revenueTrend === "decreasing" ? "📉" : "📊",
//             text: `Revenue is ${revenueTrend} (Avg: $${(revenueMetrics.total / appointments.length).toFixed(2)}/appointment)`
//         });

//         if (completionRate < 0.7) {
//             insights.push({
//                 type: "warning",
//                 icon: "📅",
//                 text: `Low appointment completion rate (${Math.round(completionRate * 100)}%) - review no-show patterns`
//             });
//         }

//         const uniquePatients = new Set(appointments.map(a => a.userId?._id)).size;
//         const returningRate = appointments.length > uniquePatients ?
//             ((appointments.length - uniquePatients) / appointments.length * 100) : 0;

//         if (returningRate > 50) {
//             insights.push({
//                 type: "success",
//                 icon: "🔄",
//                 text: `Strong patient loyalty: ${Math.round(returningRate)}% returning patients`
//             });
//         }

//         setInsights(insights);
//     };

//     // Helper function to render star rating
//     const renderStars = (rating) => {
//         const fullStars = Math.floor(rating);
//         const hasHalfStar = rating % 1 >= 0.5;
//         const stars = [];
//         for (let i = 0; i < fullStars; i++) {
//             stars.push(<FaStar key={`full-${i}`} style={{ color: "#f59e0b", fontSize: "14px" }} />);
//         }
//         if (hasHalfStar) {
//             stars.push(<FaRegStarHalf key="half" style={{ color: "#f59e0b", fontSize: "14px" }} />);
//         }
//         const remaining = 5 - stars.length;
//         for (let i = 0; i < remaining; i++) {
//             stars.push(<FaRegStar key={`empty-${i}`} style={{ color: "#f59e0b", fontSize: "14px" }} />);
//         }
//         return stars;
//     };

//     if (loading) {
//         return (
//             <div style={styles.loadingContainer}>
//                 <div style={styles.loadingCard}>
//                     <div style={styles.spinner} />
//                     <h3 style={styles.loadingTitle}>Loading Analytics Dashboard</h3>
//                     <p style={styles.loadingSubtitle}>Fetching doctor performance and rating data...</p>
//                 </div>
//             </div>
//         );
//     }

//     const getChartLabels = () => {
//         if (timeframe === "week") {
//             const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
//             const today = new Date();
//             const todayIndex = today.getDay();
//             return [...Array(7)].map((_, i) => daysOfWeek[(todayIndex - 6 + i + 7) % 7]);
//         } else if (timeframe === "month") {
//             return revenueGraph.map((_, i) => `Day ${i + 1}`);
//         } else {
//             const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
//             const today = new Date();
//             return [...Array(12)].map((_, i) => {
//                 const monthIndex = (today.getMonth() - 11 + i + 12) % 12;
//                 return months[monthIndex];
//             });
//         }
//     };

//     const appointmentsChartData = {
//         labels: getChartLabels(),
//         datasets: [{
//             label: "Appointments",
//             data: appointmentsGraph,
//             backgroundColor: "rgba(59, 130, 246, 0.7)",
//             borderColor: "#3b82f6",
//             borderWidth: 1,
//             borderRadius: 6,
//             barPercentage: 0.7,
//         }]
//     };

//     const revenueChartData = {
//         labels: getChartLabels(),
//         datasets: [{
//             label: "Revenue ($)",
//             data: revenueGraph,
//             backgroundColor: "rgba(16, 185, 129, 0.7)",
//             borderColor: "#10b981",
//             borderWidth: 1,
//             borderRadius: 6,
//             barPercentage: 0.7,
//         }]
//     };

//     const ratingsChartData = {
//         labels: ["1 Star", "2 Stars", "3 Stars", "4 Stars", "5 Stars"],
//         datasets: [{
//             label: "Number of Reviews",
//             data: ratingsGraph,
//             backgroundColor: [
//                 "rgba(239, 68, 68, 0.7)",
//                 "rgba(249, 115, 22, 0.7)",
//                 "rgba(245, 158, 11, 0.7)",
//                 "rgba(59, 130, 246, 0.7)",
//                 "rgba(16, 185, 129, 0.7)"
//             ],
//             borderWidth: 0,
//             borderRadius: 6,
//         }]
//     };

//     const statusChartData = {
//         labels: ["Completed", "Confirmed", "Pending", "Cancelled"],
//         datasets: [{
//             data: appointmentStatusGraph,
//             backgroundColor: [
//                 "rgba(16, 185, 129, 0.7)",
//                 "rgba(59, 130, 246, 0.7)",
//                 "rgba(245, 158, 11, 0.7)",
//                 "rgba(239, 68, 68, 0.7)"
//             ],
//             borderWidth: 0,
//         }]
//     };

//     const revenueStatusData = {
//         labels: ["Completed", "Pending", "Confirmed"],
//         datasets: [{
//             data: [revenueByStatus.completed, revenueByStatus.pending, revenueByStatus.confirmed],
//             backgroundColor: [
//                 "rgba(16, 185, 129, 0.7)",
//                 "rgba(245, 158, 11, 0.7)",
//                 "rgba(59, 130, 246, 0.7)"
//             ],
//             borderWidth: 0,
//         }]
//     };

//     const patientGrowthData = {
//         labels: getChartLabels(),
//         datasets: [{
//             label: "Total Patients",
//             data: patientGrowthGraph,
//             borderColor: "#8b5cf6",
//             backgroundColor: "rgba(139, 92, 246, 0.05)",
//             fill: true,
//             tension: 0.4,
//             pointRadius: 2,
//             pointBackgroundColor: "#8b5cf6",
//         }]
//     };

//     const chartOptions = {
//         responsive: true,
//         maintainAspectRatio: false,
//         plugins: {
//             legend: { display: false },
//             tooltip: {
//                 backgroundColor: "#1e293b",
//                 titleFont: { size: 12, weight: '500' },
//                 bodyFont: { size: 11 },
//                 padding: 8,
//                 cornerRadius: 6,
//                 callbacks: {
//                     label: (context) => {
//                         let label = context.dataset.label || '';
//                         if (label) label += ': ';
//                         if (context.parsed.y !== null) {
//                             if (context.dataset.label?.includes('Revenue')) {
//                                 label += '$' + context.parsed.y.toFixed(2);
//                             } else {
//                                 label += context.parsed.y;
//                             }
//                         }
//                         return label;
//                     }
//                 }
//             }
//         },
//         scales: {
//             y: {
//                 beginAtZero: true,
//                 grid: { color: "rgba(0,0,0,0.04)", drawBorder: false },
//                 ticks: { color: "#64748b", font: { size: 11 } }
//             },
//             x: {
//                 grid: { display: false },
//                 ticks: { color: "#64748b", font: { size: 11 } }
//             }
//         }
//     };

//     const doughnutOptions = {
//         responsive: true,
//         maintainAspectRatio: false,
//         plugins: {
//             legend: {
//                 position: 'bottom',
//                 labels: { color: "#475569", font: { size: 11, weight: '500' }, boxWidth: 10, padding: 12 }
//             },
//             tooltip: {
//                 backgroundColor: "#1e293b",
//                 bodyFont: { size: 11 },
//                 callbacks: {
//                     label: (context) => {
//                         const total = context.dataset.data.reduce((a, b) => a + b, 0);
//                         const percentage = total > 0 ? ((context.raw / total) * 100).toFixed(1) : 0;
//                         let value = context.raw;
//                         if (context.dataset.label?.includes('Revenue')) {
//                             value = '$' + value.toFixed(2);
//                         }
//                         return `${context.label}: ${value} (${percentage}%)`;
//                     }
//                 }
//             }
//         },
//         cutout: "65%",
//     };

//     return (
//         <div style={styles.container}>
//             <style>{`
//                 @keyframes spin {
//                     0% { transform: rotate(0deg); }
//                     100% { transform: rotate(360deg); }
//                 }
//                 @keyframes glow {
//                     0% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.4); }
//                     70% { box-shadow: 0 0 0 20px rgba(245, 158, 11, 0); }
//                     100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0); }
//                 }
//                 @keyframes modalFade {
//                     from { opacity: 0; transform: scale(0.95); }
//                     to { opacity: 1; transform: scale(1); }
//                 }
//             `}</style>

//             <div style={styles.header}>
//                 <div style={styles.headerContent}>
//                     <button onClick={() => navigate(-1)} style={styles.backButton}>
//                         <FaArrowLeft size={14} /> Back to Dashboard
//                     </button>
//                     <div style={styles.headerActions}>
//                         <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)} style={styles.timeframeSelect}>
//                             <option value="week">Last 7 Days</option>
//                             <option value="month">Last 30 Days</option>
//                             <option value="year">Last 12 Months</option>
//                         </select>
//                         <button style={styles.exportButton}>
//                             <FaDownload size={14} /> Export Report
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* Hero Rating Card - Primary Focus */}
//             <div style={styles.heroRatingCard}>
//                 <div style={styles.ratingMain}>
//                     <div style={styles.ratingScoreContainer}>
//                         <div style={styles.ratingCircle}>
//                             <span style={styles.ratingNumber}>{avgRating.toFixed(1)}</span>
//                             <span style={styles.ratingMax}>/5</span>
//                         </div>
//                         <div style={styles.ratingPercentageBadge}>
//                             <FaPercent size={12} />
//                             <span>{ratingPercentage}%</span>
//                         </div>
//                     </div>
//                     <div style={styles.ratingDetails}>
//                         <h2 style={styles.ratingTitle}>Doctor Performance Rating</h2>
//                         <div style={styles.starsContainer}>
//                             {renderStars(avgRating)}
//                             <span style={styles.reviewCount}>({reviewsCount} reviews)</span>
//                         </div>
//                         <p style={styles.ratingDescription}>
//                             Based on patient feedback and satisfaction scores
//                         </p>
//                         <div style={styles.ratingBar}>
//                             <div style={{ ...styles.ratingFill, width: `${ratingPercentage}%` }} />
//                         </div>
//                         <span style={styles.ratingPercentageText}>{ratingPercentage}% Satisfaction Score</span>
//                     </div>
//                 </div>
//             </div>

//             <div style={styles.profileCard}>
//                 <div style={styles.profileLeft}>
//                     <img
//                         src={doctorInfo?.profilePic || `https://ui-avatars.com/api/?name=${doctorInfo?.name || 'Doctor'}&background=3b82f6&color=fff&size=80&bold=true`}
//                         alt={doctorInfo?.name}
//                         style={styles.profileImage}
//                     />
//                     <div>
//                         <h1 style={styles.doctorName}>{doctorInfo?.name || "Doctor's Analytics"}</h1>
//                         <p style={styles.doctorSpecialization}>{doctorInfo?.specialization || "Medical Professional"}</p>
//                         <div style={styles.badgeContainer}>
//                             <span style={styles.badge}><FaBriefcase size={12} /> {doctorInfo?.experienceYears || 0} years exp.</span>
//                             <span style={styles.badge}><FaUserFriends size={12} /> {uniquePatients} patients</span>
//                             <span style={styles.badge}><FaPercent size={12} /> {patientRetentionRate}% retention</span>
//                         </div>
//                     </div>
//                 </div>
//                 <div style={styles.performanceScore}>
//                     <div style={styles.scoreCircle}>
//                         <span style={styles.scoreNumber}>{performanceScore}</span>
//                         <span style={styles.scoreLabel}>Overall</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Key Metrics Grid */}
//             <div style={styles.metricsGrid}>
//                 <div style={styles.metricCard}>
//                     <div style={{ ...styles.metricIcon, background: "#3b82f6" }}>
//                         <FaCalendarCheck size={22} />
//                     </div>
//                     <div style={styles.metricContent}>
//                         <span style={styles.metricLabel}>Total Appointments</span>
//                         <span style={styles.metricValue}>{appointmentsCount}</span>
//                         <span style={styles.metricTrend}>{completedAppointments} completed • {confirmedAppointments} confirmed</span>
//                     </div>
//                 </div>

//                 <div style={styles.metricCard}>
//                     <div style={{ ...styles.metricIcon, background: "#10b981" }}>
//                         <FaMoneyBillWave size={22} />
//                     </div>
//                     <div style={styles.metricContent}>
//                         <span style={styles.metricLabel}>Total Revenue</span>
//                         <span style={styles.metricValue}>${totalRevenue.toLocaleString()}</span>
//                         <span style={styles.metricTrend}>Completed: ${completedRevenue.toLocaleString()}</span>
//                     </div>
//                 </div>

//                 <div style={styles.metricCard}>
//                     <div style={{ ...styles.metricIcon, background: "#8b5cf6" }}>
//                         <FaStar size={22} />
//                     </div>
//                     <div style={styles.metricContent}>
//                         <span style={styles.metricLabel}>Avg. Revenue/Appt</span>
//                         <span style={styles.metricValue}>${avgRevenuePerAppointment.toFixed(2)}</span>
//                         <span style={styles.metricTrend}>${avgRevenuePerAppointment.toFixed(2)} per visit</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Professional Block/Unblock Card */}
//             <div style={styles.blockCard}>
//                 <div style={styles.blockCardHeader}>
//                     <div style={styles.blockCardIcon}>
//                         {doctorInfo?.attendanceBlocked ? <FaLock size={18} /> : <FaUnlockAlt size={18} />}
//                     </div>
//                     <div>
//                         <h3 style={styles.blockCardTitle}>Account Access Control</h3>
//                         <p style={styles.blockCardDesc}>
//                             {doctorInfo?.attendanceBlocked
//                                 ? "This doctor is currently blocked from attending appointments"
//                                 : "This doctor can accept and attend appointments"}
//                         </p>
//                     </div>
//                 </div>
//                 <div style={styles.blockCardStatus}>
//                     <div style={{
//                         ...styles.statusBadge,
//                         backgroundColor: doctorInfo?.attendanceBlocked ? "#fee2e2" : "#e0f2fe",
//                         color: doctorInfo?.attendanceBlocked ? "#dc2626" : "#0284c7"
//                     }}>
//                         {doctorInfo?.attendanceBlocked ? (
//                             <><FaBan size={12} /> Blocked</>
//                         ) : (
//                             <><FaCheckCircle size={12} /> Active</>
//                         )}
//                     </div>
//                     <button
//                         onClick={() => setShowBlockModal(true)}
//                         style={{
//                             ...styles.blockButton,
//                             backgroundColor: doctorInfo?.attendanceBlocked ? "#10b981" : "#ef4444"
//                         }}
//                     >
//                         {doctorInfo?.attendanceBlocked ? (
//                             <><FaUnlockAlt size={14} /> Unblock Doctor</>
//                         ) : (
//                             <><FaBan size={14} /> Block Doctor</>
//                         )}
//                     </button>
//                 </div>
//                 {doctorInfo?.attendanceBlockReason && doctorInfo?.attendanceBlocked && (
//                     <div style={styles.blockReasonDisplay}>
//                         <strong>Reason:</strong> {doctorInfo.attendanceBlockReason}
//                     </div>
//                 )}
//             </div>

//             {/* Recent Reviews Section */}
//             {recentReviews.length > 0 && (
//                 <div style={styles.reviewsSection}>
//                     <h3 style={styles.reviewsTitle}>
//                         <FaQuoteLeft size={14} /> Recent Patient Feedback
//                     </h3>
//                     <div style={styles.reviewsGrid}>
//                         {recentReviews.map((review, idx) => (
//                             <div key={idx} style={styles.reviewCard}>
//                                 <div style={styles.reviewHeader}>
//                                     <div style={styles.reviewStars}>
//                                         {renderStars(review.rating)}
//                                     </div>
//                                     <span style={styles.reviewDate}>
//                                         {new Date(review.createdAt).toLocaleDateString()}
//                                     </span>
//                                 </div>
//                                 <p style={styles.reviewComment}>{review.comment || "No comment provided"}</p>
//                                 <div style={styles.reviewPatient}>
//                                     <FaUserMd size={12} />
//                                     <span>{review.patientName || "Anonymous Patient"}</span>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             )}

//             {/* Insights Banner */}
//             <div style={styles.insightsBanner}>
//                 <div style={styles.insightsIcon}>🎯</div>
//                 <div style={styles.insightsContent}>
//                     <h4 style={styles.insightsTitle}>AI Performance Insights</h4>
//                     <div style={styles.insightsList}>
//                         {insights.map((insight, index) => (
//                             <div key={index} style={{
//                                 ...styles.insightItem,
//                                 background: insight.type === "success" ? "rgba(16, 185, 129, 0.08)" :
//                                     insight.type === "warning" ? "rgba(245, 158, 11, 0.08)" :
//                                         insight.type === "danger" ? "rgba(239, 68, 68, 0.08)" : "rgba(59, 130, 246, 0.08)"
//                             }}>
//                                 <span style={styles.insightIcon}>{insight.icon}</span>
//                                 <span style={styles.insightText}>{insight.text}</span>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>

//             {/* Block/Unblock Modal */}
//             {showBlockModal && (
//                 <div style={styles.modalOverlay} onClick={() => setShowBlockModal(false)}>
//                     <div style={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
//                         <div style={styles.modalHeader}>
//                             <div style={styles.modalIcon}>
//                                 {doctorInfo?.attendanceBlocked ? <FaUnlockAlt size={24} /> : <FaBan size={24} />}
//                             </div>
//                             <h3 style={styles.modalTitle}>
//                                 {doctorInfo?.attendanceBlocked ? "Unblock Doctor" : "Block Doctor"}
//                             </h3>
//                             <button style={styles.modalClose} onClick={() => {
//                                 setShowBlockModal(false);
//                                 setBlockReason("");
//                             }}>×</button>
//                         </div>
//                         <div style={styles.modalBody}>
//                             <p style={styles.modalText}>
//                                 {doctorInfo?.attendanceBlocked
//                                     ? "Are you sure you want to unblock this doctor? They will be able to accept and attend appointments again."
//                                     : "Please provide a reason for blocking this doctor. This will prevent them from accepting new appointments."}
//                             </p>
//                             {!doctorInfo?.attendanceBlocked && (
//                                 <div style={styles.modalInputGroup}>
//                                     <label style={styles.modalLabel}>Block Reason *</label>
//                                     <textarea
//                                         style={styles.modalTextarea}
//                                         placeholder="Enter detailed reason for blocking this doctor..."
//                                         value={blockReason}
//                                         onChange={(e) => setBlockReason(e.target.value)}
//                                         rows={3}
//                                     />
//                                 </div>
//                             )}
//                         </div>
//                         <div style={styles.modalFooter}>
//                             <button
//                                 style={styles.modalCancelBtn}
//                                 onClick={() => {
//                                     setShowBlockModal(false);
//                                     setBlockReason("");
//                                 }}
//                             >
//                                 Cancel
//                             </button>
//                             <button
//                                 style={{
//                                     ...styles.modalConfirmBtn,
//                                     backgroundColor: doctorInfo?.attendanceBlocked ? "#10b981" : "#ef4444",
//                                     opacity: (!doctorInfo?.attendanceBlocked && !blockReason.trim()) ? 0.6 : 1,
//                                     cursor: (!doctorInfo?.attendanceBlocked && !blockReason.trim()) ? "not-allowed" : "pointer"
//                                 }}
//                                 onClick={handleBlockToggle}
//                                 disabled={blockLoading || (!doctorInfo?.attendanceBlocked && !blockReason.trim())}
//                             >
//                                 {blockLoading ? "Processing..." : (doctorInfo?.attendanceBlocked ? "Yes, Unblock" : "Yes, Block")}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* Charts Grid */}
//             <div style={styles.chartsGrid}>
//                 {/* Appointments Chart */}
//                 <div style={styles.chartCard}>
//                     <div style={styles.chartHeader}>
//                         <h3 style={styles.chartTitle}><FaChartLine size={14} style={{ marginRight: "8px", color: "#3b82f6" }} /> Appointment Trends</h3>
//                     </div>
//                     <div style={styles.chartContainer}>
//                         <Bar data={appointmentsChartData} options={chartOptions} />
//                     </div>
//                 </div>

//                 {/* Revenue Chart */}
//                 <div style={styles.chartCard}>
//                     <div style={styles.chartHeader}>
//                         <h3 style={styles.chartTitle}><FaMoneyBillWave size={14} style={{ marginRight: "8px", color: "#10b981" }} /> Revenue Trends</h3>
//                     </div>
//                     <div style={styles.chartContainer}>
//                         <Bar data={revenueChartData} options={chartOptions} />
//                     </div>
//                 </div>

//                 {/* Rating Distribution - Key Chart */}
//                 <div style={styles.chartCard}>
//                     <div style={styles.chartHeader}>
//                         <h3 style={styles.chartTitle}><FaStar size={14} style={{ marginRight: "8px", color: "#f59e0b" }} /> Rating Distribution</h3>
//                     </div>
//                     <div style={{ height: "220px", padding: "10px" }}>
//                         <Bar data={ratingsChartData} options={{
//                             ...chartOptions,
//                             scales: {
//                                 ...chartOptions.scales,
//                                 y: { ...chartOptions.scales.y, beginAtZero: true, title: { display: true, text: "Number of Reviews", font: { size: 10 } } }
//                             }
//                         }} />
//                     </div>
//                 </div>

//                 {/* Appointment Status Distribution */}
//                 <div style={styles.chartCard}>
//                     <div style={styles.chartHeader}>
//                         <h3 style={styles.chartTitle}><MdPendingActions size={14} style={{ marginRight: "8px", color: "#f59e0b" }} /> Appointment Status</h3>
//                     </div>
//                     <div style={{ height: "220px", padding: "10px" }}>
//                         <Doughnut data={statusChartData} options={doughnutOptions} />
//                     </div>
//                 </div>

//                 {/* Patient Growth */}
//                 <div style={styles.chartCard}>
//                     <div style={styles.chartHeader}>
//                         <h3 style={styles.chartTitle}><FaUserFriends size={14} style={{ marginRight: "8px", color: "#8b5cf6" }} /> Patient Growth</h3>
//                     </div>
//                     <div style={styles.chartContainer}>
//                         <Line data={patientGrowthData} options={{
//                             ...chartOptions,
//                             scales: { ...chartOptions.scales, y: { ...chartOptions.scales.y, beginAtZero: true } }
//                         }} />
//                     </div>
//                 </div>

//                 {/* Revenue by Payment Status */}
//                 <div style={styles.chartCard}>
//                     <div style={styles.chartHeader}>
//                         <h3 style={styles.chartTitle}><FaCreditCard size={14} style={{ marginRight: "8px", color: "#10b981" }} /> Revenue by Payment Status</h3>
//                     </div>
//                     <div style={{ height: "220px", padding: "10px" }}>
//                         <Doughnut data={revenueStatusData} options={{
//                             ...doughnutOptions,
//                             plugins: {
//                                 ...doughnutOptions.plugins,
//                                 tooltip: {
//                                     ...doughnutOptions.plugins.tooltip,
//                                     callbacks: {
//                                         label: (context) => {
//                                             const total = context.dataset.data.reduce((a, b) => a + b, 0);
//                                             const percentage = total > 0 ? ((context.raw / total) * 100).toFixed(1) : 0;
//                                             return `${context.label}: $${context.raw.toFixed(2)} (${percentage}%)`;
//                                         }
//                                     }
//                                 }
//                             }
//                         }} />
//                     </div>
//                 </div>
//             </div>

//             {/* Advice Banner */}
//             <div style={{ ...styles.adviceBanner, backgroundColor: adviceColor }}>
//                 <div style={styles.adviceIcon}>{ratingPercentage >= 80 ? "🏆" : ratingPercentage >= 60 ? "📈" : "⚠️"}</div>
//                 <div style={styles.adviceText}>{advice}</div>
//             </div>

//             <div style={styles.footer}>
//                 <span>Last Updated: {new Date().toLocaleString()}</span>
//                 <span>Doctor ID: {doctorId}</span>
//             </div>
//         </div>
//     );
// }

// const styles = {
//     container: {
//         minHeight: "100vh",
//         background: "#f1f5f9",
//         padding: "24px 32px",
//         fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
//     },
//     header: {
//         background: "white",
//         borderRadius: "16px",
//         padding: "12px 24px",
//         marginBottom: "24px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)",
//     },
//     headerContent: {
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         flexWrap: "wrap",
//         gap: "16px",
//     },
//     backButton: {
//         display: "flex",
//         alignItems: "center",
//         gap: "8px",
//         padding: "8px 16px",
//         background: "white",
//         border: "1px solid #e2e8f0",
//         borderRadius: "10px",
//         fontSize: "0.85rem",
//         fontWeight: "500",
//         color: "#475569",
//         cursor: "pointer",
//         transition: "all 0.2s",
//     },
//     headerActions: {
//         display: "flex",
//         gap: "12px",
//     },
//     timeframeSelect: {
//         padding: "8px 16px",
//         border: "1px solid #e2e8f0",
//         borderRadius: "10px",
//         fontSize: "0.85rem",
//         fontWeight: "500",
//         color: "#1e293b",
//         background: "white",
//         cursor: "pointer",
//         outline: "none",
//     },
//     exportButton: {
//         display: "flex",
//         alignItems: "center",
//         gap: "8px",
//         padding: "8px 16px",
//         background: "white",
//         border: "1px solid #e2e8f0",
//         borderRadius: "10px",
//         fontSize: "0.85rem",
//         fontWeight: "500",
//         color: "#475569",
//         cursor: "pointer",
//         transition: "all 0.2s",
//     },
//     heroRatingCard: {
//         background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
//         borderRadius: "24px",
//         padding: "32px",
//         marginBottom: "24px",
//         boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.02)",
//     },
//     ratingMain: {
//         display: "flex",
//         alignItems: "center",
//         gap: "40px",
//         flexWrap: "wrap",
//     },
//     ratingScoreContainer: {
//         position: "relative",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         gap: "12px",
//     },
//     ratingCircle: {
//         width: "140px",
//         height: "140px",
//         borderRadius: "70px",
//         background: "rgba(255,255,255,0.1)",
//         backdropFilter: "blur(10px)",
//         display: "flex",
//         alignItems: "baseline",
//         justifyContent: "center",
//         gap: "4px",
//         border: "2px solid rgba(255,255,255,0.2)",
//         boxShadow: "0 0 30px rgba(245, 158, 11, 0.3)",
//     },
//     ratingNumber: {
//         fontSize: "3.5rem",
//         fontWeight: "700",
//         color: "#f59e0b",
//         lineHeight: "1",
//     },
//     ratingMax: {
//         fontSize: "1.2rem",
//         color: "#94a3b8",
//         fontWeight: "500",
//     },
//     ratingPercentageBadge: {
//         background: "#f59e0b",
//         padding: "4px 12px",
//         borderRadius: "30px",
//         display: "flex",
//         alignItems: "center",
//         gap: "6px",
//         fontSize: "0.8rem",
//         fontWeight: "600",
//         color: "#0f172a",
//     },
//     ratingDetails: {
//         flex: 1,
//     },
//     ratingTitle: {
//         fontSize: "1.5rem",
//         fontWeight: "600",
//         color: "white",
//         margin: "0 0 12px 0",
//     },
//     starsContainer: {
//         display: "flex",
//         alignItems: "center",
//         gap: "8px",
//         marginBottom: "12px",
//     },
//     reviewCount: {
//         fontSize: "0.85rem",
//         color: "#94a3b8",
//     },
//     ratingDescription: {
//         fontSize: "0.85rem",
//         color: "#cbd5e1",
//         marginBottom: "20px",
//     },
//     ratingBar: {
//         width: "100%",
//         height: "8px",
//         background: "rgba(255,255,255,0.2)",
//         borderRadius: "4px",
//         overflow: "hidden",
//         marginBottom: "8px",
//     },
//     ratingFill: {
//         height: "100%",
//         background: "linear-gradient(90deg, #f59e0b, #fbbf24)",
//         borderRadius: "4px",
//         transition: "width 0.5s ease",
//     },
//     ratingPercentageText: {
//         fontSize: "0.8rem",
//         color: "#94a3b8",
//         fontWeight: "500",
//     },
//     profileCard: {
//         background: "white",
//         borderRadius: "20px",
//         padding: "20px 28px",
//         marginBottom: "24px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         flexWrap: "wrap",
//         gap: "20px",
//     },
//     profileLeft: {
//         display: "flex",
//         gap: "20px",
//         alignItems: "center",
//         flexWrap: "wrap",
//     },
//     profileImage: {
//         width: "70px",
//         height: "70px",
//         borderRadius: "35px",
//         objectFit: "cover",
//         border: "2px solid #e2e8f0",
//     },
//     doctorName: {
//         margin: "0 0 4px 0",
//         fontSize: "1.3rem",
//         color: "#0f172a",
//         fontWeight: "600",
//     },
//     doctorSpecialization: {
//         margin: "0 0 10px 0",
//         fontSize: "0.85rem",
//         color: "#64748b",
//     },
//     badgeContainer: {
//         display: "flex",
//         gap: "10px",
//         flexWrap: "wrap",
//     },
//     badge: {
//         display: "flex",
//         alignItems: "center",
//         gap: "6px",
//         padding: "4px 10px",
//         background: "#f8fafc",
//         borderRadius: "20px",
//         fontSize: "0.75rem",
//         color: "#475569",
//         border: "1px solid #e2e8f0",
//     },
//     performanceScore: {
//         textAlign: "center",
//     },
//     scoreCircle: {
//         width: "70px",
//         height: "70px",
//         borderRadius: "35px",
//         background: "linear-gradient(135deg, #667eea, #764ba2)",
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//         color: "white",
//     },
//     scoreNumber: {
//         fontSize: "1.3rem",
//         fontWeight: "700",
//         lineHeight: "1.2",
//     },
//     scoreLabel: {
//         fontSize: "0.6rem",
//         opacity: "0.9",
//     },
//     metricsGrid: {
//         display: "grid",
//         gridTemplateColumns: "repeat(3, 1fr)",
//         gap: "20px",
//         marginBottom: "24px",
//     },
//     metricCard: {
//         background: "white",
//         borderRadius: "16px",
//         padding: "18px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
//         display: "flex",
//         alignItems: "center",
//         gap: "14px",
//         transition: "transform 0.2s, box-shadow 0.2s",
//         cursor: "pointer",
//     },
//     metricIcon: {
//         width: "44px",
//         height: "44px",
//         borderRadius: "12px",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         color: "white",
//     },
//     metricContent: {
//         flex: 1,
//     },
//     metricLabel: {
//         display: "block",
//         fontSize: "0.75rem",
//         color: "#64748b",
//         marginBottom: "4px",
//         letterSpacing: "0.3px",
//     },
//     metricValue: {
//         display: "block",
//         fontSize: "1.4rem",
//         fontWeight: "600",
//         color: "#0f172a",
//         lineHeight: "1.2",
//     },
//     metricTrend: {
//         display: "block",
//         fontSize: "0.65rem",
//         color: "#94a3b8",
//         marginTop: "4px",
//     },
//     blockCard: {
//         background: "white",
//         borderRadius: "20px",
//         padding: "20px 24px",
//         marginBottom: "24px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "space-between",
//         flexWrap: "wrap",
//         gap: "16px",
//         border: "1px solid #e2e8f0",
//     },
//     blockCardHeader: {
//         display: "flex",
//         alignItems: "center",
//         gap: "14px",
//     },
//     blockCardIcon: {
//         width: "44px",
//         height: "44px",
//         borderRadius: "12px",
//         background: "#f1f5f9",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         color: "#475569",
//     },
//     blockCardTitle: {
//         margin: "0 0 2px 0",
//         fontSize: "0.95rem",
//         fontWeight: "600",
//         color: "#0f172a",
//     },
//     blockCardDesc: {
//         margin: 0,
//         fontSize: "0.75rem",
//         color: "#64748b",
//     },
//     blockCardStatus: {
//         display: "flex",
//         alignItems: "center",
//         gap: "16px",
//     },
//     statusBadge: {
//         display: "flex",
//         alignItems: "center",
//         gap: "6px",
//         padding: "6px 12px",
//         borderRadius: "30px",
//         fontSize: "0.75rem",
//         fontWeight: "600",
//     },
//     blockButton: {
//         display: "flex",
//         alignItems: "center",
//         gap: "8px",
//         padding: "8px 20px",
//         border: "none",
//         borderRadius: "10px",
//         color: "white",
//         fontWeight: "600",
//         fontSize: "0.8rem",
//         cursor: "pointer",
//         transition: "all 0.2s",
//     },
//     blockReasonDisplay: {
//         width: "100%",
//         marginTop: "12px",
//         paddingTop: "12px",
//         borderTop: "1px solid #e2e8f0",
//         fontSize: "0.75rem",
//         color: "#64748b",
//     },
//     reviewsSection: {
//         background: "white",
//         borderRadius: "20px",
//         padding: "20px",
//         marginBottom: "24px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
//     },
//     reviewsTitle: {
//         fontSize: "0.9rem",
//         fontWeight: "600",
//         color: "#1e293b",
//         margin: "0 0 16px 0",
//         display: "flex",
//         alignItems: "center",
//         gap: "8px",
//     },
//     reviewsGrid: {
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
//         gap: "16px",
//     },
//     reviewCard: {
//         background: "#f8fafc",
//         borderRadius: "14px",
//         padding: "16px",
//         border: "1px solid #e2e8f0",
//     },
//     reviewHeader: {
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: "12px",
//     },
//     reviewStars: {
//         display: "flex",
//         gap: "2px",
//     },
//     reviewDate: {
//         fontSize: "0.7rem",
//         color: "#94a3b8",
//     },
//     reviewComment: {
//         fontSize: "0.85rem",
//         color: "#334155",
//         margin: "0 0 12px 0",
//         lineHeight: "1.4",
//     },
//     reviewPatient: {
//         display: "flex",
//         alignItems: "center",
//         gap: "6px",
//         fontSize: "0.7rem",
//         color: "#64748b",
//     },
//     insightsBanner: {
//         background: "white",
//         borderRadius: "16px",
//         padding: "18px",
//         marginBottom: "24px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
//         display: "flex",
//         gap: "14px",
//         alignItems: "flex-start",
//     },
//     insightsIcon: {
//         fontSize: "1.6rem",
//     },
//     insightsContent: {
//         flex: 1,
//     },
//     insightsTitle: {
//         margin: "0 0 10px 0",
//         fontSize: "0.85rem",
//         color: "#1e293b",
//         fontWeight: "600",
//         letterSpacing: "0.3px",
//     },
//     insightsList: {
//         display: "flex",
//         flexDirection: "column",
//         gap: "6px",
//     },
//     insightItem: {
//         display: "flex",
//         alignItems: "center",
//         gap: "8px",
//         padding: "6px 10px",
//         borderRadius: "8px",
//     },
//     insightIcon: {
//         fontSize: "0.9rem",
//     },
//     insightText: {
//         fontSize: "0.8rem",
//         color: "#334155",
//     },
//     chartsGrid: {
//         display: "grid",
//         gridTemplateColumns: "repeat(2, 1fr)",
//         gap: "24px",
//         marginBottom: "24px",
//     },
//     chartCard: {
//         background: "white",
//         borderRadius: "20px",
//         padding: "18px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
//     },
//     chartHeader: {
//         marginBottom: "14px",
//         paddingBottom: "6px",
//         borderBottom: "1px solid #f1f5f9",
//     },
//     chartTitle: {
//         margin: 0,
//         fontSize: "0.85rem",
//         fontWeight: "600",
//         color: "#334155",
//         display: "flex",
//         alignItems: "center",
//     },
//     chartContainer: {
//         height: "220px",
//     },
//     adviceBanner: {
//         padding: "12px 18px",
//         borderRadius: "12px",
//         color: "white",
//         fontSize: "0.85rem",
//         fontWeight: "500",
//         display: "flex",
//         alignItems: "center",
//         gap: "10px",
//         boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//         marginBottom: "24px",
//     },
//     adviceIcon: {
//         fontSize: "1.3rem",
//     },
//     adviceText: {
//         flex: 1,
//     },
//     footer: {
//         textAlign: "center",
//         padding: "14px 0",
//         color: "#94a3b8",
//         fontSize: "0.7rem",
//         display: "flex",
//         justifyContent: "space-between",
//         borderTop: "1px solid #e2e8f0",
//     },
//     loadingContainer: {
//         minHeight: "100vh",
//         background: "#f1f5f9",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     loadingCard: {
//         background: "white",
//         padding: "28px",
//         borderRadius: "20px",
//         boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
//         textAlign: "center",
//     },
//     spinner: {
//         width: "36px",
//         height: "36px",
//         border: "3px solid #e2e8f0",
//         borderTop: "3px solid #3b82f6",
//         borderRadius: "50%",
//         animation: "spin 1s linear infinite",
//         margin: "0 auto 14px",
//     },
//     loadingTitle: {
//         color: "#1e293b",
//         margin: "0 0 6px 0",
//         fontSize: "0.95rem",
//         fontWeight: "600",
//     },
//     loadingSubtitle: {
//         color: "#64748b",
//         margin: 0,
//         fontSize: "0.8rem",
//     },
//     modalOverlay: {
//         position: "fixed",
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         backgroundColor: "rgba(0, 0, 0, 0.5)",
//         backdropFilter: "blur(4px)",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         zIndex: 1000,
//     },
//     modalContainer: {
//         background: "white",
//         borderRadius: "24px",
//         width: "90%",
//         maxWidth: "480px",
//         animation: "modalFade 0.2s ease",
//         boxShadow: "0 20px 35px -10px rgba(0,0,0,0.2)",
//     },
//     modalHeader: {
//         padding: "20px 24px",
//         borderBottom: "1px solid #e2e8f0",
//         display: "flex",
//         alignItems: "center",
//         gap: "12px",
//         position: "relative",
//     },
//     modalIcon: {
//         width: "48px",
//         height: "48px",
//         borderRadius: "24px",
//         background: "#f1f5f9",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         color: "#475569",
//     },
//     modalTitle: {
//         margin: 0,
//         fontSize: "1.2rem",
//         fontWeight: "600",
//         color: "#0f172a",
//     },
//     modalClose: {
//         position: "absolute",
//         right: "20px",
//         top: "20px",
//         background: "none",
//         border: "none",
//         fontSize: "28px",
//         cursor: "pointer",
//         color: "#94a3b8",
//         lineHeight: 1,
//     },
//     modalBody: {
//         padding: "24px",
//     },
//     modalText: {
//         margin: "0 0 16px 0",
//         fontSize: "0.9rem",
//         color: "#475569",
//         lineHeight: "1.5",
//     },
//     modalInputGroup: {
//         marginTop: "16px",
//     },
//     modalLabel: {
//         display: "block",
//         fontSize: "0.8rem",
//         fontWeight: "600",
//         color: "#334155",
//         marginBottom: "8px",
//     },
//     modalTextarea: {
//         width: "100%",
//         padding: "10px 12px",
//         border: "1px solid #e2e8f0",
//         borderRadius: "12px",
//         fontSize: "0.85rem",
//         fontFamily: "inherit",
//         resize: "vertical",
//         outline: "none",
//         transition: "border-color 0.2s",
//     },
//     modalFooter: {
//         padding: "16px 24px",
//         borderTop: "1px solid #e2e8f0",
//         display: "flex",
//         justifyContent: "flex-end",
//         gap: "12px",
//     },
//     modalCancelBtn: {
//         padding: "8px 20px",
//         background: "white",
//         border: "1px solid #e2e8f0",
//         borderRadius: "10px",
//         fontSize: "0.85rem",
//         fontWeight: "500",
//         color: "#64748b",
//         cursor: "pointer",
//     },
//     modalConfirmBtn: {
//         padding: "8px 24px",
//         border: "none",
//         borderRadius: "10px",
//         fontSize: "0.85rem",
//         fontWeight: "600",
//         color: "white",
//         cursor: "pointer",
//     },
// };

// export default DoctorAnalytics;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from "chart.js";
import {
    FaCalendarCheck,
    FaStar,
    FaUserMd,
    FaChartLine,
    FaArrowLeft,
    FaMoneyBillWave,
    FaClock,
    FaCheckCircle,
    FaExclamationTriangle,
    FaDownload,
    FaFilter,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaGraduationCap,
    FaBriefcase,
    FaUserFriends,
    FaPercent,
    FaTrophy,
    FaChartBar,
    FaHistory,
    FaCreditCard,
    FaWallet,
    FaRegStar,
    FaRegStarHalf,
    FaQuoteLeft,
    FaBan,
    FaLock,
    FaUnlockAlt,
    FaCalendarAlt,
    FaTimesCircle
} from "react-icons/fa";
import { MdRateReview, MdPendingActions, MdDoneAll, MdCancel } from "react-icons/md";
import API_URL from "./config";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

function DoctorAnalytics() {
    const { doctorId } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [doctorInfo, setDoctorInfo] = useState(null);
    const [timeframe, setTimeframe] = useState("week");

    // Core Metrics
    const [appointmentsCount, setAppointmentsCount] = useState(0);
    const [reviewsCount, setReviewsCount] = useState(0);
    const [avgRating, setAvgRating] = useState(0);
    const [ratingPercentage, setRatingPercentage] = useState(0);

    // Advanced Metrics
    const [completedAppointments, setCompletedAppointments] = useState(0);
    const [pendingAppointments, setPendingAppointments] = useState(0);
    const [cancelledAppointments, setCancelledAppointments] = useState(0);
    const [bookedAppointments, setBookedAppointments] = useState(0);

    // Revenue Metrics (per appointment = 500)
    const APPOINTMENT_FEE = 500;
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [collectedRevenue, setCollectedRevenue] = useState(0);
    const [pendingRevenue, setPendingRevenue] = useState(0);
    const [avgRevenuePerAppointment, setAvgRevenuePerAppointment] = useState(0);

    // Patient Metrics
    const [patientRetentionRate, setPatientRetentionRate] = useState(0);
    const [uniquePatients, setUniquePatients] = useState(0);
    const [returningPatients, setReturningPatients] = useState(0);

    // Graph Data
    const [appointmentsGraph, setAppointmentsGraph] = useState([]);
    const [ratingsGraph, setRatingsGraph] = useState([]);
    const [revenueGraph, setRevenueGraph] = useState([]);
    const [patientGrowthGraph, setPatientGrowthGraph] = useState([]);
    const [appointmentStatusGraph, setAppointmentStatusGraph] = useState([]);

    // AI Insights
    const [performanceScore, setPerformanceScore] = useState(0);
    const [insights, setInsights] = useState([]);
    const [advice, setAdvice] = useState("");
    const [adviceColor, setAdviceColor] = useState("#f7fafc");
    const [recentReviews, setRecentReviews] = useState([]);

    // All appointments data
    const [allAppointments, setAllAppointments] = useState([]);
    const [blockReason, setBlockReason] = useState("");
    const [blockLoading, setBlockLoading] = useState(false);
    const [showBlockModal, setShowBlockModal] = useState(false);

    useEffect(() => {
        if (!doctorId) return;
        fetchAnalytics();
        fetchDoctorInfo();
    }, [doctorId, timeframe]);

    const fetchDoctorInfo = async () => {
        try {
            const res = await fetch(`${API_URL}/api/doctor/${doctorId}`);
            const data = await res.json();
            setDoctorInfo(data);
        } catch (err) {
            console.error("Error fetching doctor info:", err);
        }
    };

    const handleBlockToggle = async () => {
        if (!doctorId) return;

        if (!doctorInfo?.attendanceBlocked && !blockReason.trim()) {
            alert("Please enter a reason for blocking this doctor");
            return;
        }

        setBlockLoading(true);

        try {
            const newStatus = !doctorInfo?.attendanceBlocked;

            const res = await fetch(
                `${API_URL}/api/doctor/block/${doctorId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        attendanceBlocked: newStatus,
                        attendanceBlockReason: newStatus ? blockReason : "",
                    }),
                }
            );

            const data = await res.json();

            if (data.success) {
                setDoctorInfo((prev) => ({
                    ...prev,
                    attendanceBlocked: newStatus,
                    attendanceBlockReason: newStatus ? blockReason : "",
                }));
                setBlockReason("");
                alert(newStatus ? "Doctor has been blocked successfully" : "Doctor has been unblocked successfully");
                setShowBlockModal(false);
            } else {
                alert(data.message || "Failed to update doctor status");
            }
        } catch (err) {
            console.log(err);
            alert("Server error occurred. Please try again.");
        } finally {
            setBlockLoading(false);
        }
    };

    const processTimeframeData = (appointments, timeframeType) => {
        const today = new Date();
        let dates = [];
        let labels = [];

        if (timeframeType === "week") {
            dates = [...Array(7)].map((_, i) => {
                const d = new Date(today);
                d.setDate(today.getDate() - i);
                return d.toISOString().split("T")[0];
            }).reverse();

            const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
            const todayIndex = today.getDay();
            labels = [...Array(7)].map((_, i) => daysOfWeek[(todayIndex - 6 + i + 7) % 7]);
        } else if (timeframeType === "month") {
            dates = [...Array(30)].map((_, i) => {
                const d = new Date(today);
                d.setDate(today.getDate() - i);
                return d.toISOString().split("T")[0];
            }).reverse();
            labels = dates.map(date => {
                const d = new Date(date);
                return `${d.getDate()} ${d.toLocaleString('default', { month: 'short' })}`;
            });
        } else {
            dates = [...Array(12)].map((_, i) => {
                const d = new Date(today);
                d.setMonth(today.getMonth() - i);
                return d.toISOString().split("T")[0].substring(0, 7);
            }).reverse();
            labels = dates.map(date => {
                const [year, month] = date.split('-');
                return `${month}/${year.slice(2)}`;
            });
        }

        const revenueByPeriod = dates.map(period => {
            return appointments
                .filter(a => {
                    const appointmentDate = a.date || a.appointmentDate?.split("T")[0];
                    if (timeframeType === "year") {
                        return appointmentDate?.substring(0, 7) === period;
                    }
                    return appointmentDate === period;
                })
                .length * APPOINTMENT_FEE;
        });

        const appointmentsByPeriod = dates.map(period => {
            return appointments.filter(a => {
                const appointmentDate = a.date || a.appointmentDate?.split("T")[0];
                if (timeframeType === "year") {
                    return appointmentDate?.substring(0, 7) === period;
                }
                return appointmentDate === period;
            }).length;
        });

        return {
            labels,
            revenue: revenueByPeriod,
            appointments: appointmentsByPeriod,
            dates
        };
    };

    const fetchAnalytics = async () => {
        setLoading(true);
        try {
            // Fetch appointments from attendance API
            const apptRes = await fetch(`${API_URL}/api/attendance/appointments/doctor/${doctorId}`);
            const apptData = await apptRes.json();
            const appointments = apptData.appointments || [];

            setAllAppointments(appointments);
            setAppointmentsCount(appointments.length);

            // Calculate revenue (each appointment = 500)
            const totalRev = appointments.length * APPOINTMENT_FEE;
            setTotalRevenue(totalRev);
            setAvgRevenuePerAppointment(APPOINTMENT_FEE);

            // Status counts
            const completed = appointments.filter(a => a.bookingStatus === "Checked" || a.status === "Completed").length;
            const pending = appointments.filter(a => a.bookingStatus === "Booked" || a.status === "Pending").length;
            const cancelled = appointments.filter(a => a.bookingStatus === "Cancelled" || a.status === "Cancelled").length;
            const booked = appointments.filter(a => a.bookingStatus === "Booked").length;

            setCompletedAppointments(completed);
            setPendingAppointments(pending);
            setCancelledAppointments(cancelled);
            setBookedAppointments(booked);

            // Revenue collected vs pending (assuming completed = collected)
            const collected = completed * APPOINTMENT_FEE;
            const pendingRev = (booked + pending) * APPOINTMENT_FEE;
            setCollectedRevenue(collected);
            setPendingRevenue(pendingRev);

            // Process timeframe data
            const timeframeData = processTimeframeData(appointments, timeframe);
            setRevenueGraph(timeframeData.revenue);
            setAppointmentsGraph(timeframeData.appointments);
            setAppointmentStatusGraph([completed, booked, pending, cancelled]);

            // Patient metrics
            const uniquePatientIds = new Set(appointments.map(a => a.patientId?._id).filter(id => id));
            setUniquePatients(uniquePatientIds.size);

            const patientCounts = appointments.reduce((acc, a) => {
                const patientId = a.patientId?._id;
                if (patientId) {
                    acc[patientId] = (acc[patientId] || 0) + 1;
                }
                return acc;
            }, {});

            const returning = Object.values(patientCounts).filter(c => c > 1).length;
            setReturningPatients(returning);

            const retentionRate = uniquePatientIds.size > 0
                ? (returning / uniquePatientIds.size) * 100
                : 0;
            setPatientRetentionRate(Math.round(retentionRate));

            // Patient growth
            const sortedAppointments = [...appointments].sort((a, b) => {
                const dateA = a.date || a.appointmentDate;
                const dateB = b.date || b.appointmentDate;
                return new Date(dateA) - new Date(dateB);
            });

            const growthData = timeframeData.dates.map(date => {
                return sortedAppointments.filter(a => {
                    const appointmentDate = a.date || a.appointmentDate?.split("T")[0];
                    return appointmentDate <= date;
                }).length;
            });
            setPatientGrowthGraph(growthData);

            // Fetch doctor ratings
            const reviewRes = await fetch(`${API_URL}/api/rating/doctor/${doctorId}`);
            const reviewData = await reviewRes.json();
            const reviews = reviewData.reviews || [];

            setReviewsCount(reviews.length);
            setRecentReviews(reviews.slice(0, 3));

            const ratings = reviews.map(r => Number(r.rating));
            const totalRating = ratings.reduce((sum, r) => sum + r, 0);
            const average = ratings.length > 0 ? totalRating / ratings.length : 0;
            setAvgRating(parseFloat(average.toFixed(1)));

            // Calculate rating percentage (out of 100)
            const ratingPercent = (average / 5) * 100;
            setRatingPercentage(Math.round(ratingPercent));

            const ratingCounts = [1, 2, 3, 4, 5].map(n => ratings.filter(r => r === n).length);
            setRatingsGraph(ratingCounts);

            const positiveReviews = ratings.filter(r => r >= 4).length;
            const satisfactionRate = reviews.length > 0 ? (positiveReviews / reviews.length) * 100 : 0;
            const completionRate = appointments.length > 0 ? completed / appointments.length : 0;

            // Performance score (60% rating, 20% completion, 20% satisfaction)
            const score = Math.round(
                (average / 5) * 60 +
                completionRate * 20 +
                (satisfactionRate / 100) * 20
            );
            setPerformanceScore(score);

            // Generate insights
            generateInsights({
                appointments,
                totalRevenue: totalRev,
                avgRating: average,
                satisfactionRate,
                completionRate,
                timeframeData,
                ratingPercent,
                uniquePatients: uniquePatientIds.size,
                returningPatients: returning
            });

            // Generate advice based on rating
            if (ratingPercent >= 90) {
                setAdvice("Outstanding Rating! Exceptional patient satisfaction. Patients highly recommend you.");
                setAdviceColor("#059669");
            } else if (ratingPercent >= 80) {
                setAdvice("Excellent Rating! Great patient feedback. Keep delivering quality care.");
                setAdviceColor("#3b82f6");
            } else if (ratingPercent >= 70) {
                setAdvice("Good Rating. Solid patient satisfaction. Focus on addressing feedback to improve.");
                setAdviceColor("#f59e0b");
            } else if (ratingPercent >= 60) {
                setAdvice("Average Rating. Room for improvement. Review patient complaints and enhance care quality.");
                setAdviceColor("#f97316");
            } else if (ratingPercent > 0) {
                setAdvice("Poor Rating! Immediate action needed. Patient satisfaction is critically low.");
                setAdviceColor("#ef4444");
            } else {
                setAdvice("No ratings yet. Encourage patients to provide feedback after appointments.");
                setAdviceColor("#64748b");
            }

        } catch (err) {
            console.error("Error fetching analytics:", err);
        } finally {
            setLoading(false);
        }
    };

    const generateInsights = (data) => {
        const insights = [];
        const { appointments, totalRevenue, avgRating, satisfactionRate, completionRate, timeframeData, ratingPercent, uniquePatients, returningPatients } = data;

        // Primary rating insight
        if (avgRating >= 4.5) {
            insights.push({
                type: "success",
                icon: "🏆",
                text: `Excellent ${avgRating}/5 star rating! You're in the top ${Math.round(ratingPercent)}% of doctors.`
            });
        } else if (avgRating >= 4.0) {
            insights.push({
                type: "success",
                icon: "⭐",
                text: `Great rating of ${avgRating}/5 stars. Keep up the quality care!`
            });
        } else if (avgRating >= 3.0 && avgRating > 0) {
            insights.push({
                type: "warning",
                icon: "📝",
                text: `Rating of ${avgRating}/5 stars. Review feedback to identify improvement areas.`
            });
        } else if (avgRating === 0) {
            insights.push({
                type: "info",
                icon: "📢",
                text: `No ratings yet. Encourage patients to leave reviews after their appointments.`
            });
        }

        // Rating distribution insight
        const poorRatings = ratingsGraph[0] + ratingsGraph[1];
        if (poorRatings > 0) {
            insights.push({
                type: "info",
                icon: "📊",
                text: `${poorRatings} patients gave low ratings (1-2 stars). Consider following up with them.`
            });
        }

        // Revenue insight
        insights.push({
            type: "success",
            icon: "💰",
            text: `Total revenue: ₹${totalRevenue.toLocaleString()} from ${appointments.length} appointments (₹${APPOINTMENT_FEE}/appointment)`
        });

        // Completion rate insight
        if (completionRate < 0.5) {
            insights.push({
                type: "warning",
                icon: "⚠️",
                text: `Low appointment completion rate (${Math.round(completionRate * 100)}%). Review no-show patterns.`
            });
        } else if (completionRate > 0.8) {
            insights.push({
                type: "success",
                icon: "✅",
                text: `Excellent completion rate of ${Math.round(completionRate * 100)}%! Patients are showing up.`
            });
        }

        // Patient loyalty insight
        if (uniquePatients > 0) {
            const returningRate = (returningPatients / uniquePatients) * 100;
            if (returningRate > 50) {
                insights.push({
                    type: "success",
                    icon: "🔄",
                    text: `Strong patient loyalty: ${Math.round(returningRate)}% returning patients (${returningPatients} out of ${uniquePatients})`
                });
            } else if (returningRate > 20) {
                insights.push({
                    type: "info",
                    icon: "👥",
                    text: `${Math.round(returningRate)}% of patients return for follow-ups. Good patient retention.`
                });
            }
        }

        // Weekly trend insight
        const recentAppointments = timeframeData.appointments.slice(-3);
        const trend = recentAppointments[2] > recentAppointments[1] ? "increasing" :
            recentAppointments[2] < recentAppointments[1] ? "decreasing" : "stable";

        if (trend !== "stable") {
            insights.push({
                type: trend === "increasing" ? "success" : "warning",
                icon: trend === "increasing" ? "📈" : "📉",
                text: `Appointments are ${trend} ${trend === "increasing" ? "📈" : "📉"} compared to previous period.`
            });
        }

        setInsights(insights);
    };

    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const stars = [];
        for (let i = 0; i < fullStars; i++) {
            stars.push(<FaStar key={`full-${i}`} style={{ color: "#f59e0b", fontSize: "14px" }} />);
        }
        if (hasHalfStar && rating > 0) {
            stars.push(<FaRegStarHalf key="half" style={{ color: "#f59e0b", fontSize: "14px" }} />);
        }
        const remaining = 5 - stars.length;
        for (let i = 0; i < remaining; i++) {
            stars.push(<FaRegStar key={`empty-${i}`} style={{ color: "#f59e0b", fontSize: "14px" }} />);
        }
        return stars;
    };

    if (loading) {
        return (
            <div style={styles.loadingContainer}>
                <div style={styles.loadingCard}>
                    <div style={styles.spinner} />
                    <h3 style={styles.loadingTitle}>Loading Analytics Dashboard</h3>
                    <p style={styles.loadingSubtitle}>Fetching doctor performance and rating data...</p>
                </div>
            </div>
        );
    }

    const getChartLabels = () => {
        if (timeframe === "week") {
            const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
            const today = new Date();
            const todayIndex = today.getDay();
            return [...Array(7)].map((_, i) => daysOfWeek[(todayIndex - 6 + i + 7) % 7]);
        } else if (timeframe === "month") {
            return appointmentsGraph.map((_, i) => `Day ${i + 1}`);
        } else {
            const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const today = new Date();
            return [...Array(12)].map((_, i) => {
                const monthIndex = (today.getMonth() - 11 + i + 12) % 12;
                return months[monthIndex];
            });
        }
    };

    const appointmentsChartData = {
        labels: getChartLabels(),
        datasets: [{
            label: "Appointments",
            data: appointmentsGraph,
            backgroundColor: "rgba(59, 130, 246, 0.7)",
            borderColor: "#3b82f6",
            borderWidth: 1,
            borderRadius: 6,
            barPercentage: 0.7,
        }]
    };

    const revenueChartData = {
        labels: getChartLabels(),
        datasets: [{
            label: "Revenue (₹)",
            data: revenueGraph,
            backgroundColor: "rgba(16, 185, 129, 0.7)",
            borderColor: "#10b981",
            borderWidth: 1,
            borderRadius: 6,
            barPercentage: 0.7,
        }]
    };

    const ratingsChartData = {
        labels: ["1 Star", "2 Stars", "3 Stars", "4 Stars", "5 Stars"],
        datasets: [{
            label: "Number of Reviews",
            data: ratingsGraph,
            backgroundColor: [
                "rgba(239, 68, 68, 0.7)",
                "rgba(249, 115, 22, 0.7)",
                "rgba(245, 158, 11, 0.7)",
                "rgba(59, 130, 246, 0.7)",
                "rgba(16, 185, 129, 0.7)"
            ],
            borderWidth: 0,
            borderRadius: 6,
        }]
    };

    const statusChartData = {
        labels: ["Completed", "Booked", "Pending", "Cancelled"],
        datasets: [{
            data: appointmentStatusGraph,
            backgroundColor: [
                "rgba(16, 185, 129, 0.7)",
                "rgba(59, 130, 246, 0.7)",
                "rgba(245, 158, 11, 0.7)",
                "rgba(239, 68, 68, 0.7)"
            ],
            borderWidth: 0,
        }]
    };

    const revenueStatusData = {
        labels: ["Collected", "Pending"],
        datasets: [{
            data: [collectedRevenue, pendingRevenue],
            backgroundColor: [
                "rgba(16, 185, 129, 0.7)",
                "rgba(245, 158, 11, 0.7)"
            ],
            borderWidth: 0,
        }]
    };

    const patientGrowthData = {
        labels: getChartLabels(),
        datasets: [{
            label: "Total Patients",
            data: patientGrowthGraph,
            borderColor: "#8b5cf6",
            backgroundColor: "rgba(139, 92, 246, 0.05)",
            fill: true,
            tension: 0.4,
            pointRadius: 2,
            pointBackgroundColor: "#8b5cf6",
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: "#1e293b",
                titleFont: { size: 12, weight: '500' },
                bodyFont: { size: 11 },
                padding: 8,
                cornerRadius: 6,
                callbacks: {
                    label: (context) => {
                        let label = context.dataset.label || '';
                        if (label) label += ': ';
                        if (context.parsed.y !== null) {
                            if (context.dataset.label?.includes('Revenue')) {
                                label += '₹' + context.parsed.y.toLocaleString();
                            } else {
                                label += context.parsed.y;
                            }
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: "rgba(0,0,0,0.04)", drawBorder: false },
                ticks: { color: "#64748b", font: { size: 11 } }
            },
            x: {
                grid: { display: false },
                ticks: { color: "#64748b", font: { size: 11 } }
            }
        }
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { color: "#475569", font: { size: 11, weight: '500' }, boxWidth: 10, padding: 12 }
            },
            tooltip: {
                backgroundColor: "#1e293b",
                bodyFont: { size: 11 },
                callbacks: {
                    label: (context) => {
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = total > 0 ? ((context.raw / total) * 100).toFixed(1) : 0;
                        let value = context.raw;
                        if (context.dataset.label?.includes('Revenue') || context.label === "Collected" || context.label === "Pending") {
                            value = '₹' + value.toLocaleString();
                        }
                        return `${context.label}: ${value} (${percentage}%)`;
                    }
                }
            }
        },
        cutout: "65%",
    };

    return (
        <div style={styles.container}>
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                @keyframes modalFade {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
            `}</style>

            <div style={styles.header}>
                <div style={styles.headerContent}>
                    <button onClick={() => navigate(-1)} style={styles.backButton}>
                        <FaArrowLeft size={14} /> Back to Dashboard
                    </button>
                    <div style={styles.headerActions}>
                        <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)} style={styles.timeframeSelect}>
                            <option value="week">Last 7 Days</option>
                            <option value="month">Last 30 Days</option>
                            <option value="year">Last 12 Months</option>
                        </select>
                        <button style={styles.exportButton}>
                            <FaDownload size={14} /> Export Report
                        </button>
                    </div>
                </div>
            </div>

            {/* Hero Rating Card - Centered */}
            <div style={styles.heroRatingCard}>
                <div style={styles.ratingMain}>
                    <div style={styles.ratingScoreContainer}>
                        <div style={styles.ratingCircle}>
                            <span style={styles.ratingNumber}>
                                {avgRating > 0 ? avgRating.toFixed(1) : "0.0"}
                            </span>
                            <span style={styles.ratingMax}>/5</span>
                        </div>
                        {avgRating > 0 && (
                            <div style={styles.ratingPercentageBadge}>
                                <FaPercent size={12} />
                                <span>{ratingPercentage}%</span>
                            </div>
                        )}
                    </div>
                    <div style={styles.ratingDetails}>
                        <h2 style={styles.ratingTitle}>Doctor Performance Rating</h2>
                        <div style={styles.starsContainer}>
                            {renderStars(avgRating)}
                            <span style={styles.reviewCount}>
                                ({reviewsCount} {reviewsCount === 1 ? 'review' : 'reviews'})
                            </span>
                        </div>
                        <p style={styles.ratingDescription}>
                            Based on patient feedback and satisfaction scores
                        </p>
                        {avgRating > 0 && (
                            <>
                                <div style={styles.ratingBar}>
                                    <div style={{ ...styles.ratingFill, width: `${ratingPercentage}%` }} />
                                </div>
                                <span style={styles.ratingPercentageText}>
                                    {ratingPercentage}% Satisfaction Score
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Profile Card */}
            <div style={styles.profileCard}>
                <div style={styles.profileLeft}>
                    <img
                        src={doctorInfo?.profilePic ? `${API_URL}/${doctorInfo.profilePic}` : `https://ui-avatars.com/api/?name=${doctorInfo?.name || 'Doctor'}&background=3b82f6&color=fff&size=80&bold=true`}
                        alt={doctorInfo?.name}
                        style={styles.profileImage}
                    />
                    <div>
                        <h1 style={styles.doctorName}>{doctorInfo?.name || "Doctor's Analytics"}</h1>
                        <p style={styles.doctorSpecialization}>{doctorInfo?.specialization || "Medical Professional"}</p>
                        <div style={styles.badgeContainer}>
                            <span style={styles.badge}><FaBriefcase size={12} /> {doctorInfo?.experienceYears || 0} years exp.</span>
                            <span style={styles.badge}><FaUserFriends size={12} /> {uniquePatients} patients</span>
                            <span style={styles.badge}><FaPercent size={12} /> {patientRetentionRate}% retention</span>
                        </div>
                    </div>
                </div>
                <div style={styles.performanceScore}>
                    <div style={styles.scoreCircle}>
                        <span style={styles.scoreNumber}>{performanceScore}</span>
                        <span style={styles.scoreLabel}>Overall</span>
                    </div>
                </div>
            </div>

            {/* Key Metrics Grid */}
            <div style={styles.metricsGrid}>
                <div style={styles.metricCard}>
                    <div style={{ ...styles.metricIcon, background: "#3b82f6" }}>
                        <FaCalendarCheck size={22} />
                    </div>
                    <div style={styles.metricContent}>
                        <span style={styles.metricLabel}>Total Appointments</span>
                        <span style={styles.metricValue}>{appointmentsCount}</span>
                        <span style={styles.metricTrend}>{completedAppointments} completed • {bookedAppointments} booked</span>
                    </div>
                </div>

                <div style={styles.metricCard}>
                    <div style={{ ...styles.metricIcon, background: "#10b981" }}>
                        <FaMoneyBillWave size={22} />
                    </div>
                    <div style={styles.metricContent}>
                        <span style={styles.metricLabel}>Total Revenue</span>
                        <span style={styles.metricValue}>₹{totalRevenue.toLocaleString()}</span>
                        <span style={styles.metricTrend}>Collected: ₹{collectedRevenue.toLocaleString()}</span>
                    </div>
                </div>

                <div style={styles.metricCard}>
                    <div style={{ ...styles.metricIcon, background: "#8b5cf6" }}>
                        <FaStar size={22} />
                    </div>
                    <div style={styles.metricContent}>
                        <span style={styles.metricLabel}>Avg. Revenue/Appt</span>
                        <span style={styles.metricValue}>₹{avgRevenuePerAppointment}</span>
                        <span style={styles.metricTrend}>Fixed fee per appointment</span>
                    </div>
                </div>
            </div>

            {/* Block/Unblock Card */}
            <div style={styles.blockCard}>
                <div style={styles.blockCardHeader}>
                    <div style={styles.blockCardIcon}>
                        {doctorInfo?.attendanceBlocked ? <FaLock size={18} /> : <FaUnlockAlt size={18} />}
                    </div>
                    <div>
                        <h3 style={styles.blockCardTitle}>Account Access Control</h3>
                        <p style={styles.blockCardDesc}>
                            {doctorInfo?.attendanceBlocked
                                ? "This doctor is currently blocked from attending appointments"
                                : "This doctor can accept and attend appointments"}
                        </p>
                    </div>
                </div>
                <div style={styles.blockCardStatus}>
                    <div style={{
                        ...styles.statusBadge,
                        backgroundColor: doctorInfo?.attendanceBlocked ? "#fee2e2" : "#e0f2fe",
                        color: doctorInfo?.attendanceBlocked ? "#dc2626" : "#0284c7"
                    }}>
                        {doctorInfo?.attendanceBlocked ? (
                            <><FaBan size={12} /> Blocked</>
                        ) : (
                            <><FaCheckCircle size={12} /> Active</>
                        )}
                    </div>
                    <button
                        onClick={() => setShowBlockModal(true)}
                        style={{
                            ...styles.blockButton,
                            backgroundColor: doctorInfo?.attendanceBlocked ? "#10b981" : "#ef4444"
                        }}
                    >
                        {doctorInfo?.attendanceBlocked ? (
                            <><FaUnlockAlt size={14} /> Unblock Doctor</>
                        ) : (
                            <><FaBan size={14} /> Block Doctor</>
                        )}
                    </button>
                </div>
                {doctorInfo?.attendanceBlockReason && doctorInfo?.attendanceBlocked && (
                    <div style={styles.blockReasonDisplay}>
                        <strong>Reason:</strong> {doctorInfo.attendanceBlockReason}
                    </div>
                )}
            </div>

            {/* Recent Reviews Section */}
            {recentReviews.length > 0 && (
                <div style={styles.reviewsSection}>
                    <h3 style={styles.reviewsTitle}>
                        <FaQuoteLeft size={14} /> Recent Patient Feedback
                    </h3>
                    <div style={styles.reviewsGrid}>
                        {recentReviews.map((review, idx) => (
                            <div key={idx} style={styles.reviewCard}>
                                <div style={styles.reviewHeader}>
                                    <div style={styles.reviewStars}>
                                        {renderStars(review.rating)}
                                    </div>
                                    <span style={styles.reviewDate}>
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <p style={styles.reviewComment}>{review.review || review.comment || "No comment provided"}</p>
                                <div style={styles.reviewPatient}>
                                    <FaUserMd size={12} />
                                    <span>{review.userId?.fullName || review.patientName || "Anonymous Patient"}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Insights Banner */}
            {insights.length > 0 && (
                <div style={styles.insightsBanner}>
                    <div style={styles.insightsIcon}>🎯</div>
                    <div style={styles.insightsContent}>
                        <h4 style={styles.insightsTitle}>AI Performance Insights</h4>
                        <div style={styles.insightsList}>
                            {insights.slice(0, 5).map((insight, index) => (
                                <div key={index} style={{
                                    ...styles.insightItem,
                                    background: insight.type === "success" ? "rgba(16, 185, 129, 0.08)" :
                                        insight.type === "warning" ? "rgba(245, 158, 11, 0.08)" :
                                            insight.type === "danger" ? "rgba(239, 68, 68, 0.08)" : "rgba(59, 130, 246, 0.08)"
                                }}>
                                    <span style={styles.insightIcon}>{insight.icon}</span>
                                    <span style={styles.insightText}>{insight.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Charts Grid */}
            <div style={styles.chartsGrid}>
                <div style={styles.chartCard}>
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}><FaChartLine size={14} style={{ marginRight: "8px", color: "#3b82f6" }} /> Appointment Trends</h3>
                    </div>
                    <div style={styles.chartContainer}>
                        <Bar data={appointmentsChartData} options={chartOptions} />
                    </div>
                </div>

                <div style={styles.chartCard}>
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}><FaMoneyBillWave size={14} style={{ marginRight: "8px", color: "#10b981" }} /> Revenue Trends (₹)</h3>
                    </div>
                    <div style={styles.chartContainer}>
                        <Bar data={revenueChartData} options={chartOptions} />
                    </div>
                </div>

                <div style={styles.chartCard}>
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}><FaStar size={14} style={{ marginRight: "8px", color: "#f59e0b" }} /> Rating Distribution</h3>
                    </div>
                    <div style={{ height: "220px", padding: "10px" }}>
                        <Bar data={ratingsChartData} options={{
                            ...chartOptions,
                            scales: {
                                ...chartOptions.scales,
                                y: { ...chartOptions.scales.y, beginAtZero: true, title: { display: true, text: "Number of Reviews", font: { size: 10 } } }
                            }
                        }} />
                    </div>
                </div>

                <div style={styles.chartCard}>
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}><MdPendingActions size={14} style={{ marginRight: "8px", color: "#f59e0b" }} /> Appointment Status</h3>
                    </div>
                    <div style={{ height: "220px", padding: "10px" }}>
                        <Doughnut data={statusChartData} options={doughnutOptions} />
                    </div>
                </div>

                <div style={styles.chartCard}>
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}><FaUserFriends size={14} style={{ marginRight: "8px", color: "#8b5cf6" }} /> Patient Growth</h3>
                    </div>
                    <div style={styles.chartContainer}>
                        <Line data={patientGrowthData} options={{
                            ...chartOptions,
                            scales: { ...chartOptions.scales, y: { ...chartOptions.scales.y, beginAtZero: true } }
                        }} />
                    </div>
                </div>

                <div style={styles.chartCard}>
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}><FaCreditCard size={14} style={{ marginRight: "8px", color: "#10b981" }} /> Revenue Collection Status</h3>
                    </div>
                    <div style={{ height: "220px", padding: "10px" }}>
                        <Doughnut data={revenueStatusData} options={doughnutOptions} />
                    </div>
                </div>
            </div>

            {/* Advice Banner */}
            {advice && (
                <div style={{ ...styles.adviceBanner, backgroundColor: adviceColor }}>
                    <div style={styles.adviceIcon}>{ratingPercentage >= 80 ? "🏆" : ratingPercentage >= 60 ? "📈" : ratingPercentage > 0 ? "⚠️" : "📢"}</div>
                    <div style={styles.adviceText}>{advice}</div>
                </div>
            )}

            <div style={styles.footer}>
                <span>Last Updated: {new Date().toLocaleString()}</span>
                <span>Doctor ID: {doctorId}</span>
            </div>

            {/* Block Modal */}
            {showBlockModal && (
                <div style={styles.modalOverlay} onClick={() => setShowBlockModal(false)}>
                    <div style={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
                        <div style={styles.modalHeader}>
                            <div style={styles.modalIcon}>
                                {doctorInfo?.attendanceBlocked ? <FaUnlockAlt size={24} /> : <FaBan size={24} />}
                            </div>
                            <h3 style={styles.modalTitle}>
                                {doctorInfo?.attendanceBlocked ? "Unblock Doctor" : "Block Doctor"}
                            </h3>
                            <button style={styles.modalClose} onClick={() => {
                                setShowBlockModal(false);
                                setBlockReason("");
                            }}>×</button>
                        </div>
                        <div style={styles.modalBody}>
                            <p style={styles.modalText}>
                                {doctorInfo?.attendanceBlocked
                                    ? "Are you sure you want to unblock this doctor? They will be able to accept and attend appointments again."
                                    : "Please provide a reason for blocking this doctor. This will prevent them from accepting new appointments."}
                            </p>
                            {!doctorInfo?.attendanceBlocked && (
                                <div style={styles.modalInputGroup}>
                                    <label style={styles.modalLabel}>Block Reason *</label>
                                    <textarea
                                        style={styles.modalTextarea}
                                        placeholder="Enter detailed reason for blocking this doctor..."
                                        value={blockReason}
                                        onChange={(e) => setBlockReason(e.target.value)}
                                        rows={3}
                                    />
                                </div>
                            )}
                        </div>
                        <div style={styles.modalFooter}>
                            <button
                                style={styles.modalCancelBtn}
                                onClick={() => {
                                    setShowBlockModal(false);
                                    setBlockReason("");
                                }}
                            >
                                Cancel
                            </button>
                            <button
                                style={{
                                    ...styles.modalConfirmBtn,
                                    backgroundColor: doctorInfo?.attendanceBlocked ? "#10b981" : "#ef4444",
                                    opacity: (!doctorInfo?.attendanceBlocked && !blockReason.trim()) ? 0.6 : 1,
                                    cursor: (!doctorInfo?.attendanceBlocked && !blockReason.trim()) ? "not-allowed" : "pointer"
                                }}
                                onClick={handleBlockToggle}
                                disabled={blockLoading || (!doctorInfo?.attendanceBlocked && !blockReason.trim())}
                            >
                                {blockLoading ? "Processing..." : (doctorInfo?.attendanceBlocked ? "Yes, Unblock" : "Yes, Block")}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "24px 32px",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    header: {
        background: "white",
        borderRadius: "16px",
        padding: "12px 24px",
        marginBottom: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)",
    },
    headerContent: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "16px",
    },
    backButton: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 16px",
        background: "white",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        fontSize: "0.85rem",
        fontWeight: "500",
        color: "#475569",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    headerActions: {
        display: "flex",
        gap: "12px",
    },
    timeframeSelect: {
        padding: "8px 16px",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        fontSize: "0.85rem",
        fontWeight: "500",
        color: "#1e293b",
        background: "white",
        cursor: "pointer",
        outline: "none",
    },
    exportButton: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 16px",
        background: "white",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        fontSize: "0.85rem",
        fontWeight: "500",
        color: "#475569",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    heroRatingCard: {
        background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
        borderRadius: "24px",
        padding: "32px",
        marginBottom: "24px",
        boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.02)",
    },
    ratingMain: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "40px",
        flexWrap: "wrap",
    },
    ratingScoreContainer: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        minWidth: "160px",
    },
    ratingCircle: {
        width: "140px",
        height: "140px",
        borderRadius: "70px",
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "4px",
        border: "2px solid rgba(255,255,255,0.2)",
        boxShadow: "0 0 30px rgba(245, 158, 11, 0.3)",
        margin: "0 auto",
    },
    ratingNumber: {
        fontSize: "3.5rem",
        fontWeight: "700",
        color: "#f59e0b",
        lineHeight: "1",
    },
    ratingMax: {
        fontSize: "1.2rem",
        color: "#94a3b8",
        fontWeight: "500",
    },
    ratingPercentageBadge: {
        background: "#f59e0b",
        padding: "4px 12px",
        borderRadius: "30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        fontSize: "0.8rem",
        fontWeight: "600",
        color: "#0f172a",
    },
    ratingDetails: {
        flex: 1,
        textAlign: "left",
    },
    ratingTitle: {
        fontSize: "1.5rem",
        fontWeight: "600",
        color: "white",
        margin: "0 0 12px 0",
    },
    starsContainer: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "12px",
    },
    reviewCount: {
        fontSize: "0.85rem",
        color: "#94a3b8",
    },
    ratingDescription: {
        fontSize: "0.85rem",
        color: "#cbd5e1",
        marginBottom: "20px",
    },
    ratingBar: {
        width: "100%",
        height: "8px",
        background: "rgba(255,255,255,0.2)",
        borderRadius: "4px",
        overflow: "hidden",
        marginBottom: "8px",
    },
    ratingFill: {
        height: "100%",
        background: "linear-gradient(90deg, #f59e0b, #fbbf24)",
        borderRadius: "4px",
        transition: "width 0.5s ease",
    },
    ratingPercentageText: {
        fontSize: "0.8rem",
        color: "#94a3b8",
        fontWeight: "500",
    },
    profileCard: {
        background: "white",
        borderRadius: "20px",
        padding: "20px 28px",
        marginBottom: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "20px",
    },
    profileLeft: {
        display: "flex",
        gap: "20px",
        alignItems: "center",
        flexWrap: "wrap",
    },
    profileImage: {
        width: "70px",
        height: "70px",
        borderRadius: "35px",
        objectFit: "cover",
        border: "2px solid #e2e8f0",
    },
    doctorName: {
        margin: "0 0 4px 0",
        fontSize: "1.3rem",
        color: "#0f172a",
        fontWeight: "600",
    },
    doctorSpecialization: {
        margin: "0 0 10px 0",
        fontSize: "0.85rem",
        color: "#64748b",
    },
    badgeContainer: {
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
    },
    badge: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "4px 10px",
        background: "#f8fafc",
        borderRadius: "20px",
        fontSize: "0.75rem",
        color: "#475569",
        border: "1px solid #e2e8f0",
    },
    performanceScore: {
        textAlign: "center",
    },
    scoreCircle: {
        width: "70px",
        height: "70px",
        borderRadius: "35px",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
    },
    scoreNumber: {
        fontSize: "1.3rem",
        fontWeight: "700",
        lineHeight: "1.2",
    },
    scoreLabel: {
        fontSize: "0.6rem",
        opacity: "0.9",
    },
    metricsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "20px",
        marginBottom: "24px",
    },
    metricCard: {
        background: "white",
        borderRadius: "16px",
        padding: "18px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
    },
    metricIcon: {
        width: "44px",
        height: "44px",
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
    },
    metricContent: {
        flex: 1,
    },
    metricLabel: {
        display: "block",
        fontSize: "0.75rem",
        color: "#64748b",
        marginBottom: "4px",
        letterSpacing: "0.3px",
    },
    metricValue: {
        display: "block",
        fontSize: "1.4rem",
        fontWeight: "600",
        color: "#0f172a",
        lineHeight: "1.2",
    },
    metricTrend: {
        display: "block",
        fontSize: "0.65rem",
        color: "#94a3b8",
        marginTop: "4px",
    },
    blockCard: {
        background: "white",
        borderRadius: "20px",
        padding: "20px 24px",
        marginBottom: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "16px",
        border: "1px solid #e2e8f0",
    },
    blockCardHeader: {
        display: "flex",
        alignItems: "center",
        gap: "14px",
    },
    blockCardIcon: {
        width: "44px",
        height: "44px",
        borderRadius: "12px",
        background: "#f1f5f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#475569",
    },
    blockCardTitle: {
        margin: "0 0 2px 0",
        fontSize: "0.95rem",
        fontWeight: "600",
        color: "#0f172a",
    },
    blockCardDesc: {
        margin: 0,
        fontSize: "0.75rem",
        color: "#64748b",
    },
    blockCardStatus: {
        display: "flex",
        alignItems: "center",
        gap: "16px",
    },
    statusBadge: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "6px 12px",
        borderRadius: "30px",
        fontSize: "0.75rem",
        fontWeight: "600",
    },
    blockButton: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 20px",
        border: "none",
        borderRadius: "10px",
        color: "white",
        fontWeight: "600",
        fontSize: "0.8rem",
        cursor: "pointer",
        transition: "all 0.2s",
    },
    blockReasonDisplay: {
        width: "100%",
        marginTop: "12px",
        paddingTop: "12px",
        borderTop: "1px solid #e2e8f0",
        fontSize: "0.75rem",
        color: "#64748b",
    },
    reviewsSection: {
        background: "white",
        borderRadius: "20px",
        padding: "20px",
        marginBottom: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    },
    reviewsTitle: {
        fontSize: "0.9rem",
        fontWeight: "600",
        color: "#1e293b",
        margin: "0 0 16px 0",
        display: "flex",
        alignItems: "center",
        gap: "8px",
    },
    reviewsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "16px",
    },
    reviewCard: {
        background: "#f8fafc",
        borderRadius: "14px",
        padding: "16px",
        border: "1px solid #e2e8f0",
    },
    reviewHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "12px",
    },
    reviewStars: {
        display: "flex",
        gap: "2px",
    },
    reviewDate: {
        fontSize: "0.7rem",
        color: "#94a3b8",
    },
    reviewComment: {
        fontSize: "0.85rem",
        color: "#334155",
        margin: "0 0 12px 0",
        lineHeight: "1.4",
    },
    reviewPatient: {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "0.7rem",
        color: "#64748b",
    },
    insightsBanner: {
        background: "white",
        borderRadius: "16px",
        padding: "18px",
        marginBottom: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        display: "flex",
        gap: "14px",
        alignItems: "flex-start",
    },
    insightsIcon: {
        fontSize: "1.6rem",
    },
    insightsContent: {
        flex: 1,
    },
    insightsTitle: {
        margin: "0 0 10px 0",
        fontSize: "0.85rem",
        color: "#1e293b",
        fontWeight: "600",
        letterSpacing: "0.3px",
    },
    insightsList: {
        display: "flex",
        flexDirection: "column",
        gap: "6px",
    },
    insightItem: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "6px 10px",
        borderRadius: "8px",
    },
    insightIcon: {
        fontSize: "0.9rem",
    },
    insightText: {
        fontSize: "0.8rem",
        color: "#334155",
    },
    chartsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "24px",
        marginBottom: "24px",
    },
    chartCard: {
        background: "white",
        borderRadius: "20px",
        padding: "18px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    },
    chartHeader: {
        marginBottom: "14px",
        paddingBottom: "6px",
        borderBottom: "1px solid #f1f5f9",
    },
    chartTitle: {
        margin: 0,
        fontSize: "0.85rem",
        fontWeight: "600",
        color: "#334155",
        display: "flex",
        alignItems: "center",
    },
    chartContainer: {
        height: "220px",
    },
    adviceBanner: {
        padding: "12px 18px",
        borderRadius: "12px",
        color: "white",
        fontSize: "0.85rem",
        fontWeight: "500",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        marginBottom: "24px",
    },
    adviceIcon: {
        fontSize: "1.3rem",
    },
    adviceText: {
        flex: 1,
    },
    footer: {
        textAlign: "center",
        padding: "14px 0",
        color: "#94a3b8",
        fontSize: "0.7rem",
        display: "flex",
        justifyContent: "space-between",
        borderTop: "1px solid #e2e8f0",
    },
    loadingContainer: {
        minHeight: "100vh",
        background: "#f1f5f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    loadingCard: {
        background: "white",
        padding: "28px",
        borderRadius: "20px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        textAlign: "center",
    },
    spinner: {
        width: "36px",
        height: "36px",
        border: "3px solid #e2e8f0",
        borderTop: "3px solid #3b82f6",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        margin: "0 auto 14px",
    },
    loadingTitle: {
        color: "#1e293b",
        margin: "0 0 6px 0",
        fontSize: "0.95rem",
        fontWeight: "600",
    },
    loadingSubtitle: {
        color: "#64748b",
        margin: 0,
        fontSize: "0.8rem",
    },
    modalOverlay: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
    },
    modalContainer: {
        background: "white",
        borderRadius: "24px",
        width: "90%",
        maxWidth: "480px",
        animation: "modalFade 0.2s ease",
        boxShadow: "0 20px 35px -10px rgba(0,0,0,0.2)",
    },
    modalHeader: {
        padding: "20px 24px",
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        position: "relative",
    },
    modalIcon: {
        width: "48px",
        height: "48px",
        borderRadius: "24px",
        background: "#f1f5f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#475569",
    },
    modalTitle: {
        margin: 0,
        fontSize: "1.2rem",
        fontWeight: "600",
        color: "#0f172a",
    },
    modalClose: {
        position: "absolute",
        right: "20px",
        top: "20px",
        background: "none",
        border: "none",
        fontSize: "28px",
        cursor: "pointer",
        color: "#94a3b8",
        lineHeight: 1,
    },
    modalBody: {
        padding: "24px",
    },
    modalText: {
        margin: "0 0 16px 0",
        fontSize: "0.9rem",
        color: "#475569",
        lineHeight: "1.5",
    },
    modalInputGroup: {
        marginTop: "16px",
    },
    modalLabel: {
        display: "block",
        fontSize: "0.8rem",
        fontWeight: "600",
        color: "#334155",
        marginBottom: "8px",
    },
    modalTextarea: {
        width: "100%",
        padding: "10px 12px",
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        fontSize: "0.85rem",
        fontFamily: "inherit",
        resize: "vertical",
        outline: "none",
        transition: "border-color 0.2s",
    },
    modalFooter: {
        padding: "16px 24px",
        borderTop: "1px solid #e2e8f0",
        display: "flex",
        justifyContent: "flex-end",
        gap: "12px",
    },
    modalCancelBtn: {
        padding: "8px 20px",
        background: "white",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        fontSize: "0.85rem",
        fontWeight: "500",
        color: "#64748b",
        cursor: "pointer",
    },
    modalConfirmBtn: {
        padding: "8px 24px",
        border: "none",
        borderRadius: "10px",
        fontSize: "0.85rem",
        fontWeight: "600",
        color: "white",
        cursor: "pointer",
    },
};

export default DoctorAnalytics;