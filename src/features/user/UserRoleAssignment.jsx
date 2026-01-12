import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";

export default function UserRoleAssignment() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [assignedRoles, setAssignedRoles] = useState([]);

  useEffect(() => {
    axiosInstance.get("/users").then(res => setUsers(res.data));
    axiosInstance.get("/roles").then(res => setRoles(res.data));
  }, []);

  const handleUserChange = (user) => {
    setSelectedUser(user);
    axiosInstance.get(`/roles/${user.id}/roles`).then(res => setAssignedRoles(res.data));
  };

  const toggleRole = (roleId) => {
    setAssignedRoles(prev =>
      prev.includes(roleId) ? prev.filter(r => r !== roleId) : [...prev, roleId]
    );
  };

  const saveRoles = () => {
    axiosInstance.post(`/roles/${selectedUser.id}/roles`, assignedRoles)
      .then(() => toast.success("Roles updated successfully"));
  };

  return (
    <div className="container mt-4">
      <h2>User → Role Assignment</h2>
      <div className="row mt-3">
        {/* Users List */}
        <div className="col-md-4">
          <h4>Users</h4>
          <ul className="list-group">
            {users.map(user => (
              <li
                key={user.id}
                className={`list-group-item ${selectedUser?.id === user.id ? 'active' : ''}`}
                style={{ cursor: "pointer" }}
                onClick={() => handleUserChange(user)}
              >
                {user.username}
              </li>
            ))}
          </ul>
        </div>

        {/* Roles Assignment */}
        <div className="col-md-8">
          <h4>Assign Roles</h4>
          {selectedUser ? (
            <div>
              <div className="d-flex flex-wrap">
                {roles.map(role => (
                  <div className="form-check me-3" key={role.roleId}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={assignedRoles.includes(role.roleId)}
                      onChange={() => toggleRole(role.roleId)}
                      id={`role-${role.roleId}`}
                    />
                    <label className="form-check-label" htmlFor={`role-${role.roleId}`}>
                      {role.roleName}
                    </label>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary mt-3" onClick={saveRoles}>Save</button>
            </div>
          ) : (
            <p>Select a user to assign roles</p>
          )}
        </div>
      </div>
    </div>
  );
}
