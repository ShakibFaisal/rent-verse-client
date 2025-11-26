import React from "react";

const HouseCard = ({ house }) => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg border hover:scale-105  border-gray-200">
      <img
        className="w-full h-64 object-cover"
        src={house.image}
        alt={house.title}
      />
      <div className="px-6 py-4">
        <p className="text-orange-500 text-sm">{house.location}</p>
        <div className="font-bold text-xl mb-2">{house.title}</div>
        <p className="text-gray-700 text-base">{house.description}</p>
      </div>
      <div className="px-6 pt-4 pb-2 flex justify-between items-center">
        <span className="text-orange-500 font-bold text-lg">
          BDT {house.price_per_month}
        </span>
        <span
          className={`text-sm font-medium px-2 py-1 rounded ${
            house.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}
        >
          {house.available ? "Available" : "Not Available"}
        </span>
      </div>
    
      <div className="px-6 py-4">
        <button
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
          onClick={() => alert(`More details about ${house.title}`)}
        >
          Details
        </button>
      </div>
    </div>
  );
};

export default HouseCard;
