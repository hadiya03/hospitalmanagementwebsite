/*import React, { useState } from "react";
import "./LabTest.css"; // Import CSS

export default function LabTest() {
  const [form, setForm] = useState({
    patientName: "",
    testName: "",
    sugarLevel: "",
    bloodPressure: "",
    status: "Pending",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3004/api/labtests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to save lab test");
      }

      const data = await res.json();
      alert("✅ Lab Test Saved!\n" + JSON.stringify(data, null, 2));

      setForm({
        patientName: "",
        testName: "",
        sugarLevel: "",
        bloodPressure: "",
        status: "Pending",
      });
    } catch (err) {
      alert("❌ Error saving lab test: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="labtest-container">
      <h2 className="labtest-title">🧪 Add Lab Test</h2>
      <form onSubmit={handleSubmit} className="labtest-form">
        <div className="form-group">
          <label>Patient Name:</label>
          <input
            type="text"
            name="patientName"
            value={form.patientName}
            onChange={handleChange}
            placeholder="Enter patient name"
            required
          />
        </div>

        <div className="form-group">
          <label>Test Name:</label>
          <input
            type="text"
            name="testName"
            value={form.testName}
            onChange={handleChange}
            placeholder="Enter test name (e.g. Blood Test)"
            required
          />
        </div>

        <div className="form-group">
          <label>Sugar Level (mg/dL):</label>
          <input
            type="number"
            name="sugarLevel"
            value={form.sugarLevel}
            onChange={handleChange}
            placeholder="e.g. 110"
          />
        </div>

        <div className="form-group">
          <label>Blood Pressure (mmHg):</label>
          <input
            type="text"
            name="bloodPressure"
            value={form.bloodPressure}
            onChange={handleChange}
            placeholder="e.g. 120/80"
          />
        </div>

        <div className="form-group">
          <label>Status:</label>
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Saving..." : "Save Lab Test"}
        </button>
      </form>
    </div>
  );
}*/



/*import React, { useState } from "react";

export default function LabTest() {
  const [form, setForm] = useState({
    patientName: "",
    age: "",
    testName: "",
    sugarLevel: "",
    bloodPressure: "",
    hemoglobin: "",
    cholesterol: "",
    wbc: "",
    rbc: "",
    notes: "",
    status: "Pending",
  });

  const [labTests, setLabTests] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3004/api/labtests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to save lab test");
      }

      const data = await res.json();
      setLabTests((prev) => [...prev, data]);

      alert("✅ Lab Test Saved!");
      setForm({
        patientName: "",
        age: "",
        testName: "",
        sugarLevel: "",
        bloodPressure: "",
        hemoglobin: "",
        cholesterol: "",
        wbc: "",
        rbc: "",
        notes: "",
        status: "Pending",
      });
    } catch (err) {
      alert("❌ Error saving lab test: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem", background: "#fff0eb", minHeight: "100vh", fontFamily: "'Poppins', sans-serif" }}>
      <h2 style={{ color: "#ff6f61", marginBottom: "1rem" }}>🧪 Add Lab Test</h2>

      <form
        onSubmit={handleSubmit}
        style={{ background: "#ffe0d6", padding: "1.5rem", borderRadius: "12px", maxWidth: "600px", marginBottom: "2rem" }}
      >
        {[
          { label: "Patient Name", name: "patientName", type: "text", required: true },
          { label: "Age", name: "age", type: "number" },
          { label: "Test Name", name: "testName", type: "text", required: true },
          { label: "Sugar Level (mg/dL)", name: "sugarLevel", type: "number" },
          { label: "Blood Pressure (mmHg)", name: "bloodPressure", type: "text" },
          { label: "Hemoglobin (g/dL)", name: "hemoglobin", type: "number" },
          { label: "Cholesterol (mg/dL)", name: "cholesterol", type: "number" },
          { label: "WBC Count (/µL)", name: "wbc", type: "number" },
          { label: "RBC Count (/µL)", name: "rbc", type: "number" },
        ].map((field) => (
          <div key={field.name} style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.3rem", color: "#6b4226" }}>{field.label}:</label>
            <input
              type={field.type}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              required={field.required || false}
              style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #ffb99e", background: "#fffaf5", color: "#6b4226" }}
            />
          </div>
        ))}

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: "0.3rem", color: "#6b4226" }}>Notes:</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows="3"
            style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #ffb99e", background: "#fffaf5", color: "#6b4226" }}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: "0.3rem", color: "#6b4226" }}>Status:</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #ffb99e", background: "#fffaf5", color: "#6b4226" }}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        <button type="submit" disabled={loading} style={{ width: "100%", padding: "0.8rem", borderRadius: "8px", background: "#ff9a76", color: "#fff", fontWeight: "bold", border: "none", cursor: "pointer" }}>
          {loading ? "Saving..." : "Save Lab Test"}
        </button>
      </form>

      <div>
        <h3 style={{ color: "#ff6f61", marginBottom: "1rem" }}>Saved Lab Tests</h3>
        {labTests.length === 0 ? (
          <p style={{ color: "#6b4226" }}>No lab tests added yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {labTests.map((t, i) => (
              <li key={i} style={{ background: "#fffaf5", padding: "1rem", borderRadius: "8px", marginBottom: "0.8rem", border: "1px solid #ffb99e", color: "#6b4226" }}>
                <strong>Patient:</strong> {t.patientName} | <strong>Age:</strong> {t.age || "-"} | <strong>Test:</strong> {t.testName} | <strong>Sugar:</strong> {t.sugarLevel || "-"} | <strong>BP:</strong> {t.bloodPressure || "-"} | <strong>Hemoglobin:</strong> {t.hemoglobin || "-"} | <strong>Cholesterol:</strong> {t.cholesterol || "-"} | <strong>WBC:</strong> {t.wbc || "-"} | <strong>RBC:</strong> {t.rbc || "-"} | <strong>Status:</strong> {t.status} | <strong>Notes:</strong> {t.notes || "-"}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}*/





import React, { useState, useEffect } from "react";

export default function LabTest() {
  const [form, setForm] = useState({
    patientName: "",
    age: "",
    testName: "",
    sugarLevel: "",
    bloodPressure: "",
    hemoglobin: "",
    cholesterol: "",
    wbc: "",
    rbc: "",
    notes: "",
    status: "Pending",
  });

  const [labTests, setLabTests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // Fetch all lab tests on mount
  useEffect(() => {
    fetchLabTests();
  }, []);

  const fetchLabTests = async () => {
    try {
      const res = await fetch("http://localhost:3004/api/labtests");
      const data = await res.json();
      setLabTests(data);
    } catch (err) {
      console.error("Error fetching lab tests:", err);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let res;
      if (selectedId) {
        // Edit existing
        res = await fetch(`http://localhost:3004/api/labtests/${selectedId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        // Add new
        res = await fetch("http://localhost:3004/api/labtests", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to save lab test");
      }

      const data = await res.json();

      if (selectedId) {
        setLabTests((prev) =>
          prev.map((t) => (t._id === selectedId ? data : t))
        );
        setSelectedId(null);
        alert("✅ Lab Test updated!");
      } else {
        setLabTests((prev) => [...prev, data]);
        alert("✅ Lab Test saved!");
      }

      setForm({
        patientName: "",
        age: "",
        testName: "",
        sugarLevel: "",
        bloodPressure: "",
        hemoglobin: "",
        cholesterol: "",
        wbc: "",
        rbc: "",
        notes: "",
        status: "Pending",
      });
    } catch (err) {
      alert("❌ Error saving lab test: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this lab test?")) return;

    try {
      const res = await fetch(`http://localhost:3004/api/labtests/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      setLabTests((prev) => prev.filter((t) => t._id !== id));
      alert("✅ Lab Test deleted!");
    } catch (err) {
      alert("❌ Error deleting lab test: " + err.message);
    }
  };

  const handleEdit = (lab) => {
    setForm({ ...lab });
    setSelectedId(lab._id);
  };

  return (
    <div style={{ padding: "2rem", background: "#fff0eb", minHeight: "100vh", fontFamily: "'Poppins', sans-serif" }}>
      <h2 style={{ color: "#ff6f61", marginBottom: "1rem" }}>🧪 Add Lab Test</h2>

      <form
        onSubmit={handleSubmit}
        style={{ background: "#ffe0d6", padding: "1.5rem", borderRadius: "12px", maxWidth: "600px", marginBottom: "2rem" }}
      >
        {[
          { label: "Patient Name", name: "patientName", type: "text", required: true },
          { label: "Age", name: "age", type: "number" },
          { label: "Test Name", name: "testName", type: "text", required: true },
          { label: "Sugar Level (mg/dL)", name: "sugarLevel", type: "number" },
          { label: "Blood Pressure (mmHg)", name: "bloodPressure", type: "text" },
          { label: "Hemoglobin (g/dL)", name: "hemoglobin", type: "number" },
          { label: "Cholesterol (mg/dL)", name: "cholesterol", type: "number" },
          { label: "WBC Count (/µL)", name: "wbc", type: "number" },
          { label: "RBC Count (/µL)", name: "rbc", type: "number" },
        ].map((field) => (
          <div key={field.name} style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.3rem", color: "#6b4226" }}>{field.label}:</label>
            <input
              type={field.type}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              required={field.required || false}
              style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #ffb99e", background: "#fffaf5", color: "#6b4226" }}
            />
          </div>
        ))}

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: "0.3rem", color: "#6b4226" }}>Notes:</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows="3"
            style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #ffb99e", background: "#fffaf5", color: "#6b4226" }}
          />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: "0.3rem", color: "#6b4226" }}>Status:</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            style={{ width: "100%", padding: "0.5rem", borderRadius: "6px", border: "1px solid #ffb99e", background: "#fffaf5", color: "#6b4226" }}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        <button type="submit" disabled={loading} style={{ width: "100%", padding: "0.8rem", borderRadius: "8px", background: "#ff9a76", color: "#fff", fontWeight: "bold", border: "none", cursor: "pointer" }}>
          {loading ? "Saving..." : selectedId ? "Update Lab Test" : "Save Lab Test"}
        </button>
      </form>

      <div>
        <h3 style={{ color: "#ff6f61", marginBottom: "1rem" }}>Saved Lab Tests</h3>
        {labTests.length === 0 ? (
          <p style={{ color: "#6b4226" }}>No lab tests added yet.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {labTests.map((t) => (
              <li key={t._id} style={{ background: "#fffaf5", padding: "1rem", borderRadius: "8px", marginBottom: "0.8rem", border: "1px solid #ffb99e", color: "#6b4226" }}>
                <strong>Patient:</strong> {t.patientName} | <strong>Age:</strong> {t.age || "-"} | <strong>Test:</strong> {t.testName} | <strong>Sugar:</strong> {t.sugarLevel || "-"} | <strong>BP:</strong> {t.bloodPressure || "-"} | <strong>Hemoglobin:</strong> {t.hemoglobin || "-"} | <strong>Cholesterol:</strong> {t.cholesterol || "-"} | <strong>WBC:</strong> {t.wbc || "-"} | <strong>RBC:</strong> {t.rbc || "-"} | <strong>Status:</strong> {t.status} | <strong>Notes:</strong> {t.notes || "-"}{" "}
                <button onClick={() => handleEdit(t)} style={{ marginLeft: "1rem", padding: "0.2rem 0.5rem", borderRadius: "5px", border: "none", background: "#ffb76a", cursor: "pointer" }}>Edit</button>
                <button onClick={() => handleDelete(t._id)} style={{ marginLeft: "0.5rem", padding: "0.2rem 0.5rem", borderRadius: "5px", border: "none", background: "#ff6f61", color: "#fff", cursor: "pointer" }}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
