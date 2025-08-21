import React, { useState, useEffect } from "react";
import axios from "axios";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "" });
  const [editingId, setEditingId] = useState(null);

 
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/categories");
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories", err);
    }
  };


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/categories/${editingId}`, form);
      } else {
        await axios.post("http://localhost:5000/categories", form);
      }
      setForm({ name: "" });
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      console.error("Error saving category", err);
    }
  };

  
  const handleEdit = (category) => {
    setForm({ name: category.name });
    setEditingId(category.id);
  };

  
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error("Error deleting category", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Categories</h2>

      
      <form
        onSubmit={handleSubmit}
        className="mb-6 flex gap-2 items-center"
      >
        <input
          type="text"
          name="name"
          placeholder="Category Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded flex-1"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      
      <ul className="list-disc pl-6">
        {categories.map((c) => (
          <li
            key={c.id}
            className="flex justify-between items-center mb-2 border p-2 rounded"
          >
            {c.name}
            <div>
              <button
                onClick={() => handleEdit(c)}
                className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(c.id)}
                className="px-2 py-1 bg-red-100 text-red-800 rounded-full"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Categories;
