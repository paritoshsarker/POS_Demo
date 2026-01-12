import React, { useState, useEffect, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchSaleDetailsById } from '../../api/salesApi';
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

function SaleReturnPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [account, setAccount] = useState(101);
    const [items, setItems] = useState([]);
    const [sale, setSale] = useState({});
    const [reason, setReason] = useState('Damaged');
    const { user } = useContext(AuthContext);

    const { data: selectedSale, isLoading } = useQuery({
        queryKey: ["sale", id],
        queryFn: () => fetchSaleDetailsById(id),
    });

    useEffect(() => {
        if (selectedSale?.saleDetails) {
            setItems(
                selectedSale.saleDetails.map(item => ({
                    ...item,
                    returnQty: item.returnQty ?? 0,
                    taxRate: item.taxRate || 0 // make sure each item has its taxRate %
                }))
            );
        }
        setSale(selectedSale?.sale || {});
    }, [selectedSale]);

    if (isLoading) return "Loading...";

    const handleQtyChange = (id, value) => {
        setItems(prev =>
            prev.map(item =>
                item.saleDetailId === id
                    ? { ...item, returnQty: Math.min(item.quantity, Math.max(0, value)) }
                    : item
            )
        );
    };

    // 🟢 Subtotal without tax
    const subtotal = items.reduce(
        (sum, i) => sum + i.returnQty * i.unitPrice,
        0
    );

    // 🟢 Tax per product (Bangladesh VAT style)
    const tax = items.reduce(
        (sum, i) => sum + i.returnQty * i.unitPrice * (i.taxRate / 100),
        0
    );

    // 🟢 Total refund
    const total = subtotal + tax;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedSale?.sale) {
            toast.error("Something went wrong.");
            return;
        }

        const saleData = {
            saleId: selectedSale.sale.saleId,
            processedBy: user.id,
            accountId: account,
            reason,
            tax,
            returnedItems: [],
        };

        saleData.payment = {
            transactionType: "SaleReturn",
            amount: total
        };

        saleData.sale = selectedSale.sale;

        const returnDetailsData = [];
        items.forEach(item => {
            if (item.returnQty > 0) {
                returnDetailsData.push({
                    productId: item.productId,
                    quantity: item.returnQty,
                    unitPrice: item.unitPrice,
                    taxRate: item.taxRate,
                    taxAmount: item.returnQty * item.unitPrice * (item.taxRate / 100),
                });
            }
        });

        saleData.returnedItems = returnDetailsData;

        console.log("Payload for Sale Return", saleData);

        navigate("/payment", { state: saleData });
    };

    return (
        <div className='container-fluid py-4'>
            <div className="row">
                {/* Left Column - Invoice + Items */}
                <div className="col-lg-8">
                    <div className="card mb-4">
                        <div className="card-body">
                            <h5>Invoice #{sale.invoiceNumber}</h5>
                            <p className="mb-1">Customer: {sale.customerName}</p>
                            <p className="mb-1">Date: {sale.saleDate}</p>
                            <p className="mb-0">Payment: {sale.paymentType}</p>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-body p-0">
                            <table className="table table-striped mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th>Item</th>
                                        <th>Sold Qty</th>
                                        <th>Return Qty</th>
                                        <th>Unit Price</th>
                                        <th>VAT %</th>
                                        <th>Line Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {items.map(item => (
                                        <tr key={item.saleDetailId}>
                                            <td>{item.productName}</td>
                                            <td>{item.quantity}</td>
                                            <td style={{ maxWidth: "100px" }}>
                                                <input
                                                    type="number"
                                                    className="form-control form-control-sm"
                                                    value={item.returnQty || 0}
                                                    min="0"
                                                    max={item.quantity}
                                                    onChange={e =>
                                                        handleQtyChange(item.saleDetailId, parseInt(e.target.value) || 0)
                                                    }
                                                />
                                            </td>
                                            <td>${item.unitPrice.toFixed(2)}</td>
                                            <td>{item.taxRate}%</td>
                                            <td>
                                                ${(item.returnQty * item.unitPrice * (1 + (item.taxRate / 100))).toFixed(2)}
                                            </td>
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
                                <span>VAT (per product):</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between fw-bold">
                                <span>Total Refund:</span>
                                <span>${total.toFixed(2)}</span>
                            </div>

                            <div className="mt-3">
                                <label className="form-label">Return Reason</label>
                                <select className="form-select" onChange={e => setReason(e.target.value)}>
                                    <option value="Damaged">Damaged</option>
                                    <option value="Wrong Item">Wrong Item</option>
                                    <option value="Customer Dissatisfaction">Customer Dissatisfaction</option>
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

export default SaleReturnPage;
