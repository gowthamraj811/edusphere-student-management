
import React from "react";

function Courses() {
  const courses = [
    { id: 1, name: "Artificial Intelligence", code: "AI101", department: "AI&DS", students: 45, duration: "6 Months" },
    { id: 2, name: "Data Science", code: "DS102", department: "AI&DS", students: 38, duration: "6 Months" },
    { id: 3, name: "Web Development", code: "WD103", department: "CSE", students: 52, duration: "4 Months" },
    { id: 4, name: "Database Management", code: "DB104", department: "IT", students: 40, duration: "3 Months" }
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>Courses Management</h1>
      <p>Manage and view all available courses.</p>

      <h3>Total Courses: {courses.length}</h3>

      <table border="1" cellPadding="12" width="100%">
        <thead>
          <tr>
            <th>Course Name</th>
            <th>Course Code</th>
            <th>Department</th>
            <th>Students</th>
            <th>Duration</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>{course.name}</td>
              <td>{course.code}</td>
              <td>{course.department}</td>
              <td>{course.students}</td>
              <td>{course.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Courses;
