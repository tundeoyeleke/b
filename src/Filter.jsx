import React from "react";

const Filter = ({ setFilter }) => {
  const handleTitleChange = (e) => {
    setFilter((prev) => ({ ...prev, title: e.target.value }));
  };

  const handleRatingChange = (e) => {
    setFilter((prev) => ({ ...prev, rating: Number(e.target.value) }));
  };

  return (
    <div className="flex gap-4 mb-6 justify-center">
      <input
        className="px-4 py-2 border rounded w-64"
        type="text"
        placeholder="Search by title"
        onChange={handleTitleChange}
      />
      <input
        className="px-4 py-2 border rounded w-32"
        type="number"
        placeholder="Min rating"
        min="0"
        max="10"
        onChange={handleRatingChange}
      />
    </div>
  );
};

export default Filter;
