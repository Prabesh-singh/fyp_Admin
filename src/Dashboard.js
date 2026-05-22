// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import { Line, Bar } from "react-chartjs-2";
// // import { useNavigate } from "react-router-dom";
// // import {
// //     Chart as ChartJS,
// //     CategoryScale,
// //     LinearScale,
// //     PointElement,
// //     LineElement,
// //     BarElement,
// //     Title,
// //     Tooltip,
// //     Legend,
// //     Filler
// // } from "chart.js";

// // ChartJS.register(
// //     CategoryScale,
// //     LinearScale,
// //     PointElement,
// //     LineElement,
// //     BarElement,
// //     Title,
// //     Tooltip,
// //     Legend,
// //     Filler
// // );

// // function Dashboard() {
// //     const navigate = useNavigate();
// //     const [loading, setLoading] = useState(true);
// //     const [stats, setStats] = useState({
// //         totalUsers: 0,
// //         activeUsers: 0,
// //         totalDoctors: 0,
// //         totalAppointments: 0,
// //         totalRevenue: 0,
// //         appointmentsData: {},
// //         revenueData: {}
// //     });

// //     useEffect(() => {
// //         const fetchDashboardData = async () => {
// //             setLoading(true);
// //             try {
// //                 // Fetch all data in parallel
// //                 const [usersRes, doctorsRes, appointmentsRes] = await Promise.all([
// //                     axios.get("http://192.168.254.27:8000/api/auth/users").catch(err => ({ data: { success: false, users: [] } })),
// //                     axios.get("http://192.168.254.27:8000/api/doctor/").catch(err => ({ data: [] })),
// //                     axios.get("http://192.168.254.27:8000/api/appointments").catch(err => ({ data: { appointments: [] } }))
// //                 ]);

// //                 const users = usersRes.data.success ? usersRes.data.users : [];
// //                 const doctors = doctorsRes.data || [];
// //                 const appointments = appointmentsRes.data.appointments || [];

// //                 // Calculate revenue and active users
// //                 const revenue = appointments.reduce((acc, curr) => acc + (curr.payment?.amount || 0), 0);
// //                 const uniqueUsers = new Set(appointments.map(a => a.userId?._id).filter(Boolean));

// //                 // Process weekly data
// //                 const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// //                 const appointmentsPerDay = {};
// //                 const revenuePerDay = {};

// //                 appointments.forEach(a => {
// //                     if (a.scheduledAt) {
// //                         const day = new Date(a.scheduledAt).toLocaleDateString("en-US", { weekday: "short" });
// //                         appointmentsPerDay[day] = (appointmentsPerDay[day] || 0) + 1;
// //                         revenuePerDay[day] = (revenuePerDay[day] || 0) + (a.payment?.amount || 0);
// //                     }
// //                 });

// //                 // Fill missing days with zero
// //                 const filledAppointments = {};
// //                 const filledRevenue = {};
// //                 weekDays.forEach(day => {
// //                     filledAppointments[day] = appointmentsPerDay[day] || 0;
// //                     filledRevenue[day] = revenuePerDay[day] || 0;
// //                 });

// //                 setStats({
// //                     totalUsers: users.length,
// //                     activeUsers: uniqueUsers.size,
// //                     totalDoctors: doctors.length,
// //                     totalAppointments: appointments.length,
// //                     totalRevenue: revenue,
// //                     appointmentsData: filledAppointments,
// //                     revenueData: filledRevenue
// //                 });
// //             } catch (error) {
// //                 console.error("Error fetching dashboard data:", error);
// //             } finally {
// //                 setLoading(false);
// //             }
// //         };

// //         fetchDashboardData();
// //     }, []);

// //     // Chart configurations with better labels
// //     const appointmentsChart = {
// //         labels: Object.keys(stats.appointmentsData),
// //         datasets: [
// //             {
// //                 label: "Number of Appointments",
// //                 data: Object.values(stats.appointmentsData),
// //                 borderColor: "rgb(53, 162, 235)",
// //                 backgroundColor: "rgba(53, 162, 235, 0.5)",
// //                 tension: 0.4,
// //                 fill: true,
// //             },
// //         ],
// //     };

// //     const revenueChart = {
// //         labels: Object.keys(stats.revenueData),
// //         datasets: [
// //             {
// //                 label: "Revenue ($)",
// //                 data: Object.values(stats.revenueData),
// //                 borderColor: "rgb(255, 99, 132)",
// //                 backgroundColor: "rgba(255, 99, 132, 0.5)",
// //                 tension: 0.4,
// //                 fill: true,
// //             },
// //         ],
// //     };

// //     const chartOptions = {
// //         responsive: true,
// //         maintainAspectRatio: false,
// //         plugins: {
// //             legend: {
// //                 position: "top",
// //                 labels: {
// //                     font: {
// //                         size: 12,
// //                         weight: "bold"
// //                     }
// //                 }
// //             },
// //             title: {
// //                 display: false
// //             },
// //             tooltip: {
// //                 backgroundColor: "rgba(0,0,0,0.8)",
// //                 titleFont: { size: 14 },
// //                 bodyFont: { size: 13 },
// //                 padding: 10,
// //                 cornerRadius: 8
// //             }
// //         },
// //         scales: {
// //             y: {
// //                 beginAtZero: true,
// //                 grid: {
// //                     color: "rgba(0,0,0,0.05)"
// //                 }
// //             },
// //             x: {
// //                 grid: {
// //                     display: false
// //                 }
// //             }
// //         }
// //     };

// //     const Card = ({ title, value, icon, color, subtitle }) => (
// //         <div style={{
// //             flex: "1 1 200px",
// //             margin: "12px",
// //             padding: "24px",
// //             borderRadius: "16px",
// //             background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
// //             color: "#fff",
// //             boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
// //             transition: "transform 0.3s ease, box-shadow 0.3s ease",
// //             cursor: "pointer",
// //             position: "relative",
// //             overflow: "hidden"
// //         }}
// //             onMouseEnter={(e) => {
// //                 e.currentTarget.style.transform = "translateY(-5px)";
// //                 e.currentTarget.style.boxShadow = "0 15px 30px rgba(0,0,0,0.15)";
// //             }}
// //             onMouseLeave={(e) => {
// //                 e.currentTarget.style.transform = "translateY(0)";
// //                 e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
// //             }}
// //         >
// //             <div style={{ position: "relative", zIndex: 1 }}>
// //                 <div style={{ fontSize: "2.5rem", marginBottom: "10px" }}>{icon}</div>
// //                 <h3 style={{ margin: "0 0 8px 0", fontSize: "1rem", opacity: "0.9", fontWeight: "500" }}>{title}</h3>
// //                 <h2 style={{ margin: "0 0 4px 0", fontSize: "2rem", fontWeight: "700" }}>{value}</h2>
// //                 {subtitle && <p style={{ margin: "0", fontSize: "0.85rem", opacity: "0.8" }}>{subtitle}</p>}
// //             </div>
// //             <div style={{
// //                 position: "absolute",
// //                 top: "-20%",
// //                 right: "-10%",
// //                 fontSize: "8rem",
// //                 opacity: "0.1",
// //                 transform: "rotate(15deg)",
// //                 pointerEvents: "none"
// //             }}>
// //                 {icon}
// //             </div>
// //         </div>
// //     );

// //     if (loading) {
// //         return (
// //             <div style={{
// //                 display: "flex",
// //                 justifyContent: "center",
// //                 alignItems: "center",
// //                 height: "100vh",
// //                 background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
// //             }}>
// //                 <div style={{
// //                     padding: "40px",
// //                     background: "white",
// //                     borderRadius: "20px",
// //                     boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
// //                     textAlign: "center"
// //                 }}>
// //                     <div style={{
// //                         width: "50px",
// //                         height: "50px",
// //                         border: "5px solid #f3f3f3",
// //                         borderTop: "5px solid #3498db",
// //                         borderRadius: "50%",
// //                         animation: "spin 1s linear infinite",
// //                         margin: "0 auto 20px"
// //                     }} />
// //                     <style>{`
// //                         @keyframes spin {
// //                             0% { transform: rotate(0deg); }
// //                             100% { transform: rotate(360deg); }
// //                         }
// //                     `}</style>
// //                     <h3 style={{ color: "#333", margin: 0 }}>Loading Dashboard...</h3>
// //                 </div>
// //             </div>
// //         );
// //     }

// //     return (
// //         <div style={{
// //             minHeight: "100vh",
// //             background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
// //             padding: "30px",
// //             fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
// //         }}>
// //             {/* Header */}
// //             <div style={{
// //                 display: "flex",
// //                 justifyContent: "space-between",
// //                 alignItems: "center",
// //                 marginBottom: "30px",
// //                 background: "white",
// //                 padding: "20px 30px",
// //                 borderRadius: "20px",
// //                 boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
// //             }}>
// //                 <div>
// //                     <h1 style={{ margin: "0 0 5px 0", color: "#333", fontSize: "2rem" }}>
// //                         📊 Admin Dashboard
// //                     </h1>
// //                     <p style={{ margin: 0, color: "#666" }}>
// //                         Welcome back! Here's what's happening with your platform today.
// //                     </p>
// //                 </div>
// //                 <div style={{
// //                     background: "#f0f2f5",
// //                     padding: "10px 20px",
// //                     borderRadius: "12px",
// //                     color: "#555"
// //                 }}>
// //                     {new Date().toLocaleDateString("en-US", {
// //                         weekday: "long",
// //                         year: "numeric",
// //                         month: "long",
// //                         day: "numeric"
// //                     })}
// //                 </div>
// //             </div>

// //             {/* Stats Cards */}
// //             <div style={{
// //                 display: "flex",
// //                 flexWrap: "wrap",
// //                 margin: "-12px",
// //                 marginBottom: "30px"
// //             }}>
// //                 <Card
// //                     title="Total Users"
// //                     value={stats.totalUsers.toLocaleString()}
// //                     icon="👥"
// //                     color="#3498db"
// //                     subtitle="Registered users"
// //                 />
// //                 <Card
// //                     title="Active Users"
// //                     value={stats.activeUsers.toLocaleString()}
// //                     icon="🌟"
// //                     color="#2ecc71"
// //                     subtitle="Users this week"
// //                 />
// //                 <Card
// //                     title="Total Doctors"
// //                     value={stats.totalDoctors.toLocaleString()}
// //                     icon="👨‍⚕️"
// //                     color="#9b59b6"
// //                     subtitle="Medical professionals"
// //                 />
// //                 <Card
// //                     title="Total Appointments"
// //                     value={stats.totalAppointments.toLocaleString()}
// //                     icon="📅"
// //                     color="#e74c3c"
// //                     subtitle="Scheduled visits"
// //                 />
// //                 <Card
// //                     title="Total Revenue"
// //                     value={`$${stats.totalRevenue.toLocaleString()}`}
// //                     icon="💰"
// //                     color="#f39c12"
// //                     subtitle="Lifetime earnings"
// //                 />
// //             </div>

// //             {/* Charts Section */}
// //             <div style={{
// //                 display: "flex",
// //                 flexWrap: "wrap",
// //                 gap: "25px",
// //                 marginBottom: "30px"
// //             }}>
// //                 <div style={{
// //                     flex: "1 1 400px",
// //                     background: "white",
// //                     padding: "25px",
// //                     borderRadius: "20px",
// //                     boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
// //                 }}>
// //                     <div style={{
// //                         display: "flex",
// //                         justifyContent: "space-between",
// //                         alignItems: "center",
// //                         marginBottom: "20px"
// //                     }}>
// //                         <h3 style={{ margin: 0, color: "#333" }}>📈 Appointments This Week</h3>
// //                         <span style={{
// //                             background: "#e8f4fd",
// //                             color: "#3498db",
// //                             padding: "5px 12px",
// //                             borderRadius: "20px",
// //                             fontSize: "0.85rem",
// //                             fontWeight: "600"
// //                         }}>
// //                             {Object.values(stats.appointmentsData).reduce((a, b) => a + b, 0)} Total
// //                         </span>
// //                     </div>
// //                     <div style={{ height: "300px" }}>
// //                         <Bar data={appointmentsChart} options={chartOptions} />
// //                     </div>
// //                 </div>

// //                 <div style={{
// //                     flex: "1 1 400px",
// //                     background: "white",
// //                     padding: "25px",
// //                     borderRadius: "20px",
// //                     boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
// //                 }}>
// //                     <div style={{
// //                         display: "flex",
// //                         justifyContent: "space-between",
// //                         alignItems: "center",
// //                         marginBottom: "20px"
// //                     }}>
// //                         <h3 style={{ margin: 0, color: "#333" }}>💰 Revenue This Week</h3>
// //                         <span style={{
// //                             background: "#fff4e6",
// //                             color: "#f39c12",
// //                             padding: "5px 12px",
// //                             borderRadius: "20px",
// //                             fontSize: "0.85rem",
// //                             fontWeight: "600"
// //                         }}>
// //                             ${Object.values(stats.revenueData).reduce((a, b) => a + b, 0).toLocaleString()}
// //                         </span>
// //                     </div>
// //                     <div style={{ height: "300px" }}>
// //                         <Line data={revenueChart} options={chartOptions} />
// //                     </div>
// //                 </div>
// //             </div>

// //             {/* Analysis Button and Additional Info */}
// //             <div style={{
// //                 display: "flex",
// //                 justifyContent: "space-between",
// //                 alignItems: "center",
// //                 background: "white",
// //                 padding: "20px 30px",
// //                 borderRadius: "20px",
// //                 boxShadow: "0 5px 15px rgba(0,0,0,0.08)"
// //             }}>
// //                 <div>
// //                     <h4 style={{ margin: "0 0 5px 0", color: "#333" }}>Ready for deeper insights?</h4>
// //                     <p style={{ margin: 0, color: "#666" }}>
// //                         Analyze detailed metrics and trends in your business
// //                     </p>
// //                 </div>
// //                 <button
// //                     onClick={() => navigate("/overview")}
// //                     style={{
// //                         padding: "14px 35px",
// //                         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
// //                         color: "#fff",
// //                         border: "none",
// //                         borderRadius: "12px",
// //                         fontSize: "16px",
// //                         fontWeight: "600",
// //                         cursor: "pointer",
// //                         boxShadow: "0 10px 20px rgba(102,126,234,0.3)",
// //                         transition: "transform 0.3s ease, box-shadow 0.3s ease",
// //                         letterSpacing: "0.5px"
// //                     }}
// //                     onMouseEnter={(e) => {
// //                         e.target.style.transform = "translateY(-2px)";
// //                         e.target.style.boxShadow = "0 15px 25px rgba(102,126,234,0.4)";
// //                     }}
// //                     onMouseLeave={(e) => {
// //                         e.target.style.transform = "translateY(0)";
// //                         e.target.style.boxShadow = "0 10px 20px rgba(102,126,234,0.3)";
// //                     }}
// //                 >
// //                     📊 Let's Go for Analysis →
// //                 </button>
// //             </div>
// //         </div>
// //     );
// // }

// // export default Dashboard;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Line, Bar } from "react-chartjs-2";
// import { useNavigate } from "react-router-dom";
// import {
//     Chart as ChartJS,
//     CategoryScale,
//     LinearScale,
//     PointElement,
//     LineElement,
//     BarElement,
//     Title,
//     Tooltip,
//     Legend,
//     Filler
// } from "chart.js";
// import API_URL from "./config";

// ChartJS.register(
//     CategoryScale,
//     LinearScale,
//     PointElement,
//     LineElement,
//     BarElement,
//     Title,
//     Tooltip,
//     Legend,
//     Filler
// );

// function Dashboard() {
//     const navigate = useNavigate();
//     const [loading, setLoading] = useState(true);
//     const [stats, setStats] = useState({
//         totalUsers: 0,
//         activeUsers: 0,
//         totalDoctors: 0,
//         totalAppointments: 0,
//         totalRevenue: 0,
//         appointmentsData: {},
//         revenueData: {}
//     });

//     useEffect(() => {
//         const fetchDashboardData = async () => {
//             setLoading(true);
//             try {
//                 const [usersRes, doctorsRes, appointmentsRes] = await Promise.all([
//                     axios.get(`${API_URL}/api/auth/users`).catch(err => ({ data: { success: false, users: [] } })),
//                     axios.get(`${API_URL}/api/doctor/`).catch(err => ({ data: [] })),
//                     axios.get(`${API_URL}/api/attendance/all`).catch(err => ({ data: { appointments: [] } }))
//                 ]);

//                 const users = usersRes.data.success ? usersRes.data.users : [];
//                 const doctors = doctorsRes.data || [];
//                 const appointments = appointmentsRes.data.appointments || [];

//                 const revenue = appointments.reduce((acc, curr) => acc + (curr.payment?.amount || 0), 0);
//                 const uniqueUsers = new Set(appointments.map(a => a.userId?._id).filter(Boolean));

//                 const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
//                 const appointmentsPerDay = {};
//                 const revenuePerDay = {};

//                 appointments.forEach(a => {
//                     if (a.scheduledAt) {
//                         const day = new Date(a.scheduledAt).toLocaleDateString("en-US", { weekday: "short" });
//                         appointmentsPerDay[day] = (appointmentsPerDay[day] || 0) + 1;
//                         revenuePerDay[day] = (revenuePerDay[day] || 0) + (a.payment?.amount || 0);
//                     }
//                 });

//                 const filledAppointments = {};
//                 const filledRevenue = {};
//                 weekDays.forEach(day => {
//                     filledAppointments[day] = appointmentsPerDay[day] || 0;
//                     filledRevenue[day] = revenuePerDay[day] || 0;
//                 });

//                 setStats({
//                     totalUsers: users.length,
//                     activeUsers: uniqueUsers.size,
//                     totalDoctors: doctors.length,
//                     totalAppointments: appointments.length,
//                     totalRevenue: revenue,
//                     appointmentsData: filledAppointments,
//                     revenueData: filledRevenue
//                 });
//             } catch (error) {
//                 console.error("Error fetching dashboard data:", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchDashboardData();
//     }, []);

//     const chartOptions = {
//         responsive: true,
//         maintainAspectRatio: false,
//         plugins: {
//             legend: {
//                 display: false
//             },
//             tooltip: {
//                 backgroundColor: "#1f2937",
//                 titleFont: { size: 13, weight: '500' },
//                 bodyFont: { size: 12 },
//                 padding: 10,
//                 cornerRadius: 6
//             }
//         },
//         scales: {
//             y: {
//                 beginAtZero: true,
//                 grid: {
//                     color: "#e5e7eb",
//                     drawBorder: false
//                 },
//                 ticks: {
//                     font: { size: 11 },
//                     color: "#6b7280"
//                 }
//             },
//             x: {
//                 grid: {
//                     display: false
//                 },
//                 ticks: {
//                     font: { size: 11 },
//                     color: "#6b7280"
//                 }
//             }
//         }
//     };

//     const appointmentsChart = {
//         labels: Object.keys(stats.appointmentsData),
//         datasets: [{
//             label: "Appointments",
//             data: Object.values(stats.appointmentsData),
//             backgroundColor: "#3b82f6",
//             borderRadius: 6,
//             barPercentage: 0.6
//         }]
//     };

//     const revenueChart = {
//         labels: Object.keys(stats.revenueData),
//         datasets: [{
//             label: "Revenue",
//             data: Object.values(stats.revenueData),
//             borderColor: "#10b981",
//             backgroundColor: "rgba(16, 185, 129, 0.1)",
//             tension: 0.4,
//             fill: true,
//             pointBackgroundColor: "#10b981",
//             pointBorderColor: "#fff",
//             pointBorderWidth: 2,
//             pointRadius: 4
//         }]
//     };

//     const StatCard = ({ title, value, icon, trend, trendValue }) => (
//         <div style={styles.statCard}>
//             <div style={styles.statIcon}>{icon}</div>
//             <div style={styles.statContent}>
//                 <div style={styles.statLabel}>{title}</div>
//                 <div style={styles.statValue}>{value}</div>
//                 {trend && (
//                     <div style={{
//                         ...styles.statTrend,
//                         color: trend === 'up' ? '#10b981' : '#ef4444'
//                     }}>
//                         {trend === 'up' ? '↑' : '↓'} {trendValue}
//                     </div>
//                 )}
//             </div>
//         </div>
//     );

//     if (loading) {
//         return (
//             <div style={styles.loadingContainer}>
//                 <div style={styles.loader}>
//                     <div style={styles.spinner} />
//                     <p style={styles.loadingText}>Loading dashboard...</p>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div style={styles.container}>
//             {/* Header */}
//             <div style={styles.header}>
//                 <div>
//                     <h1 style={styles.title}>Dashboard</h1>
//                     <p style={styles.subtitle}>
//                         Welcome back! Here's an overview of your platform.
//                     </p>
//                 </div>
//                 <div style={styles.dateBadge}>
//                     {new Date().toLocaleDateString("en-US", {
//                         month: "long",
//                         day: "numeric",
//                         year: "numeric"
//                     })}
//                 </div>
//             </div>

//             {/* Stats Grid */}
//             <div style={styles.statsGrid}>
//                 <StatCard
//                     title="Total Users"
//                     value={stats.totalUsers.toLocaleString()}
//                     icon="👥"
//                     trend="up"
//                     trendValue="12%"
//                 />
//                 <StatCard
//                     title="Active Users"
//                     value={stats.activeUsers.toLocaleString()}
//                     icon="⭐"
//                     trend="up"
//                     trendValue="8%"
//                 />
//                 <StatCard
//                     title="Total Doctors"
//                     value={stats.totalDoctors.toLocaleString()}
//                     icon="👨‍⚕️"
//                 />
//                 <StatCard
//                     title="Appointments"
//                     value={stats.totalAppointments.toLocaleString()}
//                     icon="📅"
//                     trend="up"
//                     trendValue="23%"
//                 />
//                 <StatCard
//                     title="Total Revenue"
//                     value={`$${stats.totalRevenue.toLocaleString()}`}
//                     icon="💰"
//                     trend="up"
//                     trendValue="15%"
//                 />
//             </div>

//             {/* Charts Section */}
//             <div style={styles.chartsSection}>
//                 <div style={styles.chartCard}>
//                     <div style={styles.chartHeader}>
//                         <h3 style={styles.chartTitle}>Appointments Overview</h3>
//                         <span style={styles.chartTotal}>
//                             {Object.values(stats.appointmentsData).reduce((a, b) => a + b, 0)} this week
//                         </span>
//                     </div>
//                     <div style={styles.chartContainer}>
//                         <Bar data={appointmentsChart} options={chartOptions} />
//                     </div>
//                 </div>

//                 <div style={styles.chartCard}>
//                     <div style={styles.chartHeader}>
//                         <h3 style={styles.chartTitle}>Revenue Trend</h3>
//                         <span style={styles.chartTotal}>
//                             ${Object.values(stats.revenueData).reduce((a, b) => a + b, 0).toLocaleString()}
//                         </span>
//                     </div>
//                     <div style={styles.chartContainer}>
//                         <Line data={revenueChart} options={chartOptions} />
//                     </div>
//                 </div>
//             </div>

//             {/* Quick Actions */}
//             <div style={styles.actionsCard}>
//                 <div>
//                     <h4 style={styles.actionsTitle}>Need deeper insights?</h4>
//                     <p style={styles.actionsSubtitle}>View detailed analytics and reports</p>
//                 </div>
//                 <button
//                     onClick={() => navigate("/overview")}
//                     style={styles.primaryButton}
//                     onMouseEnter={(e) => e.target.style.background = "#4f46e5"}
//                     onMouseLeave={(e) => e.target.style.background = "#6366f1"}
//                 >
//                     View Analysis →
//                 </button>
//             </div>
//         </div>
//     );
// }

// const styles = {
//     container: {
//         minHeight: "100vh",
//         background: "#f3f4f6",
//         padding: "24px",
//         fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
//     },
//     loadingContainer: {
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh",
//         background: "#f3f4f6"
//     },
//     loader: {
//         background: "white",
//         padding: "32px",
//         borderRadius: "16px",
//         boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
//         textAlign: "center"
//     },
//     spinner: {
//         width: "40px",
//         height: "40px",
//         border: "3px solid #e5e7eb",
//         borderTop: "3px solid #6366f1",
//         borderRadius: "50%",
//         animation: "spin 1s linear infinite",
//         margin: "0 auto 16px"
//     },
//     loadingText: {
//         margin: 0,
//         color: "#6b7280",
//         fontSize: "14px"
//     },
//     header: {
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: "24px",
//         background: "white",
//         padding: "20px 24px",
//         borderRadius: "12px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
//     },
//     title: {
//         margin: "0 0 4px 0",
//         fontSize: "24px",
//         fontWeight: "600",
//         color: "#111827"
//     },
//     subtitle: {
//         margin: 0,
//         color: "#6b7280",
//         fontSize: "14px"
//     },
//     dateBadge: {
//         background: "#f3f4f6",
//         padding: "8px 16px",
//         borderRadius: "8px",
//         color: "#374151",
//         fontSize: "14px",
//         fontWeight: "500"
//     },
//     statsGrid: {
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
//         gap: "16px",
//         marginBottom: "24px"
//     },
//     statCard: {
//         background: "white",
//         padding: "20px",
//         borderRadius: "12px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
//         display: "flex",
//         alignItems: "center",
//         gap: "16px",
//         transition: "transform 0.2s ease, box-shadow 0.2s ease",
//         cursor: "pointer"
//     },
//     statIcon: {
//         fontSize: "32px",
//         minWidth: "48px",
//         textAlign: "center"
//     },
//     statContent: {
//         flex: 1
//     },
//     statLabel: {
//         fontSize: "13px",
//         color: "#6b7280",
//         marginBottom: "4px"
//     },
//     statValue: {
//         fontSize: "20px",
//         fontWeight: "600",
//         color: "#111827",
//         marginBottom: "4px"
//     },
//     statTrend: {
//         fontSize: "12px",
//         fontWeight: "500"
//     },
//     chartsSection: {
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
//         gap: "20px",
//         marginBottom: "24px"
//     },
//     chartCard: {
//         background: "white",
//         borderRadius: "12px",
//         padding: "20px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
//     },
//     chartHeader: {
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: "16px"
//     },
//     chartTitle: {
//         margin: 0,
//         fontSize: "16px",
//         fontWeight: "600",
//         color: "#111827"
//     },
//     chartTotal: {
//         fontSize: "13px",
//         color: "#6b7280",
//         background: "#f3f4f6",
//         padding: "4px 10px",
//         borderRadius: "20px"
//     },
//     chartContainer: {
//         height: "280px"
//     },
//     actionsCard: {
//         background: "white",
//         borderRadius: "12px",
//         padding: "20px 24px",
//         boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center"
//     },
//     actionsTitle: {
//         margin: "0 0 4px 0",
//         fontSize: "16px",
//         fontWeight: "600",
//         color: "#111827"
//     },
//     actionsSubtitle: {
//         margin: 0,
//         fontSize: "14px",
//         color: "#6b7280"
//     },
//     primaryButton: {
//         padding: "10px 24px",
//         background: "#6366f1",
//         color: "white",
//         border: "none",
//         borderRadius: "8px",
//         fontSize: "14px",
//         fontWeight: "500",
//         cursor: "pointer",
//         transition: "background 0.2s ease"
//     }
// };

// // Add keyframes for spinner
// const styleSheet = document.createElement("style");
// styleSheet.textContent = `
//     @keyframes spin {
//         0% { transform: rotate(0deg); }
//         100% { transform: rotate(360deg); }
//     }
// `;
// document.head.appendChild(styleSheet);

// export default Dashboard;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line, Bar } from "react-chartjs-2";
import { useNavigate } from "react-router-dom";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from "chart.js";
import API_URL from "./config";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

function Dashboard() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalUsers: 0,
        activeUsers: 0,
        totalDoctors: 0,
        totalAppointments: 0,
        totalRevenue: 0,
        appointmentsData: {},
        revenueData: {}
    });

    useEffect(() => {
        const fetchDashboardData = async () => {
            setLoading(true);
            try {
                const [usersRes, doctorsRes, attendanceRes] = await Promise.all([
                    axios.get(`${API_URL}/api/auth/users`).catch(err => ({ data: { success: false, users: [] } })),
                    axios.get(`${API_URL}/api/doctor/`).catch(err => ({ data: [] })),
                    axios.get(`${API_URL}/api/attendance/all`).catch(err => ({ data: { appointments: [] } }))
                ]);

                const users = usersRes.data.success ? usersRes.data.users : [];
                const doctors = doctorsRes.data || [];
                const appointments = attendanceRes.data.appointments || [];

                // Calculate total appointments count
                const totalAppointments = appointments.length;

                // Calculate revenue as totalAppointments * 500
                const revenue = totalAppointments * 500;

                // Get unique patients from appointments
                const uniquePatients = new Set(appointments.map(a => a.patientId?._id).filter(Boolean));

                // Process weekly data using appointmentDate
                const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
                const appointmentsPerDay = {};
                const revenuePerDay = {};

                appointments.forEach(appointment => {
                    if (appointment.appointmentDate) {
                        const date = new Date(appointment.appointmentDate);
                        const dayName = date.toLocaleDateString("en-US", { weekday: "short" });

                        // Count appointments per day
                        appointmentsPerDay[dayName] = (appointmentsPerDay[dayName] || 0) + 1;

                        // Calculate revenue per day (appointments count * 500)
                        revenuePerDay[dayName] = (revenuePerDay[dayName] || 0) + 500;
                    }
                });

                // Fill missing days with zero
                const filledAppointments = {};
                const filledRevenue = {};
                weekDays.forEach(day => {
                    filledAppointments[day] = appointmentsPerDay[day] || 0;
                    filledRevenue[day] = revenuePerDay[day] || 0;
                });

                setStats({
                    totalUsers: users.length,
                    activeUsers: uniquePatients.size,
                    totalDoctors: doctors.length,
                    totalAppointments: totalAppointments,
                    totalRevenue: revenue,
                    appointmentsData: filledAppointments,
                    revenueData: filledRevenue
                });
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: "#1f2937",
                titleFont: { size: 13, weight: '500' },
                bodyFont: { size: 12 },
                padding: 10,
                cornerRadius: 6
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: "#e5e7eb",
                    drawBorder: false
                },
                ticks: {
                    font: { size: 11 },
                    color: "#6b7280"
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    font: { size: 11 },
                    color: "#6b7280"
                }
            }
        }
    };

    const appointmentsChart = {
        labels: Object.keys(stats.appointmentsData),
        datasets: [{
            label: "Appointments",
            data: Object.values(stats.appointmentsData),
            backgroundColor: "#3b82f6",
            borderRadius: 6,
            barPercentage: 0.6
        }]
    };

    const revenueChart = {
        labels: Object.keys(stats.revenueData),
        datasets: [{
            label: "Revenue (₹)",
            data: Object.values(stats.revenueData),
            borderColor: "#10b981",
            backgroundColor: "rgba(16, 185, 129, 0.1)",
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#10b981",
            pointBorderColor: "#fff",
            pointBorderWidth: 2,
            pointRadius: 4
        }]
    };

    const StatCard = ({ title, value, icon, trend, trendValue }) => (
        <div style={styles.statCard}>
            <div style={styles.statIcon}>{icon}</div>
            <div style={styles.statContent}>
                <div style={styles.statLabel}>{title}</div>
                <div style={styles.statValue}>{value}</div>
                {trend && (
                    <div style={{
                        ...styles.statTrend,
                        color: trend === 'up' ? '#10b981' : '#ef4444'
                    }}>
                        {trend === 'up' ? '↑' : '↓'} {trendValue}
                    </div>
                )}
            </div>
        </div>
    );

    if (loading) {
        return (
            <div style={styles.loadingContainer}>
                <div style={styles.loader}>
                    <div style={styles.spinner} />
                    <p style={styles.loadingText}>Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            {/* Header */}
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Dashboard</h1>
                    <p style={styles.subtitle}>
                        Welcome back! Here's an overview of your platform.
                    </p>
                </div>
                <div style={styles.dateBadge}>
                    {new Date().toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    })}
                </div>
            </div>

            {/* Stats Grid */}
            <div style={styles.statsGrid}>
                <StatCard
                    title="Total Users"
                    value={stats.totalUsers.toLocaleString()}
                    icon="👥"
                    trend="up"
                    trendValue="12%"
                />
                <StatCard
                    title="Active Users"
                    value={stats.activeUsers.toLocaleString()}
                    icon="⭐"
                    trend="up"
                    trendValue="8%"
                />
                <StatCard
                    title="Total Doctors"
                    value={stats.totalDoctors.toLocaleString()}
                    icon="👨‍⚕️"
                />
                <StatCard
                    title="Total Appointments"
                    value={stats.totalAppointments.toLocaleString()}
                    icon="📅"
                    trend="up"
                    trendValue="23%"
                />
                <StatCard
                    title="Total Revenue"
                    value={`₹${stats.totalRevenue.toLocaleString()}`}
                    icon="💰"
                    trend="up"
                    trendValue="15%"
                />
            </div>

            {/* Charts Section */}
            <div style={styles.chartsSection}>
                <div style={styles.chartCard}>
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}>Appointments Overview</h3>
                        <span style={styles.chartTotal}>
                            {Object.values(stats.appointmentsData).reduce((a, b) => a + b, 0)} this week
                        </span>
                    </div>
                    <div style={styles.chartContainer}>
                        <Bar data={appointmentsChart} options={chartOptions} />
                    </div>
                </div>

                <div style={styles.chartCard}>
                    <div style={styles.chartHeader}>
                        <h3 style={styles.chartTitle}>Revenue Trend</h3>
                        <span style={styles.chartTotal}>
                            ₹{Object.values(stats.revenueData).reduce((a, b) => a + b, 0).toLocaleString()}
                        </span>
                    </div>
                    <div style={styles.chartContainer}>
                        <Line data={revenueChart} options={chartOptions} />
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div style={styles.actionsCard}>
                <div>
                    <h4 style={styles.actionsTitle}>Need deeper insights?</h4>
                    <p style={styles.actionsSubtitle}>View detailed analytics and reports</p>
                </div>
                <button
                    onClick={() => navigate("/overview")}
                    style={styles.primaryButton}
                    onMouseEnter={(e) => e.target.style.background = "#4f46e5"}
                    onMouseLeave={(e) => e.target.style.background = "#6366f1"}
                >
                    View Analysis →
                </button>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "24px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    },
    loadingContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f3f4f6"
    },
    loader: {
        background: "white",
        padding: "32px",
        borderRadius: "16px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        textAlign: "center"
    },
    spinner: {
        width: "40px",
        height: "40px",
        border: "3px solid #e5e7eb",
        borderTop: "3px solid #6366f1",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        margin: "0 auto 16px"
    },
    loadingText: {
        margin: 0,
        color: "#6b7280",
        fontSize: "14px"
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "24px",
        background: "white",
        padding: "20px 24px",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
    },
    title: {
        margin: "0 0 4px 0",
        fontSize: "24px",
        fontWeight: "600",
        color: "#111827"
    },
    subtitle: {
        margin: 0,
        color: "#6b7280",
        fontSize: "14px"
    },
    dateBadge: {
        background: "#f3f4f6",
        padding: "8px 16px",
        borderRadius: "8px",
        color: "#374151",
        fontSize: "14px",
        fontWeight: "500"
    },
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "16px",
        marginBottom: "24px"
    },
    statCard: {
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        display: "flex",
        alignItems: "center",
        gap: "16px",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer"
    },
    statIcon: {
        fontSize: "32px",
        minWidth: "48px",
        textAlign: "center"
    },
    statContent: {
        flex: 1
    },
    statLabel: {
        fontSize: "13px",
        color: "#6b7280",
        marginBottom: "4px"
    },
    statValue: {
        fontSize: "20px",
        fontWeight: "600",
        color: "#111827",
        marginBottom: "4px"
    },
    statTrend: {
        fontSize: "12px",
        fontWeight: "500"
    },
    chartsSection: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
        gap: "20px",
        marginBottom: "24px"
    },
    chartCard: {
        background: "white",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
    },
    chartHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "16px"
    },
    chartTitle: {
        margin: 0,
        fontSize: "16px",
        fontWeight: "600",
        color: "#111827"
    },
    chartTotal: {
        fontSize: "13px",
        color: "#6b7280",
        background: "#f3f4f6",
        padding: "4px 10px",
        borderRadius: "20px"
    },
    chartContainer: {
        height: "280px"
    },
    actionsCard: {
        background: "white",
        borderRadius: "12px",
        padding: "20px 24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    actionsTitle: {
        margin: "0 0 4px 0",
        fontSize: "16px",
        fontWeight: "600",
        color: "#111827"
    },
    actionsSubtitle: {
        margin: 0,
        fontSize: "14px",
        color: "#6b7280"
    },
    primaryButton: {
        padding: "10px 24px",
        background: "#6366f1",
        color: "white",
        border: "none",
        borderRadius: "8px",
        fontSize: "14px",
        fontWeight: "500",
        cursor: "pointer",
        transition: "background 0.2s ease"
    }
};

// Add keyframes for spinner
const styleSheet = document.createElement("style");
styleSheet.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(styleSheet);

export default Dashboard;