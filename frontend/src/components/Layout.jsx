
import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  BookOpen,
  TrendingUp,
  Settings as SettingsIcon
} from "lucide-react";

function Layout() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">🎓 EduSphere</h2>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          <NavLink to="/" end>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>

          <NavLink to="/students">
            <Users size={18} /> Students
          </NavLink>

          <NavLink to="/attendance">
            <ClipboardCheck size={18} /> Attendance
          </NavLink>

          <NavLink to="/courses">
            <BookOpen size={18} /> Courses
          </NavLink>

          <NavLink to="/performance">
            <TrendingUp size={18} /> Performance
          </NavLink>

          <NavLink to="/settings">
            <SettingsIcon size={18} /> Settings
          </NavLink>
        </nav>

        <div className="profile">
          <div className="avatar">A</div>
          <div>
            <h4>Admin User</h4>
            <p>Administrator</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
