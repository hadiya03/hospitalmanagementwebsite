/*import React, { useState } from "react";
import { Container, TextField, Button, Typography, Box } from "@mui/material";
import axios from "axios";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/signup", form);
      alert("Signup successful! Please login.");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8, p: 4, boxShadow: 3, borderRadius: 2 }}>
      <Typography variant="h4">Patient Signup</Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField label="Name" name="name" fullWidth margin="normal" onChange={handleChange} />
        <TextField label="Email" name="email" type="email" fullWidth margin="normal" onChange={handleChange} />
        <TextField label="Password" name="password" type="password" fullWidth margin="normal" onChange={handleChange} />
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>Signup</Button>
      </Box>
    </Container>
  );
}*/

import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3004/api/auth/register", form);
      alert("Signup successful! Redirecting to login...");
      navigate("/login");
    } catch (err) {
      console.log(err.response);
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://as1.ftcdn.net/v2/jpg/03/70/67/16/1000_F_370671640_GuZ2V7Kt4L33nYrHPX0a8fmU3F9hFPfM.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.4)",
        },
      }}
    >
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <Box sx={{ p: 5, borderRadius: 4, background: "transparent" }}>
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontWeight: "bold", color: "#ffd8b1" }}
          >
            Register here🏥
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            gutterBottom
            sx={{ mb: 3, color: "#eeeeeeff" }}
          >
            Create your account to get started
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Username"
              name="username"
              fullWidth
              margin="normal"
              onChange={handleChange}
              required
              variant="outlined"
              InputLabelProps={{ style: { color: "#eee" } }}
              InputProps={{
                style: { color: "#fff" },
                sx: {
                  "& fieldset": { borderColor: "rgba(255,255,255,0.5)" },
                  "&:hover fieldset": { borderColor: "rgba(255,255,255,0.8)" },
                  "&.Mui-focused fieldset": { borderColor: "#42a5f5" },
                },
              }}
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              onChange={handleChange}
              required
              variant="outlined"
              InputLabelProps={{ style: { color: "#eee" } }}
              InputProps={{
                style: { color: "#fff" },
                sx: {
                  "& fieldset": { borderColor: "rgba(255,255,255,0.5)" },
                  "&:hover fieldset": { borderColor: "rgba(255,255,255,0.8)" },
                  "&.Mui-focused fieldset": { borderColor: "#42a5f5" },
                },
              }}
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              margin="normal"
              onChange={handleChange}
              required
              variant="outlined"
              InputLabelProps={{ style: { color: "#eee" } }}
              InputProps={{
                style: { color: "#fff" },
                sx: {
                  "& fieldset": { borderColor: "rgba(255,255,255,0.5)" },
                  "&:hover fieldset": { borderColor: "rgba(255,255,255,0.8)" },
                  "&.Mui-focused fieldset": { borderColor: "#42a5f5" },
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              sx={{
                mt: 3,
                py: 1.2,
                fontSize: "1rem",
                borderRadius: 3,
                border: "1px solid rgba(255,255,255,0.5)",
                background: "transparent",
                color: "#90f9d2ff",
                "&:hover": {
                  background: "rgba(255, 255, 255, 0.59)",
                  borderColor: "rgba(255, 255, 255, 0.9)",
                },
              }}
            >
              Sign Up
            </Button>
          </Box>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "white" }}
          >
            Already have an account?{" "}
            <Button
              variant="text"
              onClick={() => navigate("/login")}
              sx={{ fontWeight: "bold", color: "#90f9e6ff" }}
            >
              Login
            </Button>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

