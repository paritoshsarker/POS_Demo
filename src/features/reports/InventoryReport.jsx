import React, { useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";

const InventoryReport = () => {
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    productId: "",
    categoryId: "",
  });

  const [data, setData] = useState([]);
  const [activeTab, setActiveTab] = useState("StockOnHand");

  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFilters((prev) => ({ ...prev, [id]: value }));
  };

  // Load report from API
  const loadReport = async (e) => {
    if (e) e.preventDefault();
    try {
        const filter = {
          startDate: filters.startDate || null,
          endDate: filters.endDate || null,
          productId: filters.productId || null,
          categoryId: filters.categoryId || null,
        };

      const response = await axiosInstance.post("/report/GetInventoryReport", filter);
      setData(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Error loading inventory report", err);
      setData([]);
    }
  };

  // Filter data by selected tab
  const filteredData = Array.isArray(data)
    ? data.filter((row) => row.reportType === activeTab)
    : [];

  // Totals (only numeric columns)
  const totals = filteredData.reduce(
    (acc, row) => {
      acc.stockQty += row.stockQty || 0;
      acc.opening += row.openingStock || 0;
      acc.purchased += row.purchasedQty || 0;
      acc.sold += row.soldQty || 0;
      return acc;
    },
    { stockQty: 0, opening: 0, purchased: 0, sold: 0 }
  );

  // CSV Export
  const exportCSV = () => {
    if (!filteredData.length) return;
    const headers = Object.keys(filteredData[0]);
    const rows = filteredData.map((row) =>
      headers.map((h) => `"${row[h] ?? ""}"`).join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `inventory_report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Auto-fill default dates (optional)
  useEffect(() => {
    const today = new Date();
    const past = new Date();
    past.setMonth(past.getMonth() - 1);
    setFilters((prev) => ({
      ...prev,
      startDate: past.toISOString().slice(0, 10),
      endDate: today.toISOString().slice(0, 10),
    }));
  }, []);

  return (
    <div className="container">
      <h1 className="mb-3">Inventory Report (Unified)</h1>

      {/* Filter Form */}
      <form className="row g-3 align-items-end" onSubmit={loadReport}>
        <div className="col-sm-3">
          <label className="form-label">Start Date</label>
          <input
            type="date"
            id="startDate"
            className="form-control"
            value={filters.startDate}
            onChange={handleChange}
          />
        </div>
        <div className="col-sm-3">
          <label className="form-label">End Date</label>
          <input
            type="date"
            id="endDate"
            className="form-control"
            value={filters.endDate}
            onChange={handleChange}
          />
        </div>
        <div className="col-sm-2">
          <label className="form-label">Product Id</label>
          <input
            type="number"
            id="productId"
            className="form-control"
            placeholder="optional"
            value={filters.productId}
            onChange={handleChange}
          />
        </div>
        <div className="col-sm-2">
          <label className="form-label">Category Id</label>
          <input
            type="number"
            id="categoryId"
            className="form-control"
            placeholder="optional"
            value={filters.categoryId}
            onChange={handleChange}
          />
        </div>
        <div className="col-sm-2 d-grid">
          <button className="btn btn-primary">Load Report</button>
        </div>
      </form>

      {/* Tabs & Export */}
      <div className="mt-3 d-flex justify-content-between">
        <div className="btn-group" role="group">
          {["StockOnHand", "Movement", "LowStock"].map((tab) => (
            <button
              key={tab}
              className={`btn btn-outline-secondary ${
                activeTab === tab ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="btn btn-sm btn-success" onClick={exportCSV}>
          Export CSV
        </button>
      </div>

      {/* Report Table */}
      <div className="table-responsive table-fixed mt-3">
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Product</th>
              {activeTab === "StockOnHand" && <th>StockQty</th>}
              {activeTab === "StockOnHand" && <th>ReorderLevel</th>}
              {activeTab === "Movement" && <th>OpeningStock</th>}
              {activeTab === "Movement" && <th>PurchasedQty</th>}
              {activeTab === "Movement" && <th>SoldQty</th>}
              {activeTab === "LowStock" && <th>StockQty</th>}
              {activeTab === "LowStock" && <th>Threshold</th>}
            </tr>
          </thead>
          <tbody>
            {filteredData.length === 0 && (
              <tr>
                <td colSpan="10" className="text-center">
                  No data
                </td>
              </tr>
            )}
            {filteredData.map((row, idx) => (
              <tr key={idx}>
                <td>{row.label}</td>
                {activeTab === "StockOnHand" && <td>{row.stockQty}</td>}
                {activeTab === "StockOnHand" && <td>{row.threshold}</td>}
                {activeTab === "Movement" && <td>{row.openingStock}</td>}
                {activeTab === "Movement" && <td>{row.purchasedQty}</td>}
                {activeTab === "Movement" && <td>{row.soldQty}</td>}
                {activeTab === "LowStock" && <td>{row.stockQty}</td>}
                {activeTab === "LowStock" && <td>{row.threshold}</td>}
              </tr>
            ))}
          </tbody>
          <tfoot className="table-secondary">
            <tr>
              <th>Totals</th>
              {activeTab === "StockOnHand" && <th>{totals.stockQty}</th>}
              {activeTab === "StockOnHand" && <th>-</th>}
              {activeTab === "Movement" && <th>{totals.opening}</th>}
              {activeTab === "Movement" && <th>{totals.purchased}</th>}
              {activeTab === "Movement" && <th>{totals.sold}</th>}
              {activeTab === "LowStock" && <th>{totals.stockQty}</th>}
              {activeTab === "LowStock" && <th>-</th>}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default InventoryReport;
