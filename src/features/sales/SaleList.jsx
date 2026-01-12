import React,{useState,useEffect} from 'react';
import {useSales} from '../sales/hooks/useSales';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';

function SaleList(props) {
    const { data, isLoading, error } = useSales();
    const [rows, setRows] = useState([]);

    useEffect(() => {
        setRows(data);
    }, [data]);

        const columns = [
        { field: 'invoiceNumber', headerName: 'Invoice Number', width: 90 },
        {
            field: 'customerName',
            headerName: 'Customer Name',
            width: 150,
            editable: true,
        },

        {
            field: 'saleDate',
            headerName: 'Sale Date',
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
            field: 'discount',
            headerName: 'Discount',
            width: 100,
            editable: true,
        },
        {
            field: 'tax',
            headerName: 'Tax',
            width: 100,
            editable: true,
        },
        {
            field: 'paymentType',
            headerName: 'Payment Type',
            width: 150,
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
    if (error) return <p>Error loading products</p>;

    return (
       <div className="container" style={{marginTop:"10px"}}>

            <DataGrid
                rows={rows}
                columns={columns}
                getRowId={(row) => row.saleId}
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

export default SaleList;