import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axiosInstance from "../../api/axiosInstance";
import { getAllPaymentAccounts } from '../../api/accountApi';

const CashTransferForm = () => {
    const [source, setSource] = useState("");
    const [destination, setDestination] = useState("");
    const [amount, setAmount] = useState(0);
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
    const [notes, setNotes] = useState("");
    const [paymentType, setPaymentType] = useState("Cash"); // New state for PaymentType

    const { data: accounts, isLoading: accountsLoading } = useQuery({
        queryKey: ["accounts"],
        queryFn: getAllPaymentAccounts
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!source || !destination) {
            toast.error("Please select both source and destination accounts.");
            return;
        }

        if (source === destination) {
            toast.error("Source and destination cannot be the same.");
            return;
        }

        if (amount <= 0) {
            toast.error("Amount must be greater than zero.");
            return;
        }

        try {
            await axiosInstance.post("/FinancialAccount/cash-transfer", {
                SourceAccountId: source,
                DestinationAccountId: destination,
                Amount: amount,
                PaymentDate: date,
                Notes: notes,
                PaymentType: paymentType,
                FiscalYearId: 1
            });

            toast.success("Cash transfer successful!");
            // Reset form
            setSource("");
            setDestination("");
            setAmount(0);
            setNotes("");
            setPaymentType("Cash");
            setDate(new Date().toISOString().split("T")[0]);
        } catch (error) {
            console.error(error);
            toast.error("Failed to perform cash transfer.");
        }
    };

    if (accountsLoading) return <p>Loading accounts...</p>;

    return (
        <div className="container mt-4">
            <div className="card shadow-sm">
                <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">Cash Transfer</h5>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label>Source Account</label>
                            <select className="form-select" value={source} onChange={(e) => setSource(e.target.value)}>
                                <option value="">Select</option>
                                {accounts && accounts.map(c => (
                                    <option key={c.accountId} value={c.accountId}>{c.accountName}</option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-3">
                            <label>Destination Account</label>
                            <select className="form-select" value={destination} onChange={(e) => setDestination(e.target.value)}>
                                <option value="">Select</option>
                                {accounts && accounts.map(c => (
                                    <option key={c.accountId} value={c.accountId}>{c.accountName}</option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Payment Type</label>
                            <select
                                className="form-select"
                                value={paymentType}
                                onChange={(e) => setPaymentType(e.target.value)}
                                required
                            >
                                <option value="">-- Select --</option>
                                <option value="Cash">Cash</option>
                                <option value="Bank">Bank</option>
                                <option value="Card">Card</option>
                                <option value="Mobile">Mobile Wallet</option>
                            </select>
                        </div>

                        <div className="mb-3">
                            <label>Amount</label>
                            <input type="number" className="form-control" value={amount} onChange={(e) => setAmount(e.target.value)} />
                        </div>

                        <div className="mb-3">
                            <label>Date</label>
                            <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
                        </div>

                        <div className="mb-3">
                            <label>Notes</label>
                            <textarea className="form-control" value={notes} onChange={(e) => setNotes(e.target.value)} />
                        </div>

                        <button className="btn btn-primary">Transfer</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CashTransferForm;
