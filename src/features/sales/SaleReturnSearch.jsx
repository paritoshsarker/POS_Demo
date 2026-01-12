import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DataGrid,GridActionsCellItem } from "@mui/x-data-grid";
import { useDebounce } from "../../hooks/useDebounce";
import {fetchSalesSearch} from '../../api/salesApi';
import { useNavigate } from 'react-router-dom';
import CachedIcon from '@mui/icons-material/Cached';

const SaleReturnSearch = () => {
   const navigate = useNavigate();
  const [filters, setFilters] = useState({
    customerName: "",
    customerPhone: "",
    invoiceNumber: "",
  });

  // Debounce input before sending to API
  const debouncedFilters = useDebounce(filters, 500);

  const { data = [], isLoading } = useQuery({
    queryKey: ["sales", debouncedFilters],
    queryFn: () => fetchSalesSearch(debouncedFilters),
    enabled: Object.values(debouncedFilters).some((v) => v !== ""), // only run if any filter has value
    staleTime: 1000 * 60, // cache for 1 min
  });

  const handleInputChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

   const handleEditClick = (id) => () => {
    navigate(`/sale-return-page/${id}`);
  };

  const columns=[
          { field: "saleID", headerName: "Sale ID", width: 100 },
          { field: "invoiceNumber", headerName: "Invoice", width: 150 },
          { field: "customerName", headerName: "Customer", width: 200 },
          { field: "customerPhone", headerName: "Phone", width: 150 },
          { field: "saleDate", headerName: "Date", width: 150 },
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
      <h3 className="mb-4">Sales Return</h3>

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
              name="customerName"
              placeholder="Search by Customer"
              value={filters.customerName}
              onChange={handleInputChange}
            />
          </div>
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search by Mobile"
              name="customerPhone"
              value={filters.customerPhone}
              onChange={handleInputChange}
            />
          </div>
        </div>
      </div>
{/* DataGrid */}
      <DataGrid
        rows={data}
        getRowId={(row) => row.saleId}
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

export default SaleReturnSearch;
