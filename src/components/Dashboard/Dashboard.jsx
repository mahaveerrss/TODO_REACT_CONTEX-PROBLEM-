import { useState } from "react";
import "./Dashboard.css";
import theme from "../../hooks/theme";
import { useGlobalContext } from "../../context/context";

export default function Dashboard() {
    const GlobalContext = useGlobalContext();
    const isDarkMotde = GlobalContext.theme.value;
    const themes = theme(isDarkMotde);

  

   

  return (
    <div className={`dashboard ${themes}`}>
     

      {/* Stats Section */}
      <section className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">12,540</p>
        </div>

        <div className="stat-card">
          <h3>Active Sessions</h3>
          <p className="stat-number">284</p>
        </div>

        <div className="stat-card">
          <h3>Revenue</h3>
          <p className="stat-number">$18,920</p>
        </div>

        <div className="stat-card">
          <h3>Server Load</h3>
          <p className="stat-number">42%</p>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn">Add User</button>
          <button className="action-btn">Send Email</button>
          <button className="action-btn">Generate Invoice</button>
          <button className="action-btn">View Logs</button>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="activity">
        <h2>Recent Activity</h2>

        <table className="activity-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Alice</td>
              <td>Created new project</td>
              <td>Nov 29, 2025</td>
              <td><span className="status success">Success</span></td>
            </tr>

            <tr>
              <td>Mark</td>
              <td>Payment processed</td>
              <td>Nov 28, 2025</td>
              <td><span className="status success">Success</span></td>
            </tr>

            <tr>
              <td>Julia</td>
              <td>Login attempt failed</td>
              <td>Nov 28, 2025</td>
              <td><span className="status failed">Failed</span></td>
            </tr>

            <tr>
              <td>Michael</td>
              <td>Updated settings</td>
              <td>Nov 27, 2025</td>
              <td><span className="status success">Success</span></td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
