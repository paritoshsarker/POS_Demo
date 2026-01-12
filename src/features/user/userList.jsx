
import React, { useEffect, useState } from "react";
import { useUser } from "./hooks/useUser";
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

const UserList = () => {

 const navigate = useNavigate();


    const columns = [
        { field: 'id', headerName: 'ID', width: 90 },
        {
            field: 'username',
            headerName: 'User Name',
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
            field: 'lastLogin',
            headerName: 'Last Login',
            width: 150,
            editable: true,
        },
           {
            field: 'firstName',
            headerName: 'First Name',
            width: 150,
            editable: true,
        },
        {
            field: 'lastName',
            headerName: 'Last Name',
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

    const { data, isLoading, error, deleteMutation } = useUser();
    const [rows, setRows] = useState([]);

    useEffect(() => {
        setRows(data);
    }, [data]);


     if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading User</p>;


    const handleEditClick = (id) => () => {
        navigate(`/user/edit/${id}`);
    };



    const handleAddNewClick = () => {
        navigate('/add-user');
    };




    return (  

         <div className="container">
                    <div style={{ margin: "10px" }}>
                        <button className="btn btn-primary" onClick={handleAddNewClick}>Add New User</button>
                    </div>
        
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        getRowId={(row) => row.id}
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
 
export default UserList;