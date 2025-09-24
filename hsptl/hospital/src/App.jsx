import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./pages/Navbar";
import Doctors from "./pages/Doctors";
import Home from "./pages/Home";
import Appointments from "./pages/Appointments";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Patients from "./pages/Patients";
import Billing from "./pages/Billing";
import Labtest from "./pages/Labtest";
import Blog from "./pages/Blog";
import Logout from "./pages/Logout";


export default function App() {
  return (
    <Router>
      <div >
        {/* Navbar at top */}
        <Navbar />

        {/* Routes */}
        <div className="p-4">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/home" element={<Home />} />
            <Route path="/" element={<Home />} />
            <Route path="/appointments" element={<Appointments/>} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/labtest" element={<Labtest/>} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}