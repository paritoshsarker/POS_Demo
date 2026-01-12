import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import { useParams, useNavigate } from "react-router-dom";

const FiscalYearEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isCurrent, setIsCurrent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFiscalYear();
  }, [id]);

  const fetchFiscalYear = async () => {
    try {
      const response = await axiosInstance.get(`/FiscalYears/${id}`);
      const fy = response.data;
      setName(fy.name);
      setStartDate(fy.startDate.slice(0, 10));
      setEndDate(fy.endDate.slice(0, 10));
      setIsCurrent(fy.isCurrent);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.put(`/FiscalYears/${id}`, {
        name,
        startDate,
        endDate,
        isCurrent
      });
      navigate("/fiscalyears");
    } catch (err) {
      console.error(err);
      setError("Failed to update Fiscal Year");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Fiscal Year</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., FY 2025-26"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Start Date</label>
          <input
            type="date"
            className="form-control"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">End Date</label>
          <input
            type="date"
            className="form-control"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>

        <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={isCurrent}
            onChange={(e) => setIsCurrent(e.target.checked)}
          />
          <label className="form-check-label">Is Current?</label>
        </div>

        <button type="submit" className="btn btn-primary">
          Update
        </button>
      </form>
    </div>
  );
};

export default FiscalYearEdit;
