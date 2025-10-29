import React from "react";
import { useNavigate } from "react-router-dom";

const EventList = () => {
  const navigate = useNavigate();

  const events = [
    {
      id: 1,
      title: "Web3 Innovation Summit",
      date: "Nov 10, 2025",
      price: "$25",
      image: "https://via.placeholder.com/300x150?text=Web3+Summit",
    },
    {
      id: 2,
      title: "Blockchain Developers Meetup",
      date: "Nov 20, 2025",
      price: "$15",
      image: "https://via.placeholder.com/300x150?text=Blockchain+Meetup",
    },
    {
      id: 3,
      title: "Hedera Hackathon",
      date: "Dec 1, 2025",
      price: "Free",
      image: "https://via.placeholder.com/300x150?text=Hedera+Hackathon",
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {events.map((event) => (
        <div
          key={event.id}
          onClick={() => navigate("/details")}
          className="bg-gray-50 rounded-xl overflow-hidden shadow cursor-pointer"
        >
          <img src={event.image} alt={event.title} className="w-full h-40 object-cover" />
          <div className="p-3">
            <h3 className="font-semibold text-gray-800">{event.title}</h3>
            <p className="text-sm text-gray-500">{event.date}</p>
            <p className="text-indigo-600 font-medium mt-1">{event.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventList;
