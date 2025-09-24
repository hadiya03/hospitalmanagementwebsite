/*import React, { useState } from "react";
import { 
  Container, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  Link, 
  IconButton, 
  InputAdornment 
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "Admin") navigate("/admin-dashboard");
      else navigate("/appointments");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8, p: 4, boxShadow: 3, borderRadius: 2 }}>
      <Typography variant="h4" gutterBottom>Login</Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          label="Email"
          name="email"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />
        <TextField
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          fullWidth
          margin="normal"
          onChange={handleChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Login
        </Button>
      </Box>

      <Typography variant="body2" align="center" sx={{ mt: 2 }}>
        Don’t have an account?{" "}
        <Link component="button" variant="body2" onClick={() => navigate("/signup")}>
          Sign up
        </Link>
      </Typography>
    </Container>
  );
}

import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Link,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);

      if (res.data.role === "Admin") navigate("/admin-dashboard");
      else navigate("/appointments");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://as2.ftcdn.net/jpg/05/47/34/05/1000_F_547340539_7x7ZbMHHhZ4B8xQgrvZJYDRu7hpUPObX.jpg')",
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
            sx={{ fontWeight: "bold", color: "#90f9e6ff" }}
          >
            Welcome Back
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            gutterBottom
            sx={{ mb: 3, color: "#eeeeeeff" }}
          >
            Please login to continue
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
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
              type={showPassword ? "text" : "password"}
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
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: "#fff" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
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
              Login
            </Button>
          </Box>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "white" }}
          >
            Don’t have an account?{" "}
            <Link
              component="button"
              variant="body2"
              onClick={() => navigate("/signup")}
              sx={{ fontWeight: "bold", color: "#90f9e6ff" }}
            >
              Sign up
            </Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}*/






/*import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Link,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3004/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role || "User");

      if (res.data.role === "Admin") navigate("/admin-dashboard");
      else navigate("/appointments");
    } catch (err) {
      console.log(err.response);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://as2.ftcdn.net/jpg/05/47/34/05/1000_F_547340539_7x7ZbMHHhZ4B8xQgrvZJYDRu7hpUPObX.jpg')",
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
            Welcome Back
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            gutterBottom
            sx={{ mb: 3, color: "#eeeeeeff" }}
          >
            Please login to continue
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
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
              type={showPassword ? "text" : "password"}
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
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: "#fff" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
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
              Login
            </Button>
          </Box>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "white" }}
          >
            Don’t have an account?{" "}
            <Link
              component="button"
              variant="body2"
              onClick={() => navigate("/signup")}
              sx={{ fontWeight: "bold", color: "#90f9e6ff" }}
            >
              Sign up
            </Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}*/



/*import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Link,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3004/api/auth/login", form);

      // ✅ Save token in localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role || "User");

      // ✅ Navigate to appointments page after login
      navigate("/appointments");

      // ✅ Optional: trigger storage event so Navbar updates immediately
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      console.log(err.response);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://as2.ftcdn.net/jpg/05/47/34/05/1000_F_547340539_7x7ZbMHHhZ4B8xQgrvZJYDRu7hpUPObX.jpg')",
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
            Welcome Back
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            gutterBottom
            sx={{ mb: 3, color: "#eeeeeeff" }}
          >
            Please login to continue
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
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
              type={showPassword ? "text" : "password"}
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
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: "#fff" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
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
              Login
            </Button>
          </Box>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "white" }}
          >
            Don’t have an account?{" "}
            <Link
              component="button"
              variant="body2"
              onClick={() => navigate("/signup")}
              sx={{ fontWeight: "bold", color: "#90f9e6ff" }}
            >
              Sign up
            </Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}*/












import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Link,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Check for specific admin credentials
    if (form.email === "admin@wecare.com" && form.password === "Admin@123") {
      localStorage.setItem("token", "admin_dummy_token"); // dummy token for admin
      localStorage.setItem("role", "admin");
      navigate("/patients"); // or any dashboard route for admin
      window.dispatchEvent(new Event("storage"));
      return;
    }

    try {
      const res = await axios.post("http://localhost:3004/api/auth/login", form);

      // ✅ Save token in localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role || "guest"); // default role = guest

      // ✅ Navigate to appointments page after login
      navigate("/appointments");

      // ✅ Optional: trigger storage event so Navbar updates immediately
      window.dispatchEvent(new Event("storage"));
    } catch (err) {
      console.log(err.response);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://as2.ftcdn.net/jpg/05/47/34/05/1000_F_547340539_7x7ZbMHHhZ4B8xQgrvZJYDRu7hpUPObX.jpg')",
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
            Welcome Back
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            gutterBottom
            sx={{ mb: 3, color: "#eeeeeeff" }}
          >
            Please login to continue
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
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
              type={showPassword ? "text" : "password"}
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
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: "#fff" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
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
              Login
            </Button>
          </Box>

          <Typography
            variant="body2"
            align="center"
            sx={{ mt: 3, color: "white" }}
          >
            Don’t have an account?{" "}
            <Link
              component="button"
              variant="body2"
              onClick={() => navigate("/signup")}
              sx={{ fontWeight: "bold", color: "#90f9e6ff" }}
            >
              Sign up
            </Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
