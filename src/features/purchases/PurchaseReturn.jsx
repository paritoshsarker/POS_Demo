import React, { useState, useEffect, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchPurchaseDetailsById } from '../../api/purchaseApi';
import { fetchAccounts } from '../../api/accountApi';
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

function PurchaseReturn() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user } = useContext(AuthContext);

    const [account, setAccount] = useState(101);
    const [reason, setReason] = useState('Damaged');
    const [items, setItems] = useState([]);
    const [purchase, setPurchase] = useState({});

    // Fetch purchase details
    const { data: selectedPurchase, isLoading } = useQuery({
        queryKey: ["purchase", id],
        queryFn: () => fetchPurchaseDetailsById(id),
    });

    // Fetch accounts (optional for selection)
    const { data: accounts, isLoading: accountsLoading } = useQuery({
        queryKey: ["accounts"],
        queryFn: fetchAccounts,
    });

    useEffect(() => {
        if (selectedPurchase?.purchaseDetails) {
            setItems(selectedPurchase.purchaseDetails.map(item => ({
                ...item,
                returnQty: item.returnQty ?? 0,
                taxRate: item.taxRate ?? 0  // ensure each item has a taxRate
            })));
        }
        setPurchase(selectedPurchase?.purchase || {});
    }, [selectedPurchase]);

    if (isLoading || accountsLoading) return "Loading...";

    const handleQtyChange = (purchaseDetailId, value) => {
        setItems(prev =>
            prev.map(item =>
                item.purchaseDetailId === purchaseDetailId
                    ? { ...item, returnQty: Math.min(item.quantity, Math.max(0, value)) }
                    : item
            )
        );
    };

    // Subtotal without VAT
    const subtotal = items.reduce((sum, i) => sum + i.returnQty * i.unitPrice, 0);

    // VAT per product
    const totalVat = items.reduce((sum, i) => sum + i.returnQty * i.unitPrice * (i.taxRate / 100), 0);

    // Grand total
    const grandTotal = subtotal + totalVat;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedPurchase?.purchase) {
            toast.error("Something went wrong.");
            return;
        }

        const returnItems = items
            .filter(i => i.returnQty > 0)
            .map(i => ({
                productId: i.productId,
                quantity: i.returnQty,
                unitPrice: i.unitPrice,
                taxRate: i.taxRate,
                taxAmount: i.returnQty * i.unitPrice * (i.taxRate / 100)
            }));

        const purchaseReturnData = {
            purchaseId: selectedPurchase.purchase.purchaseId,
            processedBy: user.id,
            accountId: account,
            reason,
            subtotal,
            totalVat,
            grandTotal,
            returnedItems: returnItems,
            payment: {
                transactionType: "PurchaseReturn",
                amount: grandTotal
            },
            purchase: selectedPurchase.purchase
        };

        console.log("Purchase Return Payload:", purchaseReturnData);
        navigate("/payment", { state: purchaseReturnData });
    };

    return (
        <div className='container-fluid py-4'>
            <div className="row">
                {/* Left Column - Invoice + Items */}
                <div className="col-lg-8">
                    <div className="card mb-4">
                        <div className="card-body">
                            <h5>Invoice #{purchase.purchaseInvoiceNumber}</h5>
                            <p>Supplier: {purchase.supplierName}</p>
                            <p>Date: {purchase.purchaseDate}</p>
                            <p>Payment: {purchase.paymentType}</p>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-body p-0">
                            <table className="table table-striped mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>Item</th>
                                        <th>Qty Purchased</th>
                                        <th>Return Qty</th>
                                        <th>Unit Price</th>
                                        <th>VAT %</th>
                                        <th>Line Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map(item => (
                                        <tr key={item.purchaseDetailId}>
                                            <td>{item.productName}</td>
                                            <td>{item.quantity}</td>
                                            <td style={{ maxWidth: "100px" }}>
                                                <input
                                                    type="number"
                                                    className="form-control form-control-sm"
                                                    value={item.returnQty}
                                                    min="0"
                                                    max={item.quantity}
                                                    onChange={e => handleQtyChange(item.purchaseDetailId, parseInt(e.target.value) || 0)}
                                                />
                                            </td>
                                            <td>${item.unitPrice.toFixed(2)}</td>
                                            <td>{item.taxRate}%</td>
                                            <td>${(item.returnQty * item.unitPrice * (1 + item.taxRate / 100)).toFixed(2)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column - Return Summary */}
                <div className="col-lg-4">
                    <div className="card">
                        <div className="card-body">
                            <h5>Return Summary</h5>
                            <div className="d-flex justify-content-between">
                                <span>Subtotal:</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between">
                                <span>Total VAT:</span>
                                <span>${totalVat.toFixed(2)}</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between fw-bold">
                                <span>Grand Total:</span>
                                <span>${grandTotal.toFixed(2)}</span>
                            </div>

                            <div className="mt-3">
                                <label className="form-label">Return Reason</label>
                                <select className="form-select" onChange={e => setReason(e.target.value)}>
                                    <option value="Damaged">Damaged</option>
                                    <option value="Wrong Item">Wrong Item</option>
                                    <option value="Supplier Issue">Supplier Issue</option>
                                </select>
                            </div>

                            <div className="mt-3 d-grid gap-2">
                                <button onClick={handleSubmit} className="btn btn-success">Confirm Return</button>
                                <button className="btn btn-secondary">Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PurchaseReturn;
