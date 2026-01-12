import React, { useState, useEffect } from "react";
import { useProducts } from "./hooks/useProducts";
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import { toast } from "react-toastify";

const ProductList = () => {

  const { data, isLoading, error, deleteMutation } = useProducts();
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);


  useEffect(() => {
    setRows(data);
  }, [data]);

  const handleAddNewClick = () => {
    navigate('/products/add');
  };

  const handleDeleteClick = (id) => () => {
    setRows((prev) => prev.filter((obj) => obj.productId !== id));
    deleteMutation.mutate({id}, {
      onSuccess: () => toast.success("Product delete successfully!"),
      onError: () => toast.error("Failed to delete product!"),
    });
  }


const handleEditClick = (id) => () => {
  navigate(`/products/edit/${id}`);
};

const columns = [
  { field: 'productId', headerName: 'ID', width: 90 },
  {
    field: 'productName',
    headerName: 'Product Name',
    width: 150,
    editable: true,
  },
  {
    field: 'categoryName',
    headerName: 'Category Name',
    width: 150,
    editable: true,
  },
  {
    field: 'supplierName',
    headerName: 'Supplier Name',
    width: 150,
    editable: true,
  },
  {
    field: 'quantityPerUnit',
    headerName: 'Quantity',
    width: 150,
    editable: true,
  },
  {
    field: 'unitPrice',
    headerName: 'Unit Price',
    type: 'number',
    width: 110,
    editable: true,
  },
  {
    field: 'unitsInStock',
    headerName: 'units InStock',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    //valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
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

if (isLoading) return <p>Loading...</p>;
if (error) return <p>Error loading products</p>;



return (
  <div className="container">
    <div style={{ margin: "10px" }}>
      <button className="btn btn-primary" onClick={handleAddNewClick}>Add New Product</button>
    </div>
    <DataGrid
      rows={data}
      columns={columns}
      getRowId={(row) => row.productId}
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
);
};

export default ProductList;
