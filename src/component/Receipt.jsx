import React,{forwardRef} from "react";
import "./Receipt.css"; // CSS file for styling

const Receipt = forwardRef(({ invoice }, ref) => {
  const { sale,saleDetails, payment } = invoice;

  const calculateSubtotal = () =>
    saleDetails.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

  const calculateTax = (subtotal, taxRate = 0.10) => subtotal * taxRate;

  const calculateTotal = () => calculateSubtotal() + calculateTax(calculateSubtotal());

  return (
    <div   ref={ref} className="receipt">
      <div className="receipt-header">
        <h2>My Business</h2>
        <p>22 Street Road,Central Africa</p>
        <p>Phone: 443554535</p>
        <hr />
        <p>Invoice: {sale.invoiceNumber}</p>
        <p>Date: {sale.saleDate}</p>
      </div>

      <div className="receipt-body">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {saleDetails.map((item, idx) => (
              <tr key={idx}>
                <td>{item.productName}</td>
                <td>{item.quantity}</td>
                <td>{item.unitPrice}</td>
                <td>{item.quantity * item.unitPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <hr />
        <div className="totals">
          <p>Subtotal: {calculateSubtotal().toFixed(2)}</p>
          <p>Tax (10%): {sale.tax.toFixed(2)}</p>
          <p>Discount: {(sale.discount).toFixed(2)}</p>
          <p>Total: {sale.totalAmount.toFixed(2)}</p>
        </div>
        <hr />
        <div className="payment">
          <p>Payment: {payment.paymentMethod}</p>
          <p>Paid: {payment.amount}</p>
          
        </div>
      </div>

      <div className="receipt-footer">
        <p>Thank you for shopping!</p>
        <p>www.opensuse.com</p>
      </div>
    </div>
  );
});

export default Receipt;
