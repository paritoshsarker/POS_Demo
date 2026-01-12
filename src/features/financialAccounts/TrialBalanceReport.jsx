import React, { useState } from "react";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";

export default function TrialBalanceReport() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    if (!startDate || !endDate) return;

    setLoading(true);
    try {
      const { data } = await axiosInstance.post("/report/GetTrialBalance", {
        startDate,
        endDate,
      });

      setAccounts(data.accounts);
    } catch (error) {
      console.error("Failed to fetch Trial Balance:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card report-card">
      <div className="card-header">Trial Balance Report</div>
      <div className="card-body">
        <div className="mb-3 row g-2 align-items-end">
          <div className="col-auto">
            <label htmlFor="startDate" className="form-label">
              Start Date
            </label>
            <input
              type="date"
              id="startDate"
              className="form-control"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <label htmlFor="endDate" className="form-label">
              End Date
            </label>
            <input
              type="date"
              id="endDate"
              className="form-control"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <button
              className="btn btn-primary"
              onClick={fetchReport}
              disabled={!startDate || !endDate || loading}
            >
              {loading ? "Loading..." : "Generate Report"}
            </button>
          </div>
        </div>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Account Code</th>
              <th>Account Name</th>
              <th>Account Type</th>
              <th className="text-end">Total Debit</th>
              <th className="text-end">Total Credit</th>
              <th className="text-end">Net Balance</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((row, idx) => (
              <tr key={idx}>
                <td>{row.accountCode}</td>
                <td>{row.accountName}</td>
                <td>{row.accountType}</td>
                <td className="text-end">{row.totalDebit.toFixed(2)}</td>
                <td className="text-end">{row.totalCredit.toFixed(2)}</td>
                <td className="text-end">{row.netBalance.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
