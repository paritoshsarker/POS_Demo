import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { GetInventoryList,adjustStock } from '../../api/productApi';
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

// --- Component ---
function StockAdjustment() {
    const queryClient = useQueryClient();
    const [search, setSearch] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [adjustQty, setAdjustQty] = useState(0);
    const [reason, setReason] = useState("");

    // Query products
    const { data: products = [], isLoading } = useQuery({
        queryKey: ["products", search],
        queryFn: () => GetInventoryList(search),
        keepPreviousData: true,
    });

    // Mutation for stock adjustment
    const mutation = useMutation({
        mutationFn: adjustStock,
        onSuccess: () => {
            queryClient.invalidateQueries(["products"]);
            setAdjustQty(0);
            setReason("");
            setSelectedProduct(null);
            toast.success("Stock adjusted successfully!");
        },
    });

    const handleAdjust = () => {
        if (!selectedProduct) {
            toast.error("Please select a product.");
            return;
        }
        if (!adjustQty || adjustQty === 0) {
            toast.error("Please enter adjustment quantity.");
            return;
        }
        if (!reason.trim()) {
            toast.error("Please provide a reason.");
            return;
        }

        mutation.mutate({
            productId: selectedProduct.productId,
            adjustmentQty: adjustQty,
            reason,
        });
    };

    const columns = [
        { field: "productId", headerName: "ID", width: 80 },
        { field: "productName", headerName: "Product Name", flex: 1 },
        { field: "unitsInStock", headerName: "Stock", width: 120 },
        { field: "reorderLevel", headerName: "Reorder Level", width: 150 },
    ];

    return (
        <div className="container mt-4">
            <h2>Stock Adjustment</h2>

            {/* Search */}
            <div className="row mb-3">
                <div className="col-md-6">
                    <div className="input-group">
                        <span className="input-group-text bg-white"><i className="bi bi-search"></i></span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search product..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>
            <div className="row">
                {/* Product Grid */}
                <div className="col-md-6">
                    <DataGrid
                        getRowId={(row) => row.productId}
                        rows={products}
                        columns={columns}
                        initialState={{
                            pagination: {
                                paginationModel: {
                                    pageSize: 5,
                                },
                            },
                        }}
                        pageSizeOptions={[10]}
                        onRowClick={(params) => setSelectedProduct(params.row)}
                        loading={isLoading}
                    />
                </div>
                <div className="col-md-5">
                    {/* Adjustment Form */}
                    {selectedProduct && (
                        <div className="card mt-4">
                            <div className="card-body">
                                <h5 className="card-title">
                                    Product: {selectedProduct.productName}
                                </h5>

                                <div className="row">
                                    <div className="col-md-12">
                                        <label className="form-label">Adjustment Quantity (positive = add stock, negative = reduce stock)</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={adjustQty}
                                            onChange={(e) => {
                                            const value = e.target.value;
                                            // allow empty input or valid number including negative
                                            if (value === "" || /^-?\d*$/.test(value)) {
                                            setAdjustQty(value === "" ? "" : parseInt(value, 10));
                                            }}
                                           }
                                            />
                                    </div>
                                    <div className="col-md-12">
                                        <label className="form-label">Reason</label>
                                        <textarea
                                            className="form-control"
                                            name="description"
                                            value={reason}
                                            onChange={(e) => setReason(e.target.value)}
                                            required
                                        />

                                    </div>
                                </div>

                                <button
                                    className="btn btn-primary mt-3"
                                    onClick={handleAdjust}
                                    disabled={mutation.isLoading}
                                >
                                    {mutation.isLoading ? "Saving..." : "Adjust Stock"}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
}

export default StockAdjustment;
