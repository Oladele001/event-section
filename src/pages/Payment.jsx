import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();
  const [method, setMethod] = useState("card");

  return (
    <div className="flex-1 overflow-y-auto p-5">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Payment Method</h3>

      <div className="space-y-3">
        <label className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow">
          <span>💳 Card Payment</span>
          <input
            type="radio"
            name="method"
            value="card"
            checked={method === "card"}
            onChange={() => setMethod("card")}
          />
        </label>
        <label className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow">
          <span>🪙 Crypto Payment</span>
          <input
            type="radio"
            name="method"
            value="crypto"
            checked={method === "crypto"}
            onChange={() => setMethod("crypto")}
          />
        </label>
      </div>

      <button
        onClick={() => navigate("/success")}
        className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-indigo-700"
      >
        Pay Now
      </button>
    </div>
  );
};

export default Payment;
