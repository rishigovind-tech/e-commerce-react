import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [offers, setOffers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    offer: "",
    image: "",
  });
  const [editingId, setEditingId] = useState(null);

  
  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchOffers();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories", err);
    }
  };

  const fetchOffers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/offers");
      setOffers(res.data);
    } catch (err) {
      console.error("Error fetching offers", err);
    }
  };

 
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`http://localhost:5000/products/${editingId}`, form);
    } else {
      await axios.post("http://localhost:5000/products", form);
    }
    setForm({ name: "", price: "", category: "", offer: "", image: "" });
    setEditingId(null);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setForm(product);
    setEditingId(product.id);
  };


  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/products/${id}`);
    fetchProducts();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Products</h2>

     
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

       
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

       
        <select
          name="offer"
          value={form.offer}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="">Select Offer</option>
          {offers.map((o) => (
            <option key={o.id} value={`${o.title} (${o.discount}% off)`}>
              {o.title} ({o.discount}% off)
            </option>
          ))}
        </select>

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          className="border p-2 rounded col-span-2"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded col-span-2"
        >
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Price</th>
            <th className="p-2 border">Category</th>
            <th className="p-2 border">Offer</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="text-center">
              <td className="border p-2">
                <img src={p.image} alt={p.name} className="w-16 h-16 mx-auto" />
              </td>
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">₹{p.price}</td>
              <td className="border p-2">{p.category}</td>
              <td className="border p-2">{p.offer}</td>
              <td className="border p-2">
                <button
                  onClick={() => handleEdit(p)}
                  className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-100 text-red-800 px-2 py-1 rounded-full"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
