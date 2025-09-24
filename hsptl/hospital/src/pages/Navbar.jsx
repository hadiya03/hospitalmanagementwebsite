





/*import { AppBar, Button, Toolbar, Typography, Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

// ✅ Import icons
import HomeIcon from "@mui/icons-material/Home";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EmojiNatureIcon from "@mui/icons-material/EmojiNature";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ScienceIcon from "@mui/icons-material/Science";
import NotesIcon from "@mui/icons-material/Notes";
import LogoutIcon from "@mui/icons-material/Logout";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
  };

  const guestItems = [
    { label: "Home", path: "/", icon: <HomeIcon fontSize="small" /> },
    { label: "Login", path: "/login", icon: <LoginIcon fontSize="small" /> },
    { label: "Register", path: "/signup", icon: <PersonAddIcon fontSize="small" /> },
    { label: "Blog", path: "/blog", icon: <NotesIcon fontSize="small" /> },
  ];

  const userItems = [
    { label: "Doctors", path: "/doctors", icon: <MedicalServicesIcon fontSize="small" /> },
    { label: "Patients", path: "/patients", icon: <GroupsIcon fontSize="small" /> },
    { label: "Appointments", path: "/appointments", icon: <EventIcon fontSize="small" /> },
    { label: "Billing", path: "/billing", icon: <ReceiptLongIcon fontSize="small" /> },
    { label: "Labtest", path: "/labtest", icon: <ScienceIcon fontSize="small" /> },
  ];

  const menuItems = isLoggedIn ? userItems : guestItems;

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(90deg, #ff6f61, #ff9a76, #fff)",
        boxShadow:
          "0 10px 25px rgba(0,0,0,0.25), inset 0 -2px 8px rgba(255,255,255,0.3)",
        backdropFilter: "blur(6px)",
        borderBottom: "2px solid rgba(255,255,255,0.3)",
        py: 1.2,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
       
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <LocalHospitalIcon sx={{ fontSize: 42, color: "#fff" }} />
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Cinzel Decorative', serif",
                fontWeight: 700,
                letterSpacing: 2,
                background: "linear-gradient(90deg, #fff, #ffe0d6, #ff6f61, #fff0f0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "flex",
                alignItems: "center",
                gap: 1,
                animation: "shimmer 6s linear infinite",
                backgroundSize: "300% 100%",
                textShadow: "0 0 5px rgba(255,111,97,0.5), 0 0 15px rgba(255,105,97,0.4)",
              }}
            >
              We Care Hospital <EmojiNatureIcon sx={{ fontSize: 32, color: "#fff" }} />
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "1rem",
                fontStyle: "italic",
                color: "rgba(255,255,255,0.95)",
                letterSpacing: 0.8,
                ml: 0.5,
              }}
            >
              Hospital Management System
            </Typography>
          </Box>
        </Box>

       
        <Box sx={{ display: "flex", gap: 1.5 }}>
          {menuItems.map((item) => (
            <Link key={item.label} to={item.path} style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                sx={{
                  background: "rgba(255,255,255,0.9)",
                  color: "#ff6f61",
                  fontWeight: "bold",
                  borderRadius: "30px",
                  textTransform: "none",
                  px: 2.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  transition: "all 0.35s ease",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  "&:hover": {
                    background: "#ff6f61",
                    color: "#fff",
                    transform: "translateY(-3px) scale(1.05)",
                    boxShadow: "0 8px 18px rgba(255,105,97,0.5)",
                  },
                }}
              >
                {item.icon} {item.label}
              </Button>
            </Link>
          ))}

          {isLoggedIn && (
            <Button
              onClick={handleLogout}
              variant="contained"
              sx={{
                background: "rgba(255,255,255,0.9)",
                color: "#ff6f61",
                fontWeight: "bold",
                borderRadius: "30px",
                textTransform: "none",
                px: 2.5,
                display: "flex",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <LogoutIcon fontSize="small" /> Logout
            </Button>
          )}
        </Box>
      </Toolbar>

      <style>
        {`
          @keyframes shimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}
      </style>
    </AppBar>
  );
};

export default Navbar;*/







import { AppBar, Button, Toolbar, Typography, Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

// ✅ Import icons
import HomeIcon from "@mui/icons-material/Home";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EmojiNatureIcon from "@mui/icons-material/EmojiNature";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import ScienceIcon from "@mui/icons-material/Science";
import NotesIcon from "@mui/icons-material/Notes";
import LogoutIcon from "@mui/icons-material/Logout";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    setIsLoggedIn(!!token);
    setRole(storedRole);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setIsLoggedIn(false);
    setRole(null);
    navigate("/");
  };

  const guestItems = [
    { label: "Home", path: "/", icon: <HomeIcon fontSize="small" /> },
    { label: "Login", path: "/login", icon: <LoginIcon fontSize="small" /> },
    { label: "Register", path: "/signup", icon: <PersonAddIcon fontSize="small" /> },
    { label: "Blog", path: "/blog", icon: <NotesIcon fontSize="small" /> },
  ];

  const allUserItems = [
    { label: "Doctors", path: "/doctors", icon: <MedicalServicesIcon fontSize="small" /> },
    { label: "Patients", path: "/patients", icon: <GroupsIcon fontSize="small" /> },
    { label: "Appointments", path: "/appointments", icon: <EventIcon fontSize="small" /> },
    { label: "Billing", path: "/billing", icon: <ReceiptLongIcon fontSize="small" /> },
    { label: "Labtest", path: "/labtest", icon: <ScienceIcon fontSize="small" /> },
  ];

  // ✅ Role-based menu logic
  let menuItems;
  if (!isLoggedIn) {
    menuItems = guestItems;
  } else if (role === "guest") {
    // Guest sees only Doctors & Appointments
    menuItems = allUserItems.filter(item =>
      item.label === "Doctors" || item.label === "Appointments"
    );
  } else {
    // Admin sees all
    menuItems = allUserItems;
  }

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(90deg, #ff6f61, #ff9a76, #fff)",
        boxShadow:
          "0 10px 25px rgba(0,0,0,0.25), inset 0 -2px 8px rgba(255,255,255,0.3)",
        backdropFilter: "blur(6px)",
        borderBottom: "2px solid rgba(255,255,255,0.3)",
        py: 1.2,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Hospital Logo + Name */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <LocalHospitalIcon sx={{ fontSize: 42, color: "#fff" }} />
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Cinzel Decorative', serif",
                fontWeight: 700,
                letterSpacing: 2,
                background: "linear-gradient(90deg, #fff, #ffe0d6, #ff6f61, #fff0f0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "flex",
                alignItems: "center",
                gap: 1,
                animation: "shimmer 6s linear infinite",
                backgroundSize: "300% 100%",
                textShadow: "0 0 5px rgba(255,111,97,0.5), 0 0 15px rgba(255,105,97,0.4)",
              }}
            >
              We Care Hospital <EmojiNatureIcon sx={{ fontSize: 32, color: "#fff" }} />
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "1rem",
                fontStyle: "italic",
                color: "rgba(255,255,255,0.95)",
                letterSpacing: 0.8,
                ml: 0.5,
              }}
            >
              Hospital Management System
            </Typography>
          </Box>
        </Box>

        {/* Menu Items */}
        <Box sx={{ display: "flex", gap: 1.5 }}>
          {menuItems.map((item) => (
            <Link key={item.label} to={item.path} style={{ textDecoration: "none" }}>
              <Button
                variant="contained"
                sx={{
                  background: "rgba(255,255,255,0.9)",
                  color: "#ff6f61",
                  fontWeight: "bold",
                  borderRadius: "30px",
                  textTransform: "none",
                  px: 2.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  transition: "all 0.35s ease",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  "&:hover": {
                    background: "#ff6f61",
                    color: "#fff",
                    transform: "translateY(-3px) scale(1.05)",
                    boxShadow: "0 8px 18px rgba(255,105,97,0.5)",
                  },
                }}
              >
                {item.icon} {item.label}
              </Button>
            </Link>
          ))}

          {isLoggedIn && (
            <Button
              onClick={handleLogout}
              variant="contained"
              sx={{
                background: "rgba(255,255,255,0.9)",
                color: "#ff6f61",
                fontWeight: "bold",
                borderRadius: "30px",
                textTransform: "none",
                px: 2.5,
                display: "flex",
                alignItems: "center",
                gap: 0.8,
              }}
            >
              <LogoutIcon fontSize="small" /> Logout
            </Button>
          )}
        </Box>
      </Toolbar>

      <style>
        {`
          @keyframes shimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}
      </style>
    </AppBar>
  );
};

export default Navbar;
