import React, { useEffect, useState } from "react";
import axiosInstance from '../../api/axiosInstance';

const StockInOutReport = () => {
  const today = new Date().toISOString().split("T")[0];
  const firstDay = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    .toISOString()
    .split("T")[0];

  const [startDate, setStartDate] = useState(firstDay);
  const [endDate, setEndDate] = useState(today);
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/report/stock-in-out", {
        params: { startDate, endDate }
      });
      setReport(response.data);
    } catch (error) {
      console.error("Error fetching report", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Stock In/Out Report</h2>

      {/* Filter Section */}
      <form
        className="row g-3 mb-3"
        onSubmit={(e) => {
          e.preventDefault();
          fetchReport();
        }}
      >
        <div className="col-md-3">
          <label className="form-label">Start Date</label>
          <input
            type="date"
            className="form-control"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">End Date</label>
          <input
            type="date"
            className="form-control"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div className="col-md-2 d-flex align-items-end">
          <button type="submit" className="btn btn-primary w-100">
            Filter
          </button>
        </div>
      </form>

      {/* Report Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Product</th>
              <th>Stock In</th>
              <th>Stock Out</th>
              <th>Current Stock</th>
            </tr>
          </thead>
          <tbody>
            {report.length > 0 ? (
              report.map((item) => (
                <tr key={item.productId}>
                  <td>{item.productName}</td>
                  <td>{item.stockIn}</td>
                  <td>{item.stockOut}</td>
                  <td>{item.currentStock}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StockInOutReport;
