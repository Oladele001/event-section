import React from "react";
import { Link } from "react-router-dom";

const BottomNav = () => (
  <div className="border-t p-3 bg-white">
    <div className="flex justify-between items-center text-sm text-gray-500">
      <Link to="/" className="flex flex-col items-center">
        <div className="w-6 h-6 rounded-md bg-gray-100" />
        <span>Home</span>
      </Link>
      <Link to="/" className="flex flex-col items-center">
        <div className="w-6 h-6 rounded-md bg-gray-100" />
        <span>Events</span>
      </Link>
      <Link to="/ticket" className="flex flex-col items-center">
        <div className="w-6 h-6 rounded-md bg-gray-100" />
        <span>Tickets</span>
      </Link>
      <div className="flex flex-col items-center">
        <div className="w-6 h-6 rounded-md bg-gray-100" />
        <span>Profile</span>
      </div>
    </div>
  </div>
);

export default BottomNav;
