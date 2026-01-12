import React, { useState, useRef } from "react";
import { useCreateSale } from "../pos/hooks/useCreateSale";
import { useCreatePurchase } from "../purchases/hooks/useCreatePurchase";
import { useLocation } from "react-router-dom";
import { Autocomplete, TextField } from "@mui/material";
import { fetchCustomers } from "../../api/customerApi";
import { fetchAccounts, getAllCashOrBankAccounts, getAllPaymentAccounts, createPayment } from '../../api/accountApi';
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useSales } from '../sales/hooks/useSales';
import { usePurchases } from '../purchases/hooks/usePurchases';
import { fetchSaleDetailsById } from '../../api/salesApi';
import PrintPreviewModal from "../../component/PrintPreviewModal";

import {
  fetchSuppliers
}
  from '../../api/supplierApi';

const PaymentPage = () => {
  const receiptRef = useRef();
  const { createPurchaseReturnMutation } = usePurchases();
  const { createSaleReturnMutation } = useSales();
  const createSaleMutation = useCreateSale();
  const createPurchaseMutation = useCreatePurchase();
  const location = useLocation();
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const payload = location.state;
  const [invoiceData, setInvoiceData] = useState(null);

  //invoice print
  const [showModal, setShowModal] = useState(false);

  const invoiceObject = {
    invoiceNo: "INV-2025-004",
    date: new Date(),
    cashier: "Admin",
    customerName: "Alice Johnson",
    customerAddress: "22 Maple Street, Dhaka",
    customerPhone: "+880177111222",
    items: [
      { productName: "Keyboard", quantity: 1, unitPrice: 50, total: 50 },
      { productName: "Mouse", quantity: 2, unitPrice: 25, total: 50 }
    ],
    subTotal: 100,
    vat: 15,
    grandTotal: 115,
    paid: 120,
    change: 5
  };
  //end print

  let paymentData;
  let transactionMasterData;

  if (payload?.payment?.transactionType == "Sale") {
    paymentData = payload.payment;
    transactionMasterData = payload.sale;
  }
  else if (payload?.payment?.transactionType == "Purchase") {
    paymentData = payload.payment;
    transactionMasterData = payload.purchase;
  }
  else if (payload?.payment?.transactionType == "PurchaseReturn") {
    paymentData = payload.payment;
    transactionMasterData = payload.purchase;
  }
  else if (payload?.payment?.transactionType == "SaleReturn") {
    paymentData = payload.payment;
    transactionMasterData = payload.sale;
  }

  const formatDate = (date) => {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  };

  const [form, setForm] = useState({
    transactionType: paymentData?.transactionType,
    transactionId: 0,
    invoiceNumber: transactionMasterData?.invoiceNumber,
    customerId: transactionMasterData?.customerId,
    supplierId: transactionMasterData?.supplierId,
    balanceDue: paymentData?.balanceDue ?? 0,
    paymentDate: formatDate(new Date()),
    paymentType: "",
    accountId: 101,
    amount: paymentData?.amount,
    totalAmount: paymentData?.amount,
    notes: paymentData?.notes,
  });

  const { data: customers, isLoading: customerLoading } = useQuery({
    queryKey: ["customers"],
    queryFn: fetchCustomers,
  });

  React.useEffect(() => {
    if (customers && customers.length > 0) {
      let customer = customers.find(c => c.customerID == transactionMasterData?.customerId)
      setSelectedCustomer(customer); // preselect by ID
    }
  }, [customers]);

  const { data: suppliers, isLoading: suppliersLoading } = useQuery({
    queryKey: ["suppliers"],
    queryFn: fetchSuppliers,
  });

  React.useEffect(() => {
    if (suppliers && suppliers.length > 0) {
      let supplier = suppliers.find(c => c.supplierId == transactionMasterData?.supplierId)
      setSelectedSupplier(supplier); // preselect by ID
    }
  }, [suppliers]);


  let queryFn;

  switch (form.transactionType) {
    case "Sale":
      queryFn = getAllCashOrBankAccounts;
      break;

    case "Purchase":
      queryFn = getAllCashOrBankAccounts; // usually same as Sale for cash/bank payment
      break;

    case "SaleReturn":
      queryFn = getAllCashOrBankAccounts; // maybe refund goes to cash/bank
      break;
    case "PurchaseReturn":
      queryFn = getAllCashOrBankAccounts; // maybe refund goes to cash/bank
      break;

    case "Payment":
    case "Expense":
    case "Salary":
    case "Investment":
    case "CashTransfer":
    case "BankToCashTransfer":
    case "Adjustment":
      queryFn = getAllPaymentAccounts;
      break;

    default:
      queryFn = fetchAccounts; // fallback for any other type
  }

  // Then use it in useQuery
  const { data: accounts, isLoading: accountsLoading } = useQuery({
    queryKey: ["accounts", form.transactionType],
    queryFn: queryFn
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const onPayeeChange = (selectedPayee) => {
    if (form.transactionType == "Sale" || form.transactionType == "SaleReturn") {
      if (selectedPayee) {
        form.balanceDue = selectedPayee.balanceDue;
      }
    }
    else if (form.transactionType == "Purchase" || form.transactionType == "PurchaseReturn") {
      if (selectedPayee) {
        form.balanceDue = selectedPayee.balanceDue;
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.transactionType == "Sale" || form.transactionType == "SaleReturn") {
      if (!selectedCustomer) {
        toast.error("Please select customer");
        return;
      }
      else {
        form.customerId = selectedCustomer.customerID;
        form.balanceDue = selectedCustomer.balanceDue;
      }
    }
    else if (form.transactionType == "Purchase" || form.transactionType == "PurchaseReturn") {
      if (!selectedSupplier) {
        toast.error("Please select supplier");
        return;
      }
      else {
        form.supplierId = selectedSupplier.supplierId;
        form.balanceDue = selectedSupplier.balanceDue;
      }
    }

    if (payload) { //payload then not call addpayment

      payload.payment = form;
      payload.payment.paymentMethod = payload.payment.paymentType;

      if (form.transactionType == "Sale") {
        await processSale(payload);
      }

      else if (form.transactionType == "Purchase") {
        await processPurchase(payload);
      }

      else if (form.transactionType == "SaleReturn") {
        await processSaleReturn(payload);
      }
      else if (form.transactionType == "PurchaseReturn") {
        await processPurchaseReturn(payload);
      }
    }
    else {
      form.paymentMethod = form.paymentType;
      await createPayment(form);
      toast.success("Payment saved successfully!");
    }
  };


  const handleReset = () => {
    setForm({
      transactionType: "",
      transactionId: "",
      customerId: "",
      supplierId: "",
      balanceDue: "0.00",
      paymentDate: "",
      paymentType: "",
      accountId: "",
      amount: "",
      notes: "",
    });
  };


  //API Calling or Mutations

  const handlePrint = () => {
    setShowModal(true);
    if (invoiceData) {

    };
  }

  const processSale = async (payload) => {
    createSaleMutation.mutate(payload, {
      onSuccess: async (saleId) => {

        payload.payment.TransactionId = saleId;
        setForm({ ...form, transactionId: saleId });
        let response = await fetchSaleDetailsById(saleId);
        setInvoiceData({ ...response, payment: payload.payment });

        console.log("invoiceData", invoiceData);
        setForm({ ...form, invoiceNumber: response.sale.invoiceNumber });
        toast.success("Sale Completed successfully!", saleId);
      },
      onError: () => toast.error("Failed to Complete!"),
    });
    console.log("Payload for new Sale", payload);
  }

  const processPurchase = async (payload) => {
    createPurchaseMutation.mutate(payload, {
      onSuccess: async (data) => {
        //payload.payment.TransactionId = data;
        //await createPayment(payload.payment);
        toast.success("Purchase Completed successfully!")
      },
      onError: () => toast.error("Failed to Complete!"),
    });
  }

  const processSaleReturn = async (payload) => {
    createSaleReturnMutation.mutate(payload, {
      onSuccess: async () => {
        //payload.payment.TransactionId = payload.saleId;
        //await createPayment(payload.payment);
        toast.success("Return Completed successfully!")
      },
      onError: () => toast.error("Failed to Complete!"),
    });
  }

  const processPurchaseReturn = async (payload) => {
    createPurchaseReturnMutation.mutate(payload, {
      onSuccess: async () => {
        //payload.payment.TransactionId = payload.purchaseId;
        //await createPayment(payload.payment);
        toast.success("Return Completed successfully!")
      },
      onError: () => toast.error("Failed to Complete!"),
    });
  }

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Payment Entry</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Transaction Context */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Transaction Type</label>
                <select
                  className="form-select"
                  name="transactionType"
                  value={form.transactionType}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select --</option>
                  <option value="Sale">Sale</option>
                  <option value="Purchase">Purchase</option>
                  <option value="SaleReturn">Sale Return</option>
                  <option value="PurchaseReturn">Purchase Return</option>
                  <option value="Expense">Expense</option>
                  <option value="Salary">Salary Payment</option>
                  <option value="Investment">Investment</option>
                  <option value="CashTransfer">Cash Transfer</option>
                  <option value="BankToCashTransfer">Bank To Cash Transfer</option>
                  <option value="Adjustment">Adjustment</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Transaction / Invoice No</label>
                <input
                  type="text"
                  className="form-control"
                  name="invoiceNumber"
                  value={form.invoiceNumber}
                  onChange={handleChange}
                  disabled={invoiceData}
                />
              </div>
            </div>

            {/* Customer / Supplier */}
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Customer</label>

                <Autocomplete
                  options={customers || []}
                  getOptionLabel={(option) => option.name} // show name in dropdown
                  value={selectedCustomer ?? null}
                  onChange={(event, newValue) => { setSelectedCustomer(newValue); onPayeeChange(newValue); }}
                  renderInput={(params) => <TextField className="form-control" {...params} />}
                  sx={{ width: 300 }}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Supplier</label>

                <Autocomplete
                  options={suppliers || []}
                  getOptionLabel={(option) => option.name} // show name in dropdown
                  value={selectedSupplier ?? null}
                  onChange={(event, newValue) => { setSelectedSupplier(newValue); onPayeeChange(newValue); }}
                  renderInput={(params) => <TextField className="form-control" {...params} />}
                  sx={{ width: 300 }}
                />
              </div>
            </div>

            {/* Balance Due */}
            <div className="mb-3">
              <label className="form-label">Balance Due</label>
              <input
                type="text"
                className="form-control"
                name="balanceDue"
                value={form.balanceDue}
                readOnly
              />
            </div>

            {/* Payment Info */}
            <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label">Payment Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="paymentDate"
                  value={form.paymentDate}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Payment Type</label>
                <select
                  className="form-select"
                  name="paymentType"
                  value={form.paymentType}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Select --</option>
                  <option value="Cash">Cash</option>
                  <option value="Bank">Bank</option>
                  <option value="Card">Card</option>
                  <option value="Mobile">Mobile Wallet</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Account</label>
                <select
                  className="form-select"
                  name="accountId"
                  value={form.accountId}
                  onChange={handleChange}
                  required
                >
                  {accounts && accounts.map(c => (
                    <option key={c.accountId} value={c.accountId}>{c.accountName}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Amount */}
            <div className="mb-3">
              <label className="form-label">Total Amount</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                name="totalAmount"
                value={form.totalAmount}
                disabled
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Payment Amount</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                name="amount"
                placeholder="Enter amount"
                value={form.amount}
                onChange={handleChange}
                required
              />
            </div>

            {/* Notes */}
            <div className="mb-3">
              <label className="form-label">Notes</label>
              <textarea
                className="form-control"
                name="notes"
                rows="2"
                placeholder="Optional notes"
                value={form.notes}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="d-flex justify-content-end">
              <button
                type="button"
                className="btn btn-success me-2"
                onClick={handlePrint}
                disabled={!invoiceData}
              >
                <i className="fa fa-print"></i> Print
              </button>
              <button
                type="button"
                className="btn btn-secondary me-2"
                onClick={handleReset}
              >
                Reset
              </button>
              <button type="submit" className="btn btn-primary">
                <i className="fa fa-save"></i> Save Payment
              </button>
            </div>
          </form>
        </div>
      </div>
      {showModal && (
        <PrintPreviewModal
          show={showModal}
          onClose={() => setShowModal(false)}
          invoice={invoiceData}
        />
      )}
    </div>
  );
};

export default PaymentPage;
