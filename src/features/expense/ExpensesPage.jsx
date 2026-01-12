import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../../api/axiosInstance";

// Fetch expenses from backend
const fetchAccounts = async () => {
    const { data } = await axiosInstance.get("/FinancialAccount/GetAllCashOrBankAccounts");
    return data;
};

const fetchExpenses = async () => {
    const { data } = await axiosInstance.get("/FinancialAccount/expenses");
    return data;
};

// Create new expense
const createExpense = async (expense) => {
    const { data } = await axios.post("/api/expenses", expense);
    return data;
};

export default function ExpensesPage() {
    const queryClient = useQueryClient();

    const [form, setForm] = useState({
        categoryId: 1,
        payee: "",
        amount: 0,
        accountId: 1,
        expenseDate: new Date().toISOString().slice(0, 10),
        notes: "",
    });

    const { data: expenses, isLoading } = useQuery({
        queryKey: ["expenses"], 
        queryFn: fetchExpenses
    });

    const { data: accounts, isAccountLoading  } = useQuery({
        queryKey: ["accounts"], 
        queryFn: fetchAccounts
    });


    const mutation = useMutation(
        {mutationFn:createExpense,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['expenses'] });
            setForm({
                categoryId: 1,
                payee: "",
                amount: 0,
                accountId: 1,
                expenseDate: new Date().toISOString().slice(0, 10),
                notes: "",
            });
        },
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        mutation.mutate(form);
    };

    return (
        <div className="container mt-4">
            <h2>Expenses</h2>

            {/* Expense Form */}
            <div className="card mb-4">
                <div className="card-header">Add New Expense</div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row mb-3">
                            <div className="col-md-4">
                                <label>Category</label>
                                <select
                                    name="categoryId"
                                    className="form-select"
                                    value={form.categoryId}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value={1}>Office Expense</option>
                                    <option value={2}>Fixed Expense</option>
                                    <option value={3}>Miscellaneous</option>
                                </select>
                            </div>

                            <div className="col-md-4">
                                <label>Payee / Vendor</label>
                                <input
                                    type="text"
                                    name="payee"
                                    className="form-control"
                                    value={form.payee}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-4">
                                <label>Amount</label>
                                <input
                                    type="number"
                                    name="amount"
                                    className="form-control"
                                    value={form.amount}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-4">
                                <label>Account</label>
                                <select
                                    name="accountId"
                                    className="form-select"
                                    value={form.accountId}
                                    onChange={handleChange}
                                    required
                                >
                                    {accounts?.map(acc => (
                                        <option key={acc.accountId} value={acc.accountId}>
                                            {acc.accountName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-4">
                                <label>Date</label>
                                <input
                                    type="date"
                                    name="expenseDate"
                                    className="form-control"
                                    value={form.expenseDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label>Notes</label>
                            <textarea
                                name="notes"
                                className="form-control"
                                value={form.notes}
                                onChange={handleChange}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary">
                            {mutation.isLoading ? "Saving..." : "Save Expense"}
                        </button>
                    </form>
                </div>
            </div>

            {/* Expenses List */}
            <div className="card">
                <div className="card-header">Expense Records</div>
                <div className="card-body p-0">
                    {isLoading ? (
                        <p className="p-3">Loading...</p>
                    ) : (
                        <table className="table table-striped mb-0">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Category</th>
                                    <th>Payee</th>
                                    <th>Account</th>
                                    <th>Amount</th>
                                    <th>Notes</th>
                                </tr>
                            </thead>
                            <tbody>
                                {expenses?.map((e) => (
                                    <tr key={e.expenseId}>
                                        <td>{new Date(e.expenseDate).toLocaleDateString()}</td>
                                        <td>{e.categoryName}</td>
                                        <td>{e.payee}</td>
                                        <td>{e.accountName}</td>
                                        <td>{e.amount.toFixed(2)}</td>
                                        <td>{e.notes}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
