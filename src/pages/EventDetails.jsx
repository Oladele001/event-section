import React from "react";
import { useNavigate } from "react-router-dom";

const EventDetails = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <img
        src="https://via.placeholder.com/360x180?text=Event+Banner"
        alt="Event Banner"
        className="rounded-lg mb-4"
      />
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        Hedera Hackathon 2025
      </h2>
      <p className="text-gray-600 text-sm mb-3">
        Join the biggest blockchain event of the year! Compete, collaborate, and
        create innovative Web3 solutions powered by Hedera.
      </p>
      <p className="text-gray-500 mb-4 text-sm">📅 Date: Dec 1–3, 2025</p>
      <button
        onClick={() => navigate("/ticket")}
        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-indigo-700"
      >
        Purchase Ticket
      </button>
    </div>
  );
};

export default EventDetails;
