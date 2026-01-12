import React, { useEffect, useState } from "react";
import { useCategorys } from "./hooks/useCategories";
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


// const handleEditClick = (id: GridRowId) => () => {
//   setRowModesModel({ ...data, [id]: { mode: GridRowModes.Edit } });
// };




const CategoryList = () => {
  const navigate = useNavigate();

  const columns = [
    { field: 'categoryId', headerName: 'ID', width: 90 },
    {
      field: 'name',
      headerName: 'Name',
      width: 150,
      editable: true,
    },
    {
      field: 'description',
      headerName: 'Description',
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
            onClick={handleDeleteClick(id)}
            className="text-danger"
          />,
        ];
      }

    }
  ]

  const { data, isLoading, error, deleteMutation } = useCategorys();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    setRows(data);
  }, [data]);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading products</p>;



  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading Category</p>;


  // const handleEditClick = (id: ) => () => {
  //   setRowModesModel({ ...data, [id]: { mode: GridRowModes.Edit } });
  // };

  const handleDeleteClick = (id) => () => {

    setRows((prev) => prev.filter((obj) => obj.categoryId !== id));
  };

  const handleEditClick = (id) => () => {
    navigate(`/category/edit/${id}`);
  };



  const handleAddNewClick = () => {
    navigate('/add-Category');
  };



  return (

    <div className="container">
      <div style={{ margin: "10px" }}>
        <button className="btn btn-primary" onClick={handleAddNewClick}>Add New Category</button>
      </div>

      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={(row) => row.categoryId}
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

export default CategoryList;