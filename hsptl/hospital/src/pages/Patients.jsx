






/*import React, { useMemo, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  IconButton,
  Tooltip,
  Stack,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";

const initialPatients = [
  {
    id: 1,
    name: "John Doe",
    age: 32,
    gender: "Male",
    contact: "9876543210",
    address: "123 Main St",
    lastVisit: "2025-08-10",
  },
  {
    id: 2,
    name: "Jane Smith",
    age: 28,
    gender: "Female",
    contact: "9123456789",
    address: "456 Park Ave",
    lastVisit: "2025-08-20",
  },
];

export default function Patients() {
  // Load from localStorage if exists, otherwise use initialPatients
  const [patients, setPatients] = useState(() => {
    const stored = localStorage.getItem("patients");
    return stored ? JSON.parse(stored) : initialPatients;
  });
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    address: "",
    lastVisit: "",
  });

  // Function to update state and localStorage
  const updatePatients = (newPatients) => {
    setPatients(newPatients);
    localStorage.setItem("patients", JSON.stringify(newPatients));
  };

  const handleOpenAdd = () => {
    setMode("add");
    setForm({ name: "", age: "", gender: "", contact: "", address: "", lastVisit: "" });
    setSelectedId(null);
    setOpen(true);
  };

  const handleOpenEdit = (id) => {
    const p = patients.find((x) => x.id === id);
    if (!p) return;
    setMode("edit");
    setForm({ ...p });
    setSelectedId(id);
    setOpen(true);
  };

  const handleOpenView = (id) => {
    const p = patients.find((x) => x.id === id);
    if (!p) return;
    setMode("view");
    setForm({ ...p });
    setSelectedId(id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleAdd = () => {
    if (!form.name || !form.contact) {
      alert("Please include at least name and contact.");
      return;
    }
    const newPatient = {
      id: patients.length ? Math.max(...patients.map((p) => p.id)) + 1 : 1,
      ...form,
    };
    updatePatients([...patients, newPatient]);
    handleClose();
  };

  const handleSaveEdit = () => {
    if (!selectedId) return;
    updatePatients(
      patients.map((p) => (p.id === selectedId ? { ...p, ...form } : p))
    );
    handleClose();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this patient?")) return;
    updatePatients(patients.filter((p) => p.id !== id));
  };

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) =>
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.contact && p.contact.includes(q)) ||
        (p.id && String(p.id) === q)
    );
  }, [patients, search]);

  const columns = [
    { field: "id", headerName: "ID", width: 80 },
    { field: "name", headerName: "Name", flex: 1, minWidth: 150 },
    { field: "age", headerName: "Age", width: 100, type: "number" },
    { field: "gender", headerName: "Gender", width: 120 },
    { field: "contact", headerName: "Contact", width: 160 },
    { field: "lastVisit", headerName: "Last Visit", width: 140 },
    {
      field: "actions",
      headerName: "Actions",
      width: 160,
      sortable: false,
      filterable: false,
      renderCell: (params) => {
        const id = params.row.id;
        return (
          <Stack direction="row" spacing={1}>
            <Tooltip title="View">
              <IconButton size="small" sx={{ color: "#ff9a76" }} onClick={() => handleOpenView(id)}>
                <VisibilityIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Edit">
              <IconButton size="small" sx={{ color: "#ff6f61" }} onClick={() => handleOpenEdit(id)}>
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton size="small" sx={{ color: "#ff3d00" }} onClick={() => handleDelete(id)}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      },
    },
  ];

  return (
    <Box p={3} sx={{ backgroundColor: "#fff0eb", minHeight: "100vh", borderRadius: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} gap={2}>
        <Typography variant="h5" fontWeight="bold" sx={{ color: "#ff6f61" }}>
          Patients
        </Typography>

        <Box display="flex" alignItems="center" gap={1}>
          <TextField
            size="small"
            placeholder="Search by name, id or contact"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              "& input": { color: "#6b4226" },
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "#ffb99e" },
              "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#ff6f61" },
            }}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
            sx={{
              background: "#ff9a76",
              "&:hover": { background: "#ff6f61" },
              color: "#fff",
              whiteSpace: "nowrap",
            }}
          >
            Add Patient
          </Button>
        </Box>
      </Box>

      <Box sx={{ height: 420, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={7}
          rowsPerPageOptions={[5, 7, 10]}
          disableSelectionOnClick
          sx={{
            "& .MuiDataGrid-columnHeaders": { backgroundColor: "#ffd1c1", color: "#6b4226" },
            "& .MuiDataGrid-cell": { color: "#6b4226" },
            "& .MuiDataGrid-footerContainer": { backgroundColor: "#ffd1c1" },
            border: "1px solid #ffb99e",
            borderRadius: 2,
          }}
        />
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ m: 0, p: 2, backgroundColor: "#ff9a76", color: "#fff" }}>
          {mode === "add" && "Add New Patient"}
          {mode === "edit" && "Edit Patient"}
          {mode === "view" && "Patient Details"}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{ position: "absolute", right: 8, top: 8, color: "#fff" }}
            size="large"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ backgroundColor: "#fff0eb" }}>
          <Stack spacing={2}>
            {["name", "age", "gender", "contact", "address", "lastVisit"].map((field) => (
              <TextField
                key={field}
                label={field.charAt(0).toUpperCase() + field.slice(1)}
                name={field}
                value={form[field]}
                onChange={handleChange}
                fullWidth
                disabled={mode === "view"}
                sx={{
                  "& input": { color: "#6b4226" },
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#ffb99e" },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#ff6f61" },
                }}
              />
            ))}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2, backgroundColor: "#fff0eb" }}>
          <Button color="inherit" onClick={handleClose}>
            Close
          </Button>

          {mode === "add" && (
            <Button variant="contained" onClick={handleAdd} sx={{ background: "#ff9a76", "&:hover": { background: "#ff6f61" }, color: "#fff" }}>
              Add
            </Button>
          )}

          {mode === "edit" && (
            <Button variant="contained" onClick={handleSaveEdit} sx={{ background: "#ff9a76", "&:hover": { background: "#ff6f61" }, color: "#fff" }}>
              Save
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
}*/





import React, { useMemo, useState, useEffect } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
  IconButton,
  Tooltip,
  Stack,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("add");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    address: "",
    lastVisit: "",
  });

  const API_URL = "http://localhost:3004/api/patients";

  // Fetch patients from backend when component mounts
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setPatients(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPatients();
  }, []);

  const handleOpenAdd = () => {
    setMode("add");
    setForm({ name: "", age: "", gender: "", contact: "", address: "", lastVisit: "" });
    setSelectedId(null);
    setOpen(true);
  };

  const handleOpenEdit = (id) => {
    const p = patients.find((x) => x._id === id);
    if (!p) return;
    setMode("edit");
    setForm({ ...p });
    setSelectedId(id);
    setOpen(true);
  };

  const handleOpenView = (id) => {
    const p = patients.find((x) => x._id === id);
    if (!p) return;
    setMode("view");
    setForm({ ...p });
    setSelectedId(id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleAdd = async () => {
    if (!form.name || !form.contact) {
      alert("Please include at least name and contact.");
      return;
    }
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const newPatient = await res.json();
      setPatients([...patients, newPatient]);
      handleClose();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveEdit = async () => {
    if (!selectedId) return;
    try {
      const res = await fetch(`${API_URL}/${selectedId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const updated = await res.json();
      setPatients(patients.map((p) => (p._id === selectedId ? updated : p)));
      handleClose();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this patient?")) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setPatients(patients.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return patients.map((p) => ({ ...p, id: p._id }));
    return patients
      .filter(
        (p) =>
          (p.name && p.name.toLowerCase().includes(q)) ||
          (p.contact && p.contact.includes(q)) ||
          (p._id && p._id === q)
      )
      .map((p) => ({ ...p, id: p._id }));
  }, [patients, search]);

  const columns = [
    { field: "id", headerName: "ID", width: 80 },
    { field: "name", headerName: "Name", flex: 1, minWidth: 150 },
    { field: "age", headerName: "Age", width: 100, type: "number" },
    { field: "gender", headerName: "Gender", width: 120 },
    { field: "contact", headerName: "Contact", width: 160 },
    { field: "lastVisit", headerName: "Last Visit", width: 140 },
    {
      field: "actions",
      headerName: "Actions",
      width: 160,
      sortable: false,
      filterable: false,
      renderCell: (params) => {
        const id = params.row.id;
        return (
          <Stack direction="row" spacing={1}>
            <Tooltip title="View">
              <IconButton size="small" sx={{ color: "#ff9a76" }} onClick={() => handleOpenView(id)}>
                <VisibilityIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Edit">
              <IconButton size="small" sx={{ color: "#ff6f61" }} onClick={() => handleOpenEdit(id)}>
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton size="small" sx={{ color: "#ff3d00" }} onClick={() => handleDelete(id)}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        );
      },
    },
  ];

  return (
    <Box p={3} sx={{ backgroundColor: "#fff0eb", minHeight: "100vh", borderRadius: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} gap={2}>
        <Typography variant="h5" fontWeight="bold" sx={{ color: "#ff6f61" }}>
          Patients
        </Typography>

        <Box display="flex" alignItems="center" gap={1}>
          <TextField
            size="small"
            placeholder="Search by name, id or contact"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              "& input": { color: "#6b4226" },
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "#ffb99e" },
              "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#ff6f61" },
            }}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
            sx={{
              background: "#ff9a76",
              "&:hover": { background: "#ff6f61" },
              color: "#fff",
              whiteSpace: "nowrap",
            }}
          >
            Add Patient
          </Button>
        </Box>
      </Box>

      <Box sx={{ height: 420, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={7}
          rowsPerPageOptions={[5, 7, 10]}
          disableSelectionOnClick
          sx={{
            "& .MuiDataGrid-columnHeaders": { backgroundColor: "#ffd1c1", color: "#6b4226" },
            "& .MuiDataGrid-cell": { color: "#6b4226" },
            "& .MuiDataGrid-footerContainer": { backgroundColor: "#ffd1c1" },
            border: "1px solid #ffb99e",
            borderRadius: 2,
          }}
        />
      </Box>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ m: 0, p: 2, backgroundColor: "#ff9a76", color: "#fff" }}>
          {mode === "add" && "Add New Patient"}
          {mode === "edit" && "Edit Patient"}
          {mode === "view" && "Patient Details"}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{ position: "absolute", right: 8, top: 8, color: "#fff" }}
            size="large"
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ backgroundColor: "#fff0eb" }}>
          <Stack spacing={2}>
            {["name", "age", "gender", "contact", "address", "lastVisit"].map((field) => (
              <TextField
                key={field}
                label={field.charAt(0).toUpperCase() + field.slice(1)}
                name={field}
                value={form[field]}
                onChange={handleChange}
                fullWidth
                disabled={mode === "view"}
                sx={{
                  "& input": { color: "#6b4226" },
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#ffb99e" },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#ff6f61" },
                }}
              />
            ))}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2, backgroundColor: "#fff0eb" }}>
          <Button color="inherit" onClick={handleClose}>
            Close
          </Button>

          {mode === "add" && (
            <Button
              variant="contained"
              onClick={handleAdd}
              sx={{ background: "#ff9a76", "&:hover": { background: "#ff6f61" }, color: "#fff" }}
            >
              Add
            </Button>
          )}

          {mode === "edit" && (
            <Button
              variant="contained"
              onClick={handleSaveEdit}
              sx={{ background: "#ff9a76", "&:hover": { background: "#ff6f61" }, color: "#fff" }}
            >
              Save
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
}










