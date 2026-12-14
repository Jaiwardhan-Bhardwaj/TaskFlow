import React from "react";

const Box = ({ title, description, Lefticon, Arrow,color,bgcolor }) => {
  return (
    <div className="flex justify-center items-center bg-white  p-1 gap-2 md:p-5 md:gap-5       rounded-2xl ">
      <div >  
        <Lefticon className="text-3xl md:text-6xl  rounded-xl p-1" style={{backgroundColor:bgcolor }}  color={color}/>
      </div>
      <div className="text-xs md:text-2xl  ">
        <h1 className="text-xl mb-1 md:text-3xl font-bold  ">{title}</h1>
        <p className="hidden md:block " >{description}</p>
      </div>
      <div >
        <Arrow className="text-3xl md:text-6xl rounded-xl p-1 " style={{backgroundColor:bgcolor }} color={color} />
      </div>
    </div>
  );
};

export default Box;
