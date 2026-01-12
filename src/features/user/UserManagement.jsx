import React, { useState } from "react";
import UserRoleAssignment from "./UserRoleAssignment";
import RolePermissionPage from "./RolePermissionPage";
import UserList from '../user/userList';

export default function UserManagement() {
  const [activeTab, setActiveTab] = useState("users-list");

  return (
    <div className="container mt-4">
      <h2>User Management</h2>

      {/* Tabs */}
      <ul className="nav nav-tabs mt-3">
                <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "users-list" ? "active" : ""}`}
            onClick={() => setActiveTab("users-list")}
          >
            Users
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "users" ? "active" : ""}`}
            onClick={() => setActiveTab("users")}
          >
            Users → Roles
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "roles" ? "active" : ""}`}
            onClick={() => setActiveTab("roles")}
          >
            Roles → Permissions
          </button>
        </li>
      </ul>

      <div className="tab-content mt-3">
         {activeTab === "users-list" && (
          <div className="tab-pane active">
            <UserList />
          </div>
        )}
        {activeTab === "users" && (
          <div className="tab-pane active">
            <UserRoleAssignment />
          </div>
        )}
        {activeTab === "roles" && (
          <div className="tab-pane active">
            <RolePermissionPage />
          </div>
        )}
      </div>
    </div>
  );
}
