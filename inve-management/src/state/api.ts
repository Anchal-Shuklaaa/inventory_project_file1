import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// ===== Product Types =====
export interface Product {
  productId: string;
  name: string;
  price: number;
  rating?: number;
  stockQuantity: number;
  imageUrl?: string;
  categoryId?: string;
  category?: {
    id: string;
    name: string;
  };
}

export interface NewProduct {
  name: string;
  price: number;
  rating?: number;
  stockQuantity: number;
  imageUrl?: string;
  categoryId?: string;
}

// ===== Category Type =====
export interface Category {
  id: string;
  name: string;
}

// ===== Sales Types =====
export interface SalesSummary {
  salesSummaryId: string;
  totalValue: number;
  changePercentage?: number;
  date: string;
}

export interface Sale {
  saleId: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  date: string;
  price: number;
}

// ===== Purchase Types =====
export interface PurchaseSummary {
  purchaseSummaryId: string;
  totalPurchased: number;
  changePercentage?: number;
  date: string;
}

// ===== Expense Types =====
export interface ExpenseSummary {
  expenseSummarId: string;
  totalExpenses: number;
  date: string;
}

export interface ExpenseByCategorySummary {
  expenseByCategoryId: string;
  category: string;
  amount: string;
  date: string;
}

// ===== Dashboard Metrics =====
export interface DashboardMetrics {
  popularProducts: Product[];
  salesSummary: SalesSummary[];
  purchaseSummary: PurchaseSummary[];
  expenseSummary: ExpenseSummary[];
  expenseByCategorySummary: ExpenseByCategorySummary[];
}

// ===== User Type =====
export interface User {
  userId: string;
  name: string;
  email: string;
}

// ===== RTK Query API =====
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL }),
  tagTypes: ["DashboardMetrics", "Products", "Users", "Expenses", "Sales", "Categories"],

  endpoints: (build) => ({
    // ===== Dashboard =====
    getDashboardMetrics: build.query<DashboardMetrics, void>({
      query: () => "/dashboard",
      providesTags: ["DashboardMetrics"],
    }),

    // ===== Sales =====
    getSalesSummary: build.query<Sale[], void>({
      query: () => "/sales",
      providesTags: ["Sales"],
    }),

    // ===== Products =====
    getProducts: build.query<Product[], string | void>({
      query: (search) => ({
        url: "/products",
        params: search ? { search } : {},
      }),
      providesTags: ["Products"],
    }),

    createProduct: build.mutation<Product, NewProduct>({
      query: (newProduct) => ({
        url: "/products",
        method: "POST",
        body: newProduct,
      }),
      invalidatesTags: ["Products"],
    }),

    deleteProduct: build.mutation<{ message: string }, string>({
      query: (productId) => ({
        url: `/products/${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
    }),

    updateProductStock: build.mutation<Product, { productId: string; stockQuantity: number }>({
      query: ({ productId, stockQuantity }) => ({
        url: `/products/${productId}`,
        method: "PATCH",
        body: { stockQuantity },
      }),
      invalidatesTags: ["Products"],
    }),

    // ===== Categories =====
    getCategories: build.query<Category[], void>({
      query: () => "/categories",
      providesTags: ["Categories"],
    }),

    createCategory: build.mutation<Category, { name: string }>({
      query: (newCategory) => ({
        url: "/categories",
        method: "POST",
        body: newCategory,
      }),
      invalidatesTags: ["Categories"],
    }),

    deleteCategory: build.mutation<{ message: string }, string>({
      query: (categoryId) => ({
        url: `/categories/${categoryId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Categories"],
    }),

    // ===== Users =====
    getUsers: build.query<User[], void>({
      query: () => "/users",
      providesTags: ["Users"],
    }),

    // ===== Expenses =====
    getExpensesByCategory: build.query<ExpenseByCategorySummary[], void>({
      query: () => "/expenses",
      providesTags: ["Expenses"],
    }),
  }),
});

export const {
  useGetDashboardMetricsQuery,
  useGetSalesSummaryQuery,
  useGetProductsQuery,
  useCreateProductMutation,
  useDeleteProductMutation,
  useUpdateProductStockMutation,
  useGetUsersQuery,
  useGetExpensesByCategoryQuery,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
} = api;
