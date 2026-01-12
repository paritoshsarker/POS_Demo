import React,{useState,useEffect} from 'react';
import {usePurchases} from '../purchases/hooks/usePurchases';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';

function PurchseList(props) {
    const { data, isLoading, error } = usePurchases();
    const [rows, setRows] = useState([]);

    useEffect(() => {
        setRows(data);
    }, [data]);

        const columns = [
        { field: 'purchaseInvoiceNumber', headerName: 'Invoice Number', width: 120 },
        {
            field: 'supplierName',
            headerName: 'Supplier Name',
            width: 150,
            editable: true,
        },

        {
            field: 'purchaseDate',
            headerName: 'Purchase Date',
            width: 150,
            editable: true,
        },
        {
            field: 'totalAmount',
            headerName: 'Amount',
            width: 100,
            editable: true,
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 100,
            editable: true,
        },
        {
            field: 'userName',
            headerName: 'User Name',
            width: 150,
            editable: true,
        },
    ];

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading purchases</p>;

    return (
       <div className="container" style={{marginTop:"10px"}}>

            <DataGrid
                rows={rows}
                columns={columns}
                getRowId={(row) => row.purchaseId}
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

export default PurchseList;