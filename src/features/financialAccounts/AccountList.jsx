import React, { useState, useEffect } from 'react';
import {useAccounts} from './hooks/useAccounts'
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import { toast } from "react-toastify";

function AccountList(props) {
    const { data, isLoading, error, deleteMutation } = useAccounts();
    const navigate = useNavigate();
    const [rows, setRows] = useState([]);


    useEffect(() => {
        setRows(data);
    }, [data]);

    const handleAddNewClick = () => {
        navigate('/account/add');
    };

    const handleDeleteClick = (id) => () => {
        setRows((prev) => prev.filter((obj) => obj.accountId !== id));
        deleteMutation.mutate({ id }, {
            onSuccess: () => toast.success("Account delete successfully!"),
            onError: () => toast.error("Failed to delete account!"),
        });
    }


    const handleEditClick = (id) => () => {
        navigate(`/account/edit/${id}`);
    };

    const columns = [
        { field: 'accountId', headerName: 'ID', width: 90 },
        {
            field: 'accountName',
            headerName: 'Account Name',
            width: 150,
            editable: true,
        },

        {
            field: 'accountType',
            headerName: 'Account Type',
            width: 150,
            editable: true,
        },
        {
            field: 'balance',
            headerName: 'Balance',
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
                <button className="btn btn-primary" onClick={handleAddNewClick}>Add New Account</button>
            </div>
            <DataGrid
                rows={rows}
                columns={columns}
                getRowId={(row) => row.accountId}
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
}

export default AccountList;