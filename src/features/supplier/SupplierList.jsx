
import React, { useEffect, useState } from "react";
import { useSupplier } from "./hooks/useSupplier";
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






const SupplierList = () => {
    const navigate = useNavigate();


    const columns = [
        { field: 'supplierId', headerName: 'ID', width: 90 },
        {
            field: 'name',
            headerName: 'Name',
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
            field: 'phone',
            headerName: 'Phone',
            width: 150,
            editable: true,
        },
           {
            field: 'email',
            headerName: 'Email',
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
                        //  onClick={handleDeleteClick(id)}
                        className="text-danger"
                    />,
                ];
            }

        }
    ]

    const { data, isLoading, error, deleteMutation } = useSupplier();
    const [rows, setRows] = useState([]);

    useEffect(() => {
        setRows(data);
    }, [data]);


    console.log(data);

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading Supplier</p>;


    const handleEditClick = (id) => () => {
        navigate(`/Supplier/edit/${id}`);
    };



    const handleAddNewClick = () => {
        navigate('/add-Supplier');
    };



    return (

        <div className="container">
            <div style={{ margin: "10px" }}>
                <button className="btn btn-primary" onClick={handleAddNewClick}>Add New Supplier</button>
            </div>

            <DataGrid
                rows={rows}
                columns={columns}
                getRowId={(row) => row.supplierId}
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

        </div>



    );
}

export default SupplierList;