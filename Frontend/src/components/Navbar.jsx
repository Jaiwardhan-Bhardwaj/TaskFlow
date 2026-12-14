import React from "react";
import { IoCheckbox } from "react-icons/io5";
import { NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <div className="flex w-[95%] md:text-xl text-xs  justify-between gap-5 mx-2  rounded-3xl p-4    bg-white">
      <div className="flex font-bold mt-1 text-2xs md:text-3xl ">
        <IoCheckbox className="mt-0.5" style={{ color: "#5c3eee"}} />
        <p>Task</p>
        <p className="text-[#5c3eee]">Flow</p>
      </div>
      <div className="nav-links mt-1 flex gap-12 justify-between font-semibold">
        <NavLink to="/" style={{ textDecoration: "none" }}  end>
          Home
        </NavLink>
        <NavLink to="/Login" style={{ textDecoration: "none" }}>
          Login
        </NavLink>
        <NavLink to="/Signup" style={{ textDecoration: "none" }}>
          SignUp
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
