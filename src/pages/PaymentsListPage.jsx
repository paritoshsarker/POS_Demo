import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

const PaymentsListPage = () => {
  const [payments, setPayments] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [paymentType, setPaymentType] = useState("");

  const fetchPayments = async () => {
    try {
      // Build params object dynamically
      const params = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      if (paymentType) params.paymentType = paymentType;

      const { data } = await axiosInstance.get("/report/GetPayments", { params });
      setPayments(data);
    } catch (error) {
      console.error("Failed to fetch payments:", error);
    }
  };

  useEffect(() => {
    fetchPayments(); // Fetch all payments by default
  }, []);

  return (
    <div className="container-fluid p-4">
      <h1 className="mb-4">Payments</h1>

      {/* Filters */}
      <div className="row mb-3 g-2 align-items-end">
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
        <div className="col-md-3">
          <label className="form-label">Payment Type</label>
          <select
            className="form-select"
            value={paymentType}
            onChange={(e) => setPaymentType(e.target.value)}
          >
            <option value="">All</option>
            <option value="Customer">Customer</option>
            <option value="Supplier">Supplier</option>
            <option value="Expense">Expense</option>
          </select>
        </div>
        <div className="col-md-3">
          <button className="btn btn-primary w-100" onClick={fetchPayments}>
            Filter
          </button>
        </div>
      </div>

      {/* Payments Table */}
      <div className="card">
        <div className="card-body p-0">
          <table className="table table-striped mb-0">
            <thead className="table-light">
              <tr>
                <th>Payment ID</th>
                <th>Transaction Type</th>
                <th>Transaction ID</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Payment Type</th>
               {/*  <th>Reference ID</th> */}
                <th>Reference Type</th>
               {/*  <th>Customer ID</th>
                <th>Supplier ID</th> */}
                <th>Account ID</th>
                <th>Party Name</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="14" className="text-center">
                    No payments found
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p.paymentID}>
                    <td>{p.paymentID}</td>
                    <td>{p.transactionType}</td>
                    <td>{p.transactionID ?? "-"}</td>
                    <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
                    <td className="text-end">{p.amount.toLocaleString()}</td>
                    <td>{p.paymentMethod}</td>
                    <td>{p.paymentType}</td>
                 {/*    <td>{p.referenceId ?? "-"}</td> */}
                    <td>{p.referenceType ?? "-"}</td>
                   {/*  <td>{p.customerId ?? "-"}</td>
                    <td>{p.supplierId ?? "-"}</td> */}
                    <td>{p.accountId ?? "-"}</td>
                    <td>{p.partyName}</td>
                    <td>{p.notes}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentsListPage;
