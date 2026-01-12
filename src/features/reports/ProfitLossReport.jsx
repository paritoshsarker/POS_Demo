import React, { useEffect, useState } from "react";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";

export default function ProfitLossReport() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [revenues, setRevenues] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [netProfit, setNetProfit] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    if (!startDate || !endDate) return;

    setLoading(true);
    try {
      const { data } = await axiosInstance.post("/report/GetProfitLoss", {
        startDate,
        endDate,
      });

      setRevenues(data.revenues);
      setExpenses(data.expenses);
      setNetProfit(data.netProfit);
    } catch (error) {
      console.error("Failed to fetch Profit & Loss report:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderRows = () => {
    const allRows = [...revenues, ...expenses];
    return allRows.map((row, idx) => (
      <tr key={idx}>
        <td>{row.category}</td>
        <td>{row.accountCode}</td>
        <td>{row.accountName}</td>
        <td className="text-end">{row.amount.toFixed(2)}</td>
      </tr>
    ));
  };

  return (
    <div className="card report-card">
      <div className="card-header">Profit & Loss Report</div>

      <div className="card-body">
        {/* Filter Section */}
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

        {/* Report Table */}
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Category</th>
              <th>Account Code</th>
              <th>Account Name</th>
              <th className="text-end">Amount</th>
            </tr>
          </thead>
          <tbody>{renderRows()}</tbody>
          <tfoot>
            <tr className="table-primary">
              <th colSpan="3" className="text-end">
                Net Profit
              </th>
              <th className="text-end">{netProfit.toFixed(2)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
