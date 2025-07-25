
"use client";

import { useGetUsersQuery } from "@/state/api";
import Header from "@/app/(components)/Header";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { CircularProgress } from "@mui/material";

const columns: GridColDef[] = [
  { field: "userId", headerName: "ID", width: 90 },
  { field: "name", headerName: "Name", width: 200 },
  { field: "email", headerName: "Email", width: 250 },
];

const Users = () => {
  const { data: users, isError, isLoading } = useGetUsersQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-60">
        <CircularProgress />
      </div>
    );
  }

  if (isError || !users) {
    return (
      <div className="text-center text-red-500 py-8 text-lg">
        Failed to fetch users
      </div>
    );
  }

  return (
    <div className="p-6">
      <Header name="Users" />

      <div className="mt-6 bg-white dark:bg-[#0e1117] p-4 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700">
        <DataGrid
          rows={users}
          columns={columns}
          getRowId={(row) => row.userId}
          checkboxSelection
          autoHeight
          className="!text-gray-800 dark:!text-gray-200"
          sx={{
            border: 0,
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#f3f4f6",
              fontWeight: "bold",
              fontSize: "16px",
              color: "#111827",
              "&.Mui-dark": {
                backgroundColor: "#1f2937",
                color: "#f3f4f6",
              },
            },
            "& .MuiDataGrid-cell": {
              fontSize: "15px",
            },
            "& .MuiDataGrid-row:hover": {
              backgroundColor: "#f9fafb",
            },
            "& .MuiCheckbox-root svg": {
              color: "#9ca3af",
            },
            "& .MuiDataGrid-footerContainer": {
              backgroundColor: "#f3f4f6",
              color: "#111827",
              "&.Mui-dark": {
                backgroundColor: "#1f2937",
                color: "#f3f4f6",
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default Users;


