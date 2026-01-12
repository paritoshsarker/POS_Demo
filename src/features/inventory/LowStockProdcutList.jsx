import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { GetLowStockProductList } from '../../api/productApi';
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

// --- Component ---
function LowStockProdcutList() {
    const queryClient = useQueryClient();

    // Query products
    const { data: products = [], isLoading } = useQuery({
        queryKey: ["products"],
        queryFn: () => GetLowStockProductList()
    });


    const columns = [
        { field: "productId", headerName: "ID", width: 80 },
        { field: "productName", headerName: "Product Name", flex: 1 },
        { field: "unitsInStock", headerName: "Stock", width: 120 },
        { field: "reorderLevel", headerName: "Reorder Level", width: 150 },
    ];

    return (
        <div className="container mt-4">
            <h2>Low Stock Products</h2>

            <div className="row">
                {/* Product Grid */}
                <div>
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
                        disableRowSelectionOnClick
                        loading={isLoading}
                    />
                </div>
            </div>

        </div>
    );
}

export default LowStockProdcutList;
