import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login.jsx";
import Dashboard from "./pages/Admin/Dashboard.jsx";
import Products from "./pages/Admin/Products.jsx";
import Categories from "./pages/Admin/Categories.jsx";
import Offers from "./pages/Admin/Offers.jsx";
import Orders from "./pages/Admin/Orders.jsx";
import AdminLayout from "./pages/Admin/AdminLayout.jsx";
import Protected from "./components/Protected.jsx";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Admin */}

        <Route
          path="/admin"
          element={
            <Protected>
              <AdminLayout />
            </Protected>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="categories" element={<Categories />} />
          <Route path="offers" element={<Offers />} />
          <Route path="orders" element={<Orders />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
