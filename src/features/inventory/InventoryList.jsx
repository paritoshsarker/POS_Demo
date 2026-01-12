import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { GetInventoryList } from '../../api/productApi';
import { useQuery } from "@tanstack/react-query";



function InventoryList() {
    const [search, setSearch] = useState("");

    // useQuery for fetching inventory
    const { data: rows = [], isLoading, isError } = useQuery({
        queryKey: ["inventory", search],
        queryFn: () => GetInventoryList(search)
    });

    const columns = [
        { field: "productId", headerName: "ID", width: 80 },
        { field: "productName", headerName: "Product Name", flex: 1 },
        {
            field: "unitsInStock",
            headerName: "Quantity",
            width: 120,
            renderCell: (params) => (
                <span
                    className={
                        params.row.unitsInStock <= params.row.reorderLevel
                            ? "badge bg-danger"
                            : "badge bg-success"
                    }
                >
                    {params.row.unitsInStock}
                </span>
            ),
        },
        { field: "reorderLevel", headerName: "Reorder Level", width: 150 },
    ];

    return (
        <div className="container mt-4">
            <h2 className="mb-3">Inventory List</h2>

            {/* Search Box */}
            <div className="row mb-3">
                <div className="col-md-6">
                    <div className="input-group">
                        <span className="input-group-text bg-white"><i className="bi bi-search"></i></span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by product name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Loading / Error Handling */}
            {isLoading && <p>Loading...</p>}
            {isError && <p className="text-danger">Failed to load inventory.</p>}

            {/* DataGrid */}
            {!isLoading && !isError && (
                <DataGrid
                    rows={rows}
                    columns={columns}
                    getRowId={(row) => row.productId}
                    initialState={{
                        pagination: {
                            paginationModel: {
                                pageSize: 5,
                            },
                        },
                    }}
                    pageSizeOptions={[10]}

                    disableRowSelectionOnClick
                />
            )}
        </div>
    );
}

export default InventoryList;
