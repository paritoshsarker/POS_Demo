import React, { useRef } from "react";
import SaleInvoice from "./SaleInvoice";

const PrintPreviewModal = ({ show, onClose, invoice }) => {
  const invoiceRef = useRef();

  const handlePrint = () => {
    const printContents = invoiceRef.current.innerHTML;
    const newWin = window.open("", "_blank", "width=800,height=1000");
    newWin.document.open();
    newWin.document.write(`
      <html>
        <head>
          <title>Invoice</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f8f8f8; }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          ${printContents}
        </body>
      </html>
    `);
    newWin.document.close();
  };

  return (
    <div className={`modal fade ${show ? "show d-block" : ""}`} tabIndex="-1">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Invoice Preview</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <SaleInvoice ref={invoiceRef} invoice={invoice} />
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Close</button>
            <button className="btn btn-primary" onClick={handlePrint}>Print</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintPreviewModal;
