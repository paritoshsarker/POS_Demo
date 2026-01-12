import React, { useState, useEffect, useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import { fetchSuppliers } from "../../api/supplierApi";
import { useProducts } from "../products/hooks/useProducts";
import { fetchAccounts } from '../../api/accountApi';
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Purchase() {
    const navigate = useNavigate();
    const [account, setAccount] = useState(101);
    const [note, setNote] = useState("");
    const { user } = useContext(AuthContext);

    const { data: products, isLoading: productsLoading } = useProducts();
    const { data: suppliers, isLoading: suppliersLoading } = useQuery({
        queryKey: ["suppliers"],
        queryFn: fetchSuppliers,
    });

    const { data: accounts, isLoading: accountsLoading } = useQuery({
        queryKey: ["accounts"],
        queryFn: fetchAccounts,
    });

    // Purchase header
    const [purchase, setPurchase] = useState({
        supplierId: 0,
        paymentMethod: "cash",
        purchaseDate: new Date().toISOString().slice(0, 10),
        totalAmount: 0,
        totalTax: 0,
        grandTotal: 0,
    });

    // Purchase detail lines
    const [details, setDetails] = useState([]);

    const addLine = () => {
        setDetails([
            ...details,
            { 
                productId: null,
                productName: "",
                qty: 1,
                purchasePrice: "",
                totalPrice: 0,
                taxRate: 0,
                taxAmount: 0,
                lastCost: 0,
            },
        ]);
    };

    const handleLineChange = (index, field, value) => {
        const newDetails = [...details];
        newDetails[index][field] = value;

        if (field === "productId") {
            const product = products.find((p) => p.productId === value);
            if (product) {
                newDetails[index].productName = product.productName;
                newDetails[index].lastCost = product.costPrice || 0;
                newDetails[index].taxRate = product.taxRate || 0; // default tax from product
                newDetails[index].purchasePrice = "";
                newDetails[index].totalPrice = 0;
                newDetails[index].taxAmount = 0;
            }
        }

        if (field === "qty" || field === "purchasePrice") {
            const qty = parseFloat(newDetails[index].qty) || 0;
            const price = parseFloat(newDetails[index].purchasePrice) || 0;
            const taxRate = parseFloat(newDetails[index].taxRate) || 0;

            const subtotal = qty * price;
            const taxAmount = subtotal * (taxRate / 100);

            newDetails[index].totalPrice = subtotal;
            newDetails[index].taxAmount = taxAmount;
        }

        setDetails(newDetails);
    };

    const removeLine = (index) => {
        setDetails(details.filter((_, i) => i !== index));
    };

    const GoToPayment = (purchaseDetails) => {
        navigate("/payment", { state: purchaseDetails });
    };

    // Recalculate totals
    useEffect(() => {
        const subtotal = details.reduce((sum, d) => sum + (d.totalPrice || 0), 0);
        const totalTax = details.reduce((sum, d) => sum + (d.taxAmount || 0), 0);
        const grandTotal = subtotal + totalTax;

        setPurchase((prev) => ({
            ...prev,
            totalAmount: subtotal,
            totalTax,
            grandTotal
        }));
    }, [details]);

    const handleSave = () => {
        if (!purchase.supplierId) {
            toast.error("Please select supplier");
            return;
        }

        for (let i = 0; i < details.length; i++) {
            if (!details[i].purchasePrice || details[i].purchasePrice <= 0) {
                toast.error(`Enter purchase price for line ${i + 1}`);
                return;
            }
        }

        const paymentData = {
            paymentMethod: purchase.paymentMethod,
            amount: purchase.grandTotal,
            accountId: Number(account),
            notes: note,
            transactionType: "Purchase"
        };

        const purchaseData = {
            purchaseId: 0,
            supplierId: purchase.supplierId,
            userId: user.id,
            totalAmount: purchase.totalAmount,
            totalTax: purchase.totalTax,
            grandTotal: purchase.grandTotal,
            paymentType: purchase.paymentMethod,
        };

        const purchaseDetailsData = details.map(item => ({
            productId: item.productId,
            quantity: item.qty,
            unitPrice: parseFloat(item.purchasePrice),
            taxRate: item.taxRate,
            taxAmount: item.taxAmount,
            totalPrice: item.totalPrice
        }));

        const purchaseFinalData = {
            purchase: purchaseData,
            purchaseDetails: purchaseDetailsData,
            payment: paymentData
        };

        GoToPayment(purchaseFinalData);
    };

    return (
        <div className="container mt-4">
            <h3>New Purchase</h3>

            {/* Purchase Header */}
            <div className="row mb-3">
                <div className="col-md-4 mb-2">
                    <label className="form-label">Supplier</label>
                    <Autocomplete
                        options={suppliers || []}
                        loading={suppliersLoading}
                        getOptionLabel={(option) => option.name || ""}
                        value={suppliers?.find((s) => s.supplierId === purchase.supplierId) || null}
                        onChange={(_, newValue) =>
                            setPurchase({ ...purchase, supplierId: newValue?.supplierId || "" })
                        }
                        renderInput={(params) => (
                            <TextField {...params} size="small" placeholder="Select Supplier" />
                        )}
                    />
                </div>

                <div className="col-md-4 mb-2">
                    <label className="form-label">Purchase Date</label>
                    <input
                        type="date"
                        className="form-control"
                        value={purchase.purchaseDate}
                        onChange={(e) =>
                            setPurchase({ ...purchase, purchaseDate: e.target.value })
                        }
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label">Payment Note</label>
                    <textarea
                        className="form-control"
                        rows="2"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    ></textarea>
                </div>
            </div>

            {/* Items Table */}
            <table className="table table-bordered table-sm">
                <thead className="table-light">
                    <tr>
                        <th width="25%">Product</th>
                        <th>Qty</th>
                        <th>Purchase Price</th>
                        <th>VAT %</th>
                        <th>VAT Amt</th>
                        <th>Subtotal</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {details.map((d, i) => (
                        <tr key={i}>
                            <td>
                                <Autocomplete
                                    options={products || []}
                                    loading={productsLoading}
                                    getOptionLabel={(option) => option.productName || ""}
                                    value={products?.find((p) => p.productId === d.productId) || null}
                                    onChange={(_, newValue) =>
                                        handleLineChange(i, "productId", newValue?.productId || null)
                                    }
                                    renderInput={(params) => (
                                        <TextField {...params} size="small" placeholder="Select Product" />
                                    )}
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    className="form-control form-control-sm"
                                    value={d.qty}
                                    onChange={(e) =>
                                        handleLineChange(i, "qty", Number(e.target.value))
                                    }
                                />
                            </td>
                            <td>
                                <input
                                    type="number"
                                    className="form-control form-control-sm"
                                    value={d.purchasePrice}
                                    onChange={(e) =>
                                        handleLineChange(i, "purchasePrice", e.target.value)
                                    }
                                    placeholder="Enter supplier price"
                                />
                            </td>
                            <td>{d.taxRate}%</td>
                            <td>{d.taxAmount.toFixed(2)}</td>
                            <td>{d.totalPrice.toFixed(2)}</td>
                            <td>
                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => removeLine(i)}
                                >
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button className="btn btn-outline-primary btn-sm mb-3" onClick={addLine}>
                + Add Product
            </button>

            {/* Totals */}
            <div className="text-end">
                <h6>Subtotal: {purchase.totalAmount.toFixed(2)}</h6>
                <h6>VAT: {purchase.totalTax.toFixed(2)}</h6>
                <h5>Grand Total: {purchase.grandTotal.toFixed(2)}</h5>
            </div>

            <div className="text-end mt-3">
                <button className="btn btn-success" onClick={handleSave}>
                    Next
                </button>
            </div>
        </div>
    );
}
