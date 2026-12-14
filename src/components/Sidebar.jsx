import "./Sidebar.css";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  FileText,
  Settings,
} from "lucide-react";

function Sidebar() {
  return (
    <div className="sidebar">
      <h1>School Management System</h1>

      <nav className="nav">
        <p><LayoutDashboard size={20} /> Dashboard</p>
        <p><Users size={20} /> Students</p>
        <p><GraduationCap size={20} /> Teachers</p>
        <p><BookOpen size={20} /> Classes</p>
        <p><BookOpen size={20} /> Subjects</p>
        <p><ClipboardCheck size={20} /> Attendance</p>
        <p><FileText size={20} /> Examinations</p>
        <p><FileText size={20} /> Results</p>
        <p><FileText size={20} /> Reports</p>
        <p><Settings size={20} /> Settings</p>
      </nav>
    </div>
  );
}

export default Sidebar;