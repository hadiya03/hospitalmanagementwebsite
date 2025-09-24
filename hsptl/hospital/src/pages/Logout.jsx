import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Clear any stored user data (localStorage/sessionStorage)
    localStorage.removeItem("authToken");
    sessionStorage.clear();

    // ✅ Redirect to login page
    navigate("/login", { replace: true });
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Logging out...</h2>
    </div>
  );
}

