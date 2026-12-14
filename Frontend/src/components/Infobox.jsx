import React from "react";

const Infobox = ({ Icon, Iconcolor, count, title }) => {
  return (
    <div className="flex bg-white w-fit px-5 py-2 gap-2 rounded-2xl">
      <Icon className="mt-1 text-2xl md:text-5xl" style={{color:Iconcolor}}/>
      <div >
        <p className="text-2xs md:text-3xl font-bold">{count}</p>
        <p className="text-2xs md:text-3xl">{title}</p>
      </div>
    </div>
  );
};

export default Infobox;
