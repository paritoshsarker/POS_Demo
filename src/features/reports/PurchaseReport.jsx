import React, { useState, useEffect } from "react";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";

const PurchaseReport = () => {
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    productId: "",
    categoryId: "",
  });
  const [data, setData] = useState([]);
  const [activeTab, setActiveTab] = useState("All");

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFilters((prev) => ({ ...prev, [id]: value }));
  };

  const loadReport = async (e) => {
    e.preventDefault();
    try {
        const filter ={
          startDate: filters.startDate || null,
          endDate: filters.endDate || null,
          productId: filters.productId || null,
          categoryId: filters.categoryId || null,
        };

      const response = await axiosInstance.post("/report/GetPurchaseReport",filter);
      console.log(response);
      setData(response.data || []);
    } catch (err) {
      console.error("Error loading report", err);
    }
  };

  const filteredData =
    activeTab === "All"
      ? data
      : data.filter((d) => d.reportType === activeTab);

  const totals = filteredData.reduce(
    (acc, row) => {
      acc.qty += row.totalQuantity || 0;
      acc.sales += row.totalSales || 0;
      acc.inv += row.totalInvoices || 0;
      return acc;
    },
    { qty: 0, sales: 0, inv: 0 }
  );

  const exportCSV = () => {
    if (!filteredData.length) return;
    const headers = [
      "ReportType",
      "Label",
      "TotalQuantity",
      "TotalSales",
      "TotalInvoices",
    ];
    const rows = filteredData.map((row) =>
      [row.reportType, row.label, row.totalQuantity, row.totalSales, row.totalInvoices].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sales_report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container">
      <h1 className="mb-3">Purchase Report</h1>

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

      {/* Tabs and Export */}
      <div className="mt-3 d-flex justify-content-between">
        <div className="btn-group" role="group">
          {["All", "ByDate", "ByProduct", "ByCategory"].map((tab) => (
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
        <button onClick={exportCSV} className="btn btn-sm btn-success">
          Export CSV
        </button>
      </div>

      {/* Report Table */}
      <div className="table-responsive table-fixed mt-3">
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>ReportType</th>
              <th>Label</th>
              <th className="text-end">TotalQuantity</th>
              <th className="text-end">TotalAmount</th>
              <th className="text-end">TotalInvoices</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, idx) => (
              <tr key={idx}>
                <td>{row.reportType}</td>
                <td>{row.label}</td>
                <td className="text-end">{row.totalQuantity}</td>
                <td className="text-end">{row.totalSales}</td>
                <td className="text-end">{row.totalInvoices}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="table-secondary">
            <tr>
              <th colSpan="2">Totals</th>
              <th className="text-end">{totals.qty}</th>
              <th className="text-end">{totals.sales}</th>
              <th className="text-end">{totals.inv}</th>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default PurchaseReport;
