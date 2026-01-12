import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";

export default function RolePermissionPage() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [selectedRole, setSelectedRole] = useState(null);
  const [assignedPermissions, setAssignedPermissions] = useState([]);

  useEffect(() => {
    axiosInstance.get("/roles").then(res => setRoles(res.data));
    axiosInstance.get("/roles/permissions").then(res => setPermissions(res.data));
  }, []);

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    axiosInstance.get(`/roles/${role.roleId}/permissions`).then(res => {
      res.data.push(1);
      setAssignedPermissions(res.data);
    });
  };

  const togglePermission = (pid) => {
    setAssignedPermissions(prev => 
      prev.includes(pid) ? prev.filter(p => p !== pid) : [...prev, pid]
    );
  };

  const savePermissions = () => {
    if(!assignedPermissions.includes(1))
    {
      console.log(assignedPermissions);
      setAssignedPermissions(...assignedPermissions,1);
    }
    axiosInstance.post(`/roles/${selectedRole.roleId}/permissions`, assignedPermissions)
      .then(() => toast.success("Permissions updated"));
  };

  return (
    <div className="container mt-4">
      <h2>Role & Permission Management</h2>
      <div className="row mt-3">
        <div className="col-md-4">
          <h4>Roles</h4>
          <ul className="list-group">
            {roles.map(role => (
              <li
                key={role.roleId}
                className={`list-group-item ${selectedRole?.roleId === role.roleId ? 'active' : ''}`}
                onClick={() => handleRoleChange(role)}
                style={{cursor: 'pointer'}}
              >
                {role.roleName}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-md-8">
          <h4>Permissions</h4>
          {selectedRole ? (
            <div>
              <div className="d-flex flex-wrap">
                {permissions.map((p,i) => (
                  <div className="form-check me-3 col-5" key={p.permissionId}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      disabled={i==0}
                      checked={i==0 || assignedPermissions.includes(p.permissionId)}
                      onChange={() => togglePermission(p.permissionId)}
                      id={`perm-${p.permissionId}`}
                    />
                    <label className="form-check-label" htmlFor={`perm-${p.permissionId}`}>
                      {p.permissionName}
                    </label>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary mt-3" onClick={savePermissions}>Save</button>
            </div>
          ) : <p>Select a role to assign permissions</p>}
        </div>
      </div>
    </div>
  );
}
