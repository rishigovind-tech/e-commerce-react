import React, { useState, useEffect } from "react";
import axios from "axios";

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [form, setForm] = useState({ title: "", discount: "" });
  const [editingId, setEditingId] = useState(null);

  
  useEffect(() => {
    fetchOffers();
  }, []);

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
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/offers/${editingId}`, form);
      } else {
        await axios.post("http://localhost:5000/offers", form);
      }
      setForm({ title: "", discount: "" });
      setEditingId(null);
      fetchOffers();
    } catch (err) {
      console.error("Error saving offer", err);
    }
  };

  
  const handleEdit = (offer) => {
    setForm({ title: offer.title, discount: offer.discount });
    setEditingId(offer.id);
  };

  
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/offers/${id}`);
      fetchOffers();
    } catch (err) {
      console.error("Error deleting offer", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Offers</h2>

      
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2 items-center">
        <input
          type="text"
          name="title"
          placeholder="Offer Title"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded flex-1"
          required
        />
        <input
          type="number"
          name="discount"
          placeholder="Discount %"
          value={form.discount}
          onChange={handleChange}
          className="border p-2 rounded w-32"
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
        {offers.map((o) => (
          <li
            key={o.id}
            className="flex justify-between items-center mb-2 border p-2 rounded"
          >
            {o.title} ({o.discount}% off)
            <div>
              <button
                onClick={() => handleEdit(o)}
                className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(o.id)}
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

export default Offers;
