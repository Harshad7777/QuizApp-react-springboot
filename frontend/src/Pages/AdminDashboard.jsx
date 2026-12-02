
import { useState } from "react";

import Navbar from "../Components/Navbar";
import AdminDashboardComp from "../Components/AdminDashboardComp";
import AdminSubmissions from "../Components/AdminSubmissions";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div>
      <Navbar />

      <div className="dashboard-layout">
        <aside className="sidebar">
          <h3>Admin Panel</h3>

          <button
            onClick={() => setActiveTab("Dashboard")}
          >
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </button>

          <button
            onClick={() => setActiveTab("Submissions")}
          >
            <i className="bi bi-file-earmark-check me-2"></i>
            Submissions
          </button>
        </aside>

        <main className="dashboard-content">
          {activeTab === "Dashboard" && (
            <AdminDashboardComp />
          )}

          {activeTab === "Submissions" && (
            <AdminSubmissions />
          )}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
