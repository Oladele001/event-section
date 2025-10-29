import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-y-auto p-5 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mb-4">
        ✅
      </div>
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Payment Successful!</h2>
      <p className="text-gray-600 text-sm mb-4">
        Your ticket for the Hedera Hackathon 2025 has been confirmed.
      </p>
      <button
        onClick={() => navigate("/")}
        className="bg-indigo-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md hover:bg-indigo-700"
      >
        Back to Events
      </button>
    </div>
  );
};

export default PaymentSuccess;
