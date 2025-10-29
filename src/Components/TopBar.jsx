import React from "react";

const TopBar = ({ title }) => (
  <div className="px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-center relative">
    <h2 className="font-semibold text-lg">{title}</h2>
  </div>
);

export default TopBar;
