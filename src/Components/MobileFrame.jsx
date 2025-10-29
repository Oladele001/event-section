import React from "react";

const MobileFrame = ({ children }) => (
  <div className="w-[375px] h-[812px] bg-[#0f1724] flex items-start justify-center p-6">
    <div className="w-[360px] h-[760px] bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col">
      {children}
    </div>
  </div>
);

export default MobileFrame;
