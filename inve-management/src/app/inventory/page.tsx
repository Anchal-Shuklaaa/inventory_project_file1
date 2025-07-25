"use client";

import { useGetProductsQuery } from "@/state/api";
import Header from "@/app/(components)/Header";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { CircularProgress } from "@mui/material";

const columns: GridColDef[] = [
  {
    field: "productId",
    headerName: "ID",
    width: 90,
  },
  {
    field: "name",
    headerName: "Product Name",
    width: 220,
  },
  {
    field: "price",
    headerName: "Price",
    width: 120,
    type: "number",
    renderCell: (params) => `₹${params.value ?? 0}`,
  },
  {
    field: "stockQuantity",
    headerName: "Stock",
    width: 130,
    type: "number",
  },
];

const InventoryPage = () => {
  const { data: products, isLoading, isError } = useGetProductsQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-60">
        <CircularProgress />
      </div>
    );
  }

  if (isError || !products) {
    return (
      <div className="text-center text-red-600 py-10 text-lg">
        Failed to load products
      </div>
    );
  }

  return (
    <div className="p-6">
      <Header name="Inventory" />

      <div className="mt-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-200">
        <DataGrid
          rows={products}
          columns={columns}
          getRowId={(row) => row.productId}
          checkboxSelection
          disableRowSelectionOnClick
          autoHeight
          className="!text-gray-800"
          sx={{
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#f3f4f6",
              fontWeight: "bold",
            },
            "& .MuiDataGrid-row:hover": {
              backgroundColor: "#f9fafb",
            },
            border: 0,
          }}
        />
      </div>
    </div>
  );
};

export default InventoryPage;
