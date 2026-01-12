import React, { forwardRef } from "react";

// Use forwardRef to allow modal to access this component for printing
const SaleInvoice = forwardRef(({ invoice }, ref) => {
  return (
    <div ref={ref}>
      <div className="text-center mb-3">
        <h1>My POS Company</h1>
        <p>123 Main Street, Dhaka, Bangladesh<br />
        Phone: +880-123456789 | Email: info@mypos.com</p>
        <hr />
      </div>

      <div className="d-flex justify-content-between mb-3">
        <div>
          <h5>Bill To:</h5>
          <p>
            {invoice.customerName}<br />
            {invoice.customerAddress}<br />
            {invoice.customerPhone}
          </p>
        </div>
        <div>
          <h5>Invoice Details:</h5>
          <p>
            <b>Invoice #:</b> {invoice.invoiceNo}<br />
            <b>Date:</b> {invoice.date.toLocaleDateString()}<br />
            <b>Cashier:</b> {invoice.cashier}
          </p>
        </div>
      </div>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>#</th>
            <th>Description</th>
            <th>Qty</th>
            <th>Unit Price</th>
            <th>Line Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{item.productName}</td>
              <td>{item.quantity}</td>
              <td>${item.unitPrice.toFixed(2)}</td>
              <td>${item.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="d-flex justify-content-end">
        <table className="table table-sm w-50">
          <tbody>
            <tr>
              <th>Subtotal:</th>
              <td>${invoice.subTotal.toFixed(2)}</td>
            </tr>
            <tr>
              <th>VAT (15%):</th>
              <td>${invoice.vat.toFixed(2)}</td>
            </tr>
            <tr className="table-secondary">
              <th>Grand Total:</th>
              <td><b>${invoice.grandTotal.toFixed(2)}</b></td>
            </tr>
            <tr>
              <th>Paid:</th>
              <td>${invoice.paid.toFixed(2)}</td>
            </tr>
            <tr>
              <th>Change:</th>
              <td>${invoice.change.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="text-center mt-5">
        <p><b>Thank you for your business!</b></p>
      </div>
    </div>
  );
});

export default SaleInvoice;
