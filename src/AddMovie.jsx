import React, { useState } from "react";

const AddMovie = ({ onAdd }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...form, rating: parseFloat(form.rating) });
    setForm({ title: "", description: "", posterURL: "", rating: 0 });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-10 flex flex-col items-center gap-4"
    >
      <input
        className="px-4 py-2 border rounded w-72"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        className="px-4 py-2 border rounded w-72"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />
      <input
        className="px-4 py-2 border rounded w-72"
        name="posterURL"
        placeholder="Poster URL"
        value={form.posterURL}
        onChange={handleChange}
        required
      />
      <input
        className="px-4 py-2 border rounded w-72"
        type="number"
        name="rating"
        placeholder="Rating"
        min="0"
        max="10"
        value={form.rating}
        onChange={handleChange}
        required
      />
      <button
        type="submit"
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Add Movie
      </button>
    </form>
  );
};

export default AddMovie;
