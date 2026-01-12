import React, { useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../api/axiosInstance";

const OpeningBalanceForm = () => {
    const [cashAmount, setCashAmount] = useState("");
    const [bankAmount, setBankAmount] = useState("");
    const [stockBalances, setStockBalances] = useState([
        { productId: "", quantity: "", unitCost: "" }
    ]);
    const [loading, setLoading] = useState(false);

    // Add new stock row
    const addStockRow = () => {
        setStockBalances([...stockBalances, { productId: "", quantity: "", unitCost: "" }]);
    };

    // Handle stock input change
    const handleStockChange = (index, field, value) => {
        const updated = [...stockBalances];
        updated[index][field] = value;
        setStockBalances(updated);
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            cashAmount: parseFloat(cashAmount || 0),
            bankAmount: parseFloat(bankAmount || 0),
            StockItems: stockBalances
                .filter(s => s.productId && s.quantity && s.unitCost)
                .map(s => ({
                    productId: parseInt(s.productId),
                    quantity: parseInt(s.quantity),
                    unitCost: parseFloat(s.unitCost)
                }))
        };

        try {
            const response = await axiosInstance.post("/FinancialAccount/SaveOpeningBalances", payload);
            toast.success("Opening balances saved.")
            //console.log(`Opening balances saved. Journal Entry ID: ${response.data}`);
            // Reset form
            setCashAmount("");
            setBankAmount("");
            setStockBalances([{ productId: "", quantity: "", unitCost: "" }]);
        } catch (error) {
            if (error.response.data.includes("Opening balance already exists for fiscal year"))
                toast.error("Opening balance already exists for the current fiscal year");
            else
                toast.error("Failed to save opening balances.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <h3>Opening Balance Entry</h3>
            <form onSubmit={handleSubmit}>
                {/* Cash */}
                <div className="mb-3">
                    <label className="form-label">Cash Opening Balance</label>
                    <input
                        type="number"
                        className="form-control"
                        value={cashAmount}
                        onChange={(e) => setCashAmount(e.target.value)}
                        placeholder="Enter Cash Amount"
                    />
                </div>

                {/* Bank */}
                <div className="mb-3">
                    <label className="form-label">Bank Opening Balance</label>
                    <input
                        type="number"
                        className="form-control"
                        value={bankAmount}
                        onChange={(e) => setBankAmount(e.target.value)}
                        placeholder="Enter Bank Amount"
                    />
                </div>

                {/* Stock */}
                {/*         <div className="mb-3">
          <label className="form-label">Stock Opening Balances</label>
          {stockBalances.map((stock, index) => (
            <div className="row mb-2" key={index}>
              <div className="col">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Product ID"
                  value={stock.productId}
                  onChange={(e) => handleStockChange(index, "productId", e.target.value)}
                  required
                />
              </div>
              <div className="col">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Quantity"
                  value={stock.quantity}
                  onChange={(e) => handleStockChange(index, "quantity", e.target.value)}
                  required
                />
              </div>
              <div className="col">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Unit Cost"
                  value={stock.unitCost}
                  onChange={(e) => handleStockChange(index, "unitCost", e.target.value)}
                  required
                />
              </div>
            </div>
          ))}
          <button type="button" className="btn btn-sm btn-secondary" onClick={addStockRow}>
            Add Product
          </button>
        </div> */}

                {/* Submit */}
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Saving..." : "Save Opening Balances"}
                </button>
            </form>
        </div>
    );
};

export default OpeningBalanceForm;
