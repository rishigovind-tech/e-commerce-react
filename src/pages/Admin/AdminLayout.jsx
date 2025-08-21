import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

const AdminLayout = () => {


  const navigate = useNavigate();


  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-white">
      <aside className="w-64 bg-blue-800 text-white flex flex-col p-4">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col space-y-3">
          <Link to="/admin" className="hover:bg-blue-600 p-2 rounded">
            Dashboard
          </Link>
          <Link to="/admin/products" className="hover:bg-blue-600 p-2 rounded">
            Products
          </Link>
          <Link
            to="/admin/categories"
            className="hover:bg-blue-600 p-2 rounded"
          >
            Categories
          </Link>
          <Link to="/admin/offers" className="hover:bg-blue-600 p-2 rounded">
            Offers
          </Link>
          <Link to="/admin/orders" className="hover:bg-blue-600 p-2 rounded">
            Orders
          </Link>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          <button
            className="bg-red-100 text-red-800 px-4 py-2 rounded-full"
            onClick={handleLogout}
          >
            Logout
          </button>
        </header>

        <main className="p-6 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
