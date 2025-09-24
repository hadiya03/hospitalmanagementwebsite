/*import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Doctors.css"; // import CSS

const API = axios.create({
  baseURL: "http://localhost:3004",
});

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    phone: "",
    email: "",
    experience: 0,
    department: "",
  });
  const [editingId, setEditingId] = useState(null);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data || []);
    } catch (err) {
      console.error("Failed to fetch doctors:", err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      // ensure experience stays a number
      [name]: name === "experience" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const resetForm = () => {
    setForm({
      name: "",
      specialization: "",
      phone: "",
      email: "",
      experience: 0,
      department: "",
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // fixed template literal and URL string
        await API.put(`/doctors/update/${editingId}`, form);
        alert("Doctor updated successfully!");
      } else {
        await API.post("/doctors/add", form);
        alert("Doctor added successfully!");
      }

      resetForm();
      fetchDoctors();
    } catch (err) {
      console.error("Operation failed:", err);
      alert("Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      // fixed template literal and URL string
      await API.delete(`/doctors/delete/${id}`);
      fetchDoctors();
    } catch (err) {
      console.error("Failed to delete doctor:", err);
      alert("Failed to delete doctor");
    }
  };

  const handleEdit = (doctor) => {
    setForm({
      name: doctor.name || "",
      specialization: doctor.specialization || "",
      phone: doctor.phone || "",
      email: doctor.email || "",
      experience: doctor.experience ?? 0,
      department: doctor.department || "",
    });
    // support either _id or id depending on backend
    setEditingId(doctor._id || doctor.id || null);
  };

  const handleCancelEdit = () => {
    resetForm();
  };

  return (
    <div className="doctor-page">
      <h1>Doctor Management</h1>

      <form onSubmit={handleSubmit} className="doctor-form">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <input
          name="specialization"
          value={form.specialization}
          onChange={handleChange}
          placeholder="Specialization"
          required
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          name="experience"
          type="number"
          value={form.experience}
          onChange={handleChange}
          placeholder="Experience (years)"
          required
          min={0}
        />
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
        />

        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit">{editingId ? "Update Doctor" : "Add Doctor"}</button>
          {editingId && (
            <button type="button" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <table className="doctor-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Specialization</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Experience</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc) => {
            const key = doc._id || doc.id || doc.phone; // fallback key
            return (
              <tr key={key}>
                <td>{doc.name}</td>
                <td>{doc.specialization}</td>
                <td>{doc.phone}</td>
                <td>{doc.email}</td>
                <td>{doc.experience}</td>
                <td>{doc.department}</td>
                <td>
                  <button className="action-btn edit-btn" onClick={() => handleEdit(doc)}>
                    Edit
                  </button>
                  <button className="action-btn delete-btn" onClick={() => handleDelete(doc._id || doc.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Doctors;*/

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Doctors.css"; // your CSS file

const API = axios.create({
  baseURL: "http://localhost:3004/api", // ✅ notice /api prefix (from server.js)
});

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    phone: "",
    email: "",
    experience: "",
    department: "",
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // ---------------- FETCH DOCTORS ----------------
  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data || []);
    } catch (err) {
      console.error("Failed to fetch doctors:", err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // ---------------- FORM HANDLERS ----------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhotoChange = (e) => {
    setPhotoFile(e.target.files[0]);
  };

  const resetForm = () => {
    setForm({
      name: "",
      specialization: "",
      phone: "",
      email: "",
      experience: "",
      department: "",
    });
    setPhotoFile(null);
    setEditingId(null);
  };

  // ---------------- ADD / UPDATE ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("specialization", form.specialization);
      formData.append("phone", form.phone);
      formData.append("email", form.email);
      formData.append("experience", form.experience);
      formData.append("department", form.department);

      if (photoFile) {
        formData.append("photo", photoFile);
      }

      if (editingId) {
        await API.put(`/doctors/update/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Doctor updated successfully!");
      } else {
        await API.post("/doctors/add", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        alert("Doctor added successfully!");
      }

      resetForm();
      fetchDoctors();
    } catch (err) {
      console.error("Operation failed:", err);
      alert("Operation failed — check backend console for details.");
    }
  };

  // ---------------- DELETE ----------------
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      await API.delete(`/doctors/delete/${id}`);
      fetchDoctors();
    } catch (err) {
      console.error("Failed to delete doctor:", err);
      alert("Failed to delete doctor");
    }
  };

  // ---------------- EDIT ----------------
  const handleEdit = (doctor) => {
    setForm({
      name: doctor.name || "",
      specialization: doctor.specialization || "",
      phone: doctor.phone || "",
      email: doctor.email || "",
      experience: doctor.experience || "",
      department: doctor.department || "",
    });
    setEditingId(doctor._id || doctor.id || null);
  };

  const handleCancelEdit = () => resetForm();

  // ---------------- RENDER ----------------
  return (
    <div className="doctor-page">
      <h1>Doctor Management</h1>

      {/* Doctor Form */}
      <form
        onSubmit={handleSubmit}
        className="doctor-form"
        encType="multipart/form-data"
      >
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          required
        />
        <input
          name="specialization"
          value={form.specialization}
          onChange={handleChange}
          placeholder="Specialization"
          required
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />

        {/* Experience dropdown with labels */}
        <select
          name="experience"
          value={form.experience}
          onChange={handleChange}
          required
        >
          <option value="">Select experience</option>
          {[...Array(41).keys()].map((num) => (
            <option key={num} value={num}>
              {num === 0
                ? "0 years"
                : num === 1
                ? "1 year"
                : `${num} years`}
            </option>
          ))}
        </select>

        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
        />

        {/* File Upload */}
        <div className="file-upload-wrapper">
          <label htmlFor="doctorPhoto" className="file-upload-label">
            {photoFile ? photoFile.name : "Doctor's photo"}
          </label>
          <input
            id="doctorPhoto"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
          />
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: "10px" }}>
          <button type="submit">
            {editingId ? "Update Doctor" : "Add Doctor"}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Doctor Cards */}
      <div className="doctor-cards">
        {doctors.map((doc) => {
          const key = doc._id || doc.id || doc.phone;
          return (
            <div className="doctor-card" key={key}>
              <img
                src={
                  doc.photo
                    ? `http://localhost:3004${doc.photo}`
                    : "https://via.placeholder.com/150"
                }
                alt={doc.name}
                className="doctor-photo"
              />
              <h3>{doc.name}</h3>
              <p>
                <strong>Specialization:</strong> {doc.specialization}
              </p>
              <p>
                <strong>Phone:</strong> {doc.phone}
              </p>
              <p>
                <strong>Email:</strong> {doc.email}
              </p>
              <p>
                <strong>Experience:</strong>{" "}
                {doc.experience === 0
                  ? "0 years"
                  : doc.experience === 1
                  ? "1 year"
                  : `${doc.experience} years`}
              </p>
              <p>
                <strong>Department:</strong> {doc.department}
              </p>
              <div className="card-actions">
                <button onClick={() => handleEdit(doc)} className="edit-btn">
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(doc._id || doc.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Doctors;
