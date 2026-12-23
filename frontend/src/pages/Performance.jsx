
import React from "react";

function Performance() {
  const performanceData = [
    { id: 1, name: "Arun Kumar", department: "AI&DS", attendance: "95%", grade: "A" },
    { id: 2, name: "Priya", department: "CSE", attendance: "88%", grade: "A" },
    { id: 3, name: "Rahul", department: "IT", attendance: "76%", grade: "B" },
    { id: 4, name: "Divya", department: "AI&DS", attendance: "92%", grade: "A+" }
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Performance</h1>
      <p>View student academic performance and attendance.</p>

      <h3>Total Records: {performanceData.length}</h3>

      <table border="1" cellPadding="12" width="100%">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Department</th>
            <th>Attendance</th>
            <th>Grade</th>
          </tr>
        </thead>

        <tbody>
          {performanceData.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>{student.attendance}</td>
              <td>{student.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Performance;
