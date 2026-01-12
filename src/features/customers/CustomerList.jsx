import React from "react";
import { useCustomers } from "./hooks/useCustomers";
import { format } from 'date-fns';

import { useNavigate } from 'react-router-dom';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import SaveIcon from '@mui/icons-material/Save';

import {
  //GridRowsProp,
  //GridRowModesModel,
  GridRowModes,
  DataGrid,
  //GridRowId,
  GridActionsCellItem,
  //GridRowModel,
  GridRowEditStopReasons,
  //GridSlotProps,
  Toolbar,
  ToolbarButton,

} from '@mui/x-data-grid';


const CustomerList = () => {
  const navigate = useNavigate();

  const { data, isLoading, error, deleteMutation } = useCustomers();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading Customers</p>;


  const columns = [
    { field: 'customerID', headerName: 'ID', width: 90 },
    {
      field: 'name',
      headerName: 'Customer Name',
      width: 150,
      editable: true,
    },
    {
      field: 'phone',
      headerName: 'Phone',
      width: 150,
      editable: true,
    },
    {
      field: 'address',
      headerName: 'Address',
      width: 150,
      editable: true,
    },
    {
      field: 'balanceDue',
      headerName: 'Balance Due',
      width: 100,
      editable: true,
    },
    {
      field: 'createdAt',
      headerName: 'Create Date',
      width: 150,
      valueFormatter: (params) => {
        if (!params) return '';
        return format(new Date(params), 'MMM dd, yyyy');
      }
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 100,
      cellClassName: 'actions',
      getActions: ({ id }) => {
        return [
          <GridActionsCellItem
            icon={<EditIcon />}
            label="Edit"
            className="text-primary"
            onClick={handleEditClick(id)}
            color="inherit"
          />,
          <GridActionsCellItem
            icon={<DeleteIcon />}
            label="Delete"
            onClick={handleDeleteClick(id)}
            className="text-danger"
          />,
        ];
      }

    }

  ];

  const handleAddNewClick = () => {
    navigate('/customer/add');
  };


  const handleDeleteClick = (id) => () => {

    setRows((prev) => prev.filter((obj) => obj.categoryId !== id));
  };

  const handleEditClick = (id) => () => {
    navigate(`/customer/edit/${id}`);
  };




  return (
    <>
      <div className="container py-4">
        <div style={{ marginBottom: "10px" }}>
          <button className="btn btn-primary" onClick={handleAddNewClick}>Add New Customer</button>
        </div>
        <DataGrid
          rows={data}
          columns={columns}
          getRowId={(row) => row.customerID}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
          pageSizeOptions={[5]}

          disableRowSelectionOnClick
        />
      </div>
    </>
  );
};

export default CustomerList;
