import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login.jsx";
// import CustomerLayout from './pages/Customer/CustomerLayout';
// import ProductList from './pages/Customer/ProductList';
// import ProductDetail from './pages/Customer/ProductDetail';
// import Cart from './pages/Customer/Cart';
// import AdminLayout from './pages/Admin/AdminLayout';
// import AdminDashboard from './pages/Admin/AdminDashboard';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
};

export default App;
