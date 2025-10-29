import React from "react";
import { useNavigate } from "react-router-dom";

const Ticket = () => {
  const navigate = useNavigate();

  const ticket = {
    title: "Hedera Hackathon 2025",
    date: "Dec 1–3, 2025",
    price: "$25",
    seat: "VIP Pass",
  };

  return (
    <div className="flex-1 overflow-y-auto p-5">
      <div className="bg-gray-50 rounded-xl p-5 shadow">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">{ticket.title}</h3>
        <p className="text-sm text-gray-600 mb-1">📅 {ticket.date}</p>
        <p className="text-sm text-gray-600 mb-1">🎟️ {ticket.seat}</p>
        <p className="text-indigo-600 font-semibold mt-2 text-lg">{ticket.price}</p>
      </div>

      <button
        onClick={() => navigate("/payment")}
        className="w-full mt-6 bg-purple-600 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-purple-700"
      >
        Continue to Payment
      </button>
    </div>
  );
};

export default Ticket;
