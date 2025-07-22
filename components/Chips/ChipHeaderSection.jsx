import React from "react";

const ChipHeaderSection = ({ title }) => {
  return (
    <div className="overflow-x-clip inline-flex items-center px-3 py-1 space-x-2 border rounded-full">
      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
      <div className="relative overflow-hidden max-w-[120px] justify-start items-center">
        <p className="w-auto whitespace-no-wrap font-nexa text-sm uppercase font-medium animate-marquee">{title}</p>
      </div>
    </div>
  );
};

export default ChipHeaderSection;
