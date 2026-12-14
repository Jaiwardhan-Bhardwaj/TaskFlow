import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { IoCheckbox } from "react-icons/io5";

const NavbarLogin = () => {
  const navigate = useNavigate();
  async function HandleLogout() {
    const response = await fetch("https://taskflow-backend-3eeo.onrender.com/Logout", {
      method: "POST",
      credentials: "include",
    });
    navigate("/");
  }
  return (
    <div className="flex w-[95%] md:text-xl text-xs  justify-between gap-5 mx-2  rounded-3xl p-4    bg-white">
      <div className="flex font-bold mt-1 text-2xs md:text-3xl ">
        <IoCheckbox className="mt-0.5" style={{ color: "#5c3eee" }} />
        <p>Task</p>
        <p className="text-[#5c3eee]">Flow</p>
      </div>
      <div className="nav-links mt-1 flex gap-12 justify-between font-semibold">
        <NavLink to="/Dashboard" end>
          Home
        </NavLink>
        <button onClick={() => HandleLogout()} className="mb-4">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default NavbarLogin;
