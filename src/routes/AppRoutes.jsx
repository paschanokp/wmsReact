import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Products from "../pages/admin/Products";
import Dashboard from "../pages/admin/Dashboard";
import Layout from "../layouts/Layout";
import EditProduct from "../pages/admin/product/EditProduct";
import DisplayInactive from "../components/product_manage/DisplayInactive";
import AddProduct from "../pages/admin/product/AddProduct";
import Customers from "../pages/admin/customer/Customers";
import AddCustomer from "../pages/admin/customer/AddCustomer";
import EditCustomer from "../pages/admin/customer/EditCustomer";
import CustomerInactive from "../pages/admin/customer/CustomerInactive";
import Purchases from "../pages/admin/purchase/Purchases";
import AddPurchase from "../pages/admin/purchase/AddPurchase";
import AddSale from "../pages/admin/sale/AddSale";
import Sale from "../pages/admin/sale/Sale";
import TransactionHistory from "../pages/admin/TransactionHistory";
import Adjust from "../pages/admin/Adjust";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "products", element: <Products /> },
      { path: "product/:id", element: <EditProduct /> },
      { path: "transaction-history", element: <TransactionHistory /> },
      { path: "adjust", element: <Adjust /> },
      { path: "form-product", element: <AddProduct /> },
      { path: "display-inactive-p", element: <DisplayInactive /> },
      { path: "customers", element: <Customers /> },
      { path: "add-customer", element: <AddCustomer /> },
      { path: "customer/:id", element: <EditCustomer /> },
      { path: "display-inactive-c", element: <CustomerInactive /> },
      { path: "purchases", element: <Purchases /> },
      { path: "add-purchase", element: <AddPurchase /> },
      { path: "sale", element: <Sale /> },
      { path: "add-sale", element: <AddSale /> },
    ],
  },
]);

const AppRoutes = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default AppRoutes;
