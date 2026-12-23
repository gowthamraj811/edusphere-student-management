
import React, { useState, useEffect } from "react";

import {
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
  Bell,
  Search,
  CalendarDays
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const API_URL = "https://edusphere-backend-pi2g.onrender.com/api/students";
const ATTENDANCE_URL = "https://edusphere-backend-pi2g.onrender.com/api/attendance";
function Dashboard() {
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [studentResponse, attendanceResponse] =
          await Promise.all([
            fetch(API_URL),
            fetch(ATTENDANCE_URL)
          ]);

        if (!studentResponse.ok || !attendanceResponse.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const studentData = await studentResponse.json();
        const attendanceData = await attendanceResponse.json();

        setStudents(studentData);
        setAttendanceRecords(attendanceData);
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const departmentCount = new Set(
    students.map((student) => student.department)
  ).size;

  const presentCount = attendanceRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const attendancePercentage =
    attendanceRecords.length > 0
      ? ((presentCount / attendanceRecords.length) * 100).toFixed(1)
      : "0.0";

  const studentData = [
    { month: "Students", students: students.length }
  ];

  const attendanceChartData = [
    {
      month: "Overall",
      attendance: Number(attendancePercentage)
    }
  ];

  return (
    <div className="dashboard-page">

      <header className="topbar">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

        <div className="top-actions">
          <div className="search-box">
            <Search size={18} />
            <input placeholder="Search here..." />
          </div>
          <Bell size={22} />
        </div>
      </header>

      <section className="stats-grid">

        <div className="stat-card">
          <Users />
          <p>Total Students</p>
          <h2>{loading ? "..." : students.length}</h2>
          <span>Live database count</span>
        </div>

        <div className="stat-card">
          <GraduationCap />
          <p>Departments</p>
          <h2>{loading ? "..." : departmentCount}</h2>
          <span>Registered departments</span>
        </div>

        <div className="stat-card">
          <BookOpen />
          <p>Total Courses</p>
          <h2>48</h2>
          <span>Sample data</span>
        </div>

        <div className="stat-card">
          <TrendingUp />
          <p>Attendance</p>
          <h2>
            {loading ? "..." : `${attendancePercentage}%`}
          </h2>
          <span>Live database percentage</span>
        </div>

      </section>

      <section className="welcome-card">
        <div>
          <h2>Welcome to EduSphere!</h2>
          <p>
            Manage your students and academic activities in one place.
          </p>
        </div>
        <GraduationCap size={65} />
      </section>

      <section className="bottom-grid">

        <div className="content-card">
          <h3>Recent Activity</h3>
          <p>New student registered</p>
          <p>Attendance updated</p>
          <p>New course added</p>
        </div>

        <div className="content-card">
          <h3>Upcoming Events</h3>
          <p><CalendarDays size={16} /> Semester Examination</p>
          <p><CalendarDays size={16} /> Project Review</p>
          <p><CalendarDays size={16} /> Annual Day</p>
        </div>

      </section>

      <section className="analytics-grid">

        <div className="chart-card">
          <h3>Student Overview</h3>
          <p>Current registered students</p>

          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={studentData}>
              <CartesianGrid stroke="#303047" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#aaaabe" />
              <YAxis allowDecimals={false} stroke="#aaaabe" />
              <Tooltip />

              <Area
                type="monotone"
                dataKey="students"
                stroke="#a78bfa"
                strokeWidth={3}
                fill="#a78bfa"
                fillOpacity={0.2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Attendance Analytics</h3>
          <p>Overall attendance percentage</p>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={attendanceChartData}>
              <CartesianGrid stroke="#303047" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#aaaabe" />
              <YAxis domain={[0, 100]} stroke="#aaaabe" />
              <Tooltip />

              <Bar
                dataKey="attendance"
                fill="#8b5cf6"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </section>

    </div>
  );
}

export default Dashboard;

