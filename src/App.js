import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Dashboard from "./Dashboard";
import Overview from "./overview";
import AddDoctor from "./AddDoctor";
import VerifyAppointment from "./CheckAppointment";
import SendReport from "./SendReport";
import DoctorPerformance from "./DoctorPerformance";
import DoctorOverview from "./DoctorOverview";
import RemoveDoctor from "./RemoveDoctor";
import RemoveUser from "./RemoveUser";
import CheckUser from "./CheckUser";
import CheckDoctor from "./CheckDoctor";
import Login from "./Login";
// 1. Capitalize the import
import Message from "./message";
import Chat from "./chat"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/add-doctor" element={<AddDoctor />} />
        <Route path="/verify-appointment" element={<VerifyAppointment />} />
        <Route path="/send-report" element={<SendReport />} />
        <Route path="/doctor-performance" element={<DoctorPerformance />} />

        {/* Dynamic route for viewing a specific doctor */}
        <Route path="/doctor-overview/:doctorId" element={<DoctorOverview />} />

        {/* Action Routes */}
        <Route path="/removeDoctor/:doctorId?" element={<RemoveDoctor />} />
        <Route path="/remove-user/:userId?" element={<RemoveUser />} />
        <Route path="/check-patient/:userId?" element={<CheckUser />} />
        <Route path="/check-doctor/:doctorId?" element={<CheckDoctor />} />
        <Route path="/Login" element={<Login/>}/>

        {/* 2. Fixed path to plural and fixed component name */}
        <Route path="/messages" element={<Message/>}/>
        <Route path="/chat" element={<Chat/>}/>

        {/* Fallback for 404 */}
        <Route path="*" element={<div style={{ padding: "40px", textAlign: "center" }}><h2>404 - Page Not Found</h2></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;