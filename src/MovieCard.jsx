import React from "react";

const MovieCard = ({ title, description, posterURL, rating }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden w-full max-w-sm mx-auto">
      <img src={posterURL} alt={title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-gray-600">{description}</p>
        <div className="mt-2 text-yellow-500 font-bold"> {rating}</div>
      </div>
    </div>
  );
};

export default MovieCard;
