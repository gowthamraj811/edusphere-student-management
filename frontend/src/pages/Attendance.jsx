

import React, { useEffect, useState } from "react";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  useEffect(() => {
    fetch("http://localhost:5000/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/api/attendance")
      .then((res) => res.json())
      .then((records) => {
        const savedAttendance = {};

        records.forEach((record) => {
          if (record.date === date && record.student) {
            savedAttendance[record.student._id] = record.status;
          }
        });

        setAttendance(savedAttendance);
      })
      .catch((err) => console.error(err));
  }, [date]);

  const markAttendance = async (id, status) => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/attendance",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            student: id,
            date: date,
            status: status,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to save attendance");
      }

      setAttendance((prev) => ({
        ...prev,
        [id]: status,
      }));

    } catch (error) {
      console.error(error);
      alert("Attendance save failed!");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Attendance Management</h1>
      <p>Mark and manage student attendance.</p>

      <label>Select Date: </label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <h3>Total Students: {students.length}</h3>

      <table border="1" cellPadding="12" width="100%">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Email</th>
            <th>Attendance</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>
                <button
                  onClick={() =>
                    markAttendance(student._id, "Present")
                  }
                >
                  Present
                </button>

                <button
                  onClick={() =>
                    markAttendance(student._id, "Absent")
                  }
                >
                  Absent
                </button>

                <span>
                  {" "}{attendance[student._id] || "Not Marked"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;
