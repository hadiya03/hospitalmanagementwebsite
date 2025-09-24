


/*import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Delete } from "@mui/icons-material";

export default function AppointmentsTab() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ patient: "", doctor: "", date: "", time: "" });
  const [search, setSearch] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const doctors = ["Dr. Smith", "Dr. Williams", "Dr. Lee"];

  // Fetch appointments from backend
  useEffect(() => {
    axios
      .get("http://localhost:3004/api/appointments")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error("Fetch appointments error:", err));
  }, []);

  // Book appointment
  const handleBook = async () => {
    const { patient, doctor, date, time } = form;

    if (!patient || !doctor || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();

    // Only future dates/times allowed
    if (selectedDateTime <= now) {
      alert("Please select a future date and time");
      return;
    }

    // Check for overlapping appointments (same doctor, same time)
    const overlap = appointments.some((appt) => {
      if (appt.doctor !== doctor) return false;

      const apptStart = new Date(`${appt.date}T${appt.time}`);
      const apptEnd = new Date(apptStart.getTime() + 15 * 60000); // 15-minute slot

      const selectedEnd = new Date(selectedDateTime.getTime() + 15 * 60000);

      // Overlap logic
      return (
        (selectedDateTime >= apptStart && selectedDateTime < apptEnd) ||
        (selectedEnd > apptStart && selectedEnd <= apptEnd)
      );
    });

    if (overlap) {
      setErrorMessage("This time slot is already booked. Please choose another.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3004/api/appointments", form);
      setAppointments([...appointments, res.data]);
      setForm({ patient: "", doctor: "", date: "", time: "" });
      setOpenDialog(true);
      setErrorMessage("");
    } catch (err) {
      console.error("Booking failed:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  // Delete appointment
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3004/api/appointments/${id}`);
      setAppointments(appointments.filter((appt) => appt._id !== id));
    } catch (err) {
      console.error("Delete appointment error:", err.response?.data || err.message);
    }
  };

  const filtered = appointments.filter(
    (appt) =>
      appt.patient.toLowerCase().includes(search.toLowerCase()) ||
      appt.doctor.toLowerCase().includes(search.toLowerCase())
  );

  // Get today for min date
  const today = new Date().toISOString().split("T")[0];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffe5d9 0%, #ffd1b3 100%)",
        p: 4,
      }}
    >
      
      <Paper
        elevation={6}
        sx={{
          p: 3,
          maxWidth: 500,
          mx: "auto",
          mb: 4,
          borderRadius: 3,
          backgroundColor: "#fff0eb",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <Typography
          variant="h6"
          gutterBottom
          align="center"
          sx={{ color: "#ff6f61", fontWeight: 600 }}
        >
          Book an Appointment
        </Typography>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Your Name"
            value={form.patient}
            onChange={(e) => setForm({ ...form, patient: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            select
            label="Select Doctor"
            value={form.doctor}
            onChange={(e) => setForm({ ...form, doctor: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          >
            {doctors.map((doc) => (
              <MenuItem key={doc} value={doc}>
                {doc}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            type="date"
            label="Date"
            InputLabelProps={{ shrink: true }}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
            inputProps={{ min: today }}
          />
          <TextField
            type="time"
            label="Time"
            InputLabelProps={{ shrink: true }}
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          {errorMessage && (
            <Typography sx={{ color: "red", fontSize: 14 }}>{errorMessage}</Typography>
          )}
          <Button
            variant="contained"
            onClick={handleBook}
            sx={{
              backgroundColor: "#ff6f61",
              "&:hover": { backgroundColor: "#ff826e" },
            }}
          >
            Book Appointment
          </Button>
        </Box>
      </Paper>

    
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <TextField
          label="Search by patient/doctor"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            backgroundColor: "#fff5f0",
            borderRadius: 1,
          }}
        />
      </Box>

      <TableContainer
        component={Paper}
        sx={{
          backdropFilter: "blur(6px)",
          backgroundColor: "#fff0eb",
          borderRadius: 2,
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: "#ffd1b3" }}>
            <TableRow>
              <TableCell><strong>Patient</strong></TableCell>
              <TableCell><strong>Doctor</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Time</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((appt) => (
              <TableRow key={appt._id}>
                <TableCell>{appt.patient}</TableCell>
                <TableCell>{appt.doctor}</TableCell>
                <TableCell>{appt.date}</TableCell>
                <TableCell>{appt.time}</TableCell>
                <TableCell>
                  <IconButton
                    sx={{ color: "#ff6f61" }}
                    onClick={() => handleDelete(appt._id)}
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No appointments found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

     
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle sx={{ color: "#ff6f61" }}>✅ Appointment Booked</DialogTitle>
        <DialogContent>
          <Typography>Your appointment has been successfully booked.</Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setOpenDialog(false)}
            sx={{ color: "#ff6f61" }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}*/


import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Delete } from "@mui/icons-material";

export default function AppointmentsTab() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]); // dynamically loaded
  const [form, setForm] = useState({ patient: "", doctor: "", date: "", time: "" });
  const [search, setSearch] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Fetch appointments
  useEffect(() => {
    axios
      .get("http://localhost:3004/api/appointments")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error("Fetch appointments error:", err));
  }, []);

  // Fetch doctors dynamically
  useEffect(() => {
    axios
      .get("http://localhost:3004/api/doctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error("Fetch doctors error:", err));
  }, []);

  const handleBook = async () => {
    const { patient, doctor, date, time } = form;

    if (!patient || !doctor || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();

    if (selectedDateTime <= now) {
      alert("Please select a future date and time");
      return;
    }

    const overlap = appointments.some((appt) => {
      if (appt.doctor !== doctor) return false;

      const apptStart = new Date(`${appt.date}T${appt.time}`);
      const apptEnd = new Date(apptStart.getTime() + 15 * 60000);
      const selectedEnd = new Date(selectedDateTime.getTime() + 15 * 60000);

      return (
        (selectedDateTime >= apptStart && selectedDateTime < apptEnd) ||
        (selectedEnd > apptStart && selectedEnd <= apptEnd)
      );
    });

    if (overlap) {
      setErrorMessage("This time slot is already booked. Please choose another.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3004/api/appointments", form);
      setAppointments([...appointments, res.data]);
      setForm({ patient: "", doctor: "", date: "", time: "" });
      setOpenDialog(true);
      setErrorMessage("");
    } catch (err) {
      console.error("Booking failed:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3004/api/appointments/${id}`);
      setAppointments(appointments.filter((appt) => appt._id !== id));
    } catch (err) {
      console.error("Delete appointment error:", err.response?.data || err.message);
    }
  };

  const filtered = appointments.filter(
    (appt) =>
      appt.patient.toLowerCase().includes(search.toLowerCase()) ||
      appt.doctor.toLowerCase().includes(search.toLowerCase())
  );

  const today = new Date().toISOString().split("T")[0];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffe5d9 0%, #ffd1b3 100%)",
        p: 4,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 3,
          maxWidth: 500,
          mx: "auto",
          mb: 4,
          borderRadius: 3,
          backgroundColor: "#fff0eb",
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <Typography
          variant="h6"
          gutterBottom
          align="center"
          sx={{ color: "#ff6f61", fontWeight: 600 }}
        >
          Book an Appointment
        </Typography>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Your Name"
            value={form.patient}
            onChange={(e) => setForm({ ...form, patient: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          <TextField
            select
            label="Select Doctor"
            value={form.doctor}
            onChange={(e) => setForm({ ...form, doctor: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          >
            {doctors.length > 0 ? (
              doctors.map((doc) => (
                <MenuItem key={doc._id} value={doc.name}>
                  {doc.name}
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>No doctors available</MenuItem>
            )}
          </TextField>
          <TextField
            type="date"
            label="Date"
            InputLabelProps={{ shrink: true }}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
            inputProps={{ min: today }}
          />
          <TextField
            type="time"
            label="Time"
            InputLabelProps={{ shrink: true }}
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            fullWidth
            sx={{ backgroundColor: "#fff5f0", borderRadius: 1 }}
          />
          {errorMessage && (
            <Typography sx={{ color: "red", fontSize: 14 }}>{errorMessage}</Typography>
          )}
          <Button
            variant="contained"
            onClick={handleBook}
            sx={{
              backgroundColor: "#ff6f61",
              "&:hover": { backgroundColor: "#ff826e" },
            }}
          >
            Book Appointment
          </Button>
        </Box>
      </Paper>

      <Box display="flex" justifyContent="flex-end" mb={2}>
        <TextField
          label="Search by patient/doctor"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            backgroundColor: "#fff5f0",
            borderRadius: 1,
          }}
        />
      </Box>

      <TableContainer
        component={Paper}
        sx={{
          backdropFilter: "blur(6px)",
          backgroundColor: "#fff0eb",
          borderRadius: 2,
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        }}
      >
        <Table>
          <TableHead sx={{ backgroundColor: "#ffd1b3" }}>
            <TableRow>
              <TableCell><strong>Patient</strong></TableCell>
              <TableCell><strong>Doctor</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Time</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((appt) => (
              <TableRow key={appt._id}>
                <TableCell>{appt.patient}</TableCell>
                <TableCell>{appt.doctor}</TableCell>
                <TableCell>{appt.date}</TableCell>
                <TableCell>{appt.time}</TableCell>
                <TableCell>
                  <IconButton
                    sx={{ color: "#ff6f61" }}
                    onClick={() => handleDelete(appt._id)}
                  >
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No appointments found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle sx={{ color: "#ff6f61" }}>✅ Appointment Booked</DialogTitle>
        <DialogContent>
          <Typography>Your appointment has been successfully booked.</Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setOpenDialog(false)}
            sx={{ color: "#ff6f61" }}
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
