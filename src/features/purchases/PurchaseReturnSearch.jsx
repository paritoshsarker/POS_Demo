import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DataGrid,GridActionsCellItem } from "@mui/x-data-grid";
import { useDebounce } from "../../hooks/useDebounce";
import {fetchPurchasesSearch} from '../../api/purchaseApi';
import { useNavigate } from 'react-router-dom';
import CachedIcon from '@mui/icons-material/Cached';

const PurchaseReturnSearch = () => {
   const navigate = useNavigate();
  const [filters, setFilters] = useState({
    supplierName: "",
    supplierPhone: "",
    invoiceNumber: "",
  });

  // Debounce input before sending to API
  const debouncedFilters = useDebounce(filters, 500);

  const { data = [], isLoading } = useQuery({
    queryKey: ["purchases", debouncedFilters],
    queryFn: () => fetchPurchasesSearch(debouncedFilters),
    enabled: Object.values(debouncedFilters).some((v) => v !== ""), // only run if any filter has value
    staleTime: 1000 * 60, // cache for 1 min
  });

  const handleInputChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

   const handleEditClick = (id) => () => {
    navigate(`/purchase-return-page/${id}`);
  };

  const columns=[
          { field: "purchaseId", headerName: "Purchase ID", width: 100 },
          { field: "purchaseInvoiceNumber", headerName: "Invoice", width: 150 },
          { field: "supplierName", headerName: "Supplier Name", width: 200 },
          { field: "supplierPhone", headerName: "Phone", width: 150 },
          { field: "purchaseDate", headerName: "Date", width: 150 },
          { field: "totalAmount", headerName: "Total", width: 120 },
             {
                field: 'actions',
                type: 'actions',
                headerName: 'Actions',
                width: 100,
                cellClassName: 'actions',
                getActions: ({ id }) => {
                  return [
                    <GridActionsCellItem
                      icon={<CachedIcon />}
                      label="Return"
                      className="text-primary"
                      onClick={handleEditClick(id)}
                      color="inherit"
                    />,
                  ];
                }
          
              }
        ];

  return (
    <div className="container-fluid py-4">
      <h3 className="mb-4">Purchase Return</h3>

      {/* Search Section */}
      <div className="card mb-4">
        <div className="card-body row g-2">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="invoiceNumber"
              placeholder="Search by Invoice No"
              value={filters.invoiceNumber}
              onChange={handleInputChange}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              name="supplierName"
              placeholder="Search by Supplier"
              value={filters.supplierName}
              onChange={handleInputChange}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search by Mobile"
              name="supplierPhone"
              value={filters.supplierPhone}
              onChange={handleInputChange}
            />
          </div>
        </div>
      </div>
{/* DataGrid */}
      <DataGrid
        rows={data}
        getRowId={(row) => row.purchaseId}
        columns={columns}
        loading={isLoading}
        pageSizeOptions={[5, 10]}
        initialState={{
          pagination: { paginationModel: { pageSize: 5 } },
        }}
      />

    </div>
  );
};


export default PurchaseReturnSearch;