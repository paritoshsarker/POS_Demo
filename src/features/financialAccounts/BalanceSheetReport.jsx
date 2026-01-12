import React, { useState } from "react";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";

export default function BalanceSheetReport() {
  const [asOfDate, setAsOfDate] = useState("");
  const [assets, setAssets] = useState([]);
  const [liabilities, setLiabilities] = useState([]);
  const [equity, setEquity] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    if (!asOfDate) return;

    setLoading(true);
    try {
      const { data } = await axiosInstance.post("/report/GetBalanceSheet", {
        asOfDate,
      });

      setAssets(data.assets);
      setLiabilities(data.liabilities);
      setEquity(data.equity);
    } catch (error) {
      console.error("Failed to fetch Balance Sheet:", error);
    } finally {
      setLoading(false);
    }
  };

  const renderRows = (rows) =>
    rows.map((row, idx) => (
      <tr key={idx}>
        <td>{row.category}</td>
        <td>{row.accountCode}</td>
        <td>{row.accountName}</td>
        <td className="text-end">{row.balance?.toFixed(2)}</td>
      </tr>
    ));

  return (
    <div className="card report-card">
      <div className="card-header">Balance Sheet</div>
      <div className="card-body">
        <div className="mb-3 row g-2 align-items-end">
          <div className="col-auto">
            <label htmlFor="asOfDate" className="form-label">
              As of Date
            </label>
            <input
              type="date"
              id="asOfDate"
              className="form-control"
              value={asOfDate}
              onChange={(e) => setAsOfDate(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <button
              className="btn btn-primary"
              onClick={fetchReport}
              disabled={!asOfDate || loading}
            >
              {loading ? "Loading..." : "Generate Report"}
            </button>
          </div>
        </div>

        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Category</th>
              <th>Account Code</th>
              <th>Account Name</th>
              <th className="text-end">Balance</th>
            </tr>
          </thead>
          <tbody>
            {renderRows(assets)}
            {renderRows(liabilities)}
            {renderRows(equity)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
