import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { Link, useNavigate } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";

const FiscalYearList = () => {
  const [fiscalYears, setFiscalYears] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedFY, setSelectedFY] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFiscalYears();
  }, []);

  const fetchFiscalYears = async () => {
    try {
      const response = await axiosInstance.get("/FiscalYears");
      setFiscalYears(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteClick = (fy) => {
    setSelectedFY(fy);
    setShowModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await axiosInstance.delete(`/FiscalYears/${selectedFY.fiscalYearId}`);
      setShowModal(false);
      fetchFiscalYears(); // Refresh list
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Fiscal Years</h2>
      <Link to="/fiscalyears/create" className="btn btn-success mb-3">
        + Create Fiscal Year
      </Link>

      <table className="table table-bordered table-hover">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Current</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {fiscalYears.map((fy) => (
            <tr key={fy.fiscalYearId}>
              <td>{fy.fiscalYearId}</td>
              <td>{fy.name}</td>
              <td>{new Date(fy.startDate).toLocaleDateString()}</td>
              <td>{new Date(fy.endDate).toLocaleDateString()}</td>
              <td>{fy.isCurrent ? "Yes" : "No"}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => navigate(`/fiscalyears/edit/${fy.fiscalYearId}`)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteClick(fy)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Delete Confirmation Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Fiscal Year</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete{" "}
          <strong>{selectedFY?.name}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default FiscalYearList;
