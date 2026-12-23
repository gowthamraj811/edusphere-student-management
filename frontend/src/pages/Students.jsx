
import React, { useState, useEffect } from "react";
import "./Students.css";

const API_URL = "https://edusphere-backend-pizg.onrender.com/api/students";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const emptyForm = {
    name: "",
    email: "",
    department: "",
    year: "",
  };

  const [form, setForm] = useState(emptyForm);

  // Fetch students from MongoDB through backend
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch students");
      }

      const data = await response.json();
      setStudents(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      setForm(emptyForm);
      setEditId(null);
      setShowForm(false);
      await fetchStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      department: student.department,
      year: student.year,
    });

    setEditId(student._id);
    setShowForm(true);
  };

  // Delete student
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      await fetchStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  const filteredStudents = students.filter((student) => {
  const searchText = search.trim().toLowerCase();

  return (
    student.name?.toLowerCase().includes(searchText) ||
    student.email?.toLowerCase().includes(searchText) ||
    student.department?.toLowerCase().includes(searchText)
  );
});

  return (
    <div className="students-page">
      <div className="students-header">
        <div>
          <h1>Students Management</h1>
          <p>Manage all your students in one place.</p>
        </div>

        <button
          className="add-student-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditId(null);
            setShowForm(true);
          }}
        >
          + Add Student
        </button>
      </div>

      <div className="students-stats">
        <div className="stat-card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Departments</h3>
          <h2>{new Set(students.map((s) => s.department)).size}</h2>
        </div>
      </div>

      {error && <p role="alert">{error}</p>}

      {showForm && (
        <div className="student-form-card">
          <h2>{editId ? "Edit Student" : "Add New Student"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Student Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>AI&DS</option>
              <option>Electronics</option>
              <option>Mechanical</option>
            </select>

            <select
              name="year"
              value={form.year}
              onChange={handleChange}
              required
            >
              <option value="">Select Year</option>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>

            <div className="form-actions">
              <button type="submit">
                {editId ? "Update Student" : "Save Student"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="students-table-card">
        <input
          className="student-search"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6">Loading students...</td>
                </tr>
              ) : (
                <>
                  {filteredStudents.map((student, index) => (
                    <tr key={student._id}>
                      <td>{index + 1}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.department}</td>
                      <td>{student.year}</td>
                      <td>
                        <button onClick={() => handleEdit(student)}>
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(student._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="6">No students found.</td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Students;

