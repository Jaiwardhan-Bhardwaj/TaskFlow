import React from "react";
import Navbar from "../components/Navbar";
import Dashboard from "./Dashboard";
import hero from "../assets/hero_Image.png";
import { IoCheckbox } from "react-icons/io5";
import { BsStars } from "react-icons/bs";
import { MdOutlineSupervisorAccount } from "react-icons/md";
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoLogInOutline } from "react-icons/io5";
import Box from "../components/Box";
import { FaTasks } from "react-icons/fa";
import { GiProgression } from "react-icons/gi";
import { IoPerson } from "react-icons/io5";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="bg-[#F5F3FF] py-5 w-full  min-h-200  ">
      <Navbar />
      <div className="flex justify-between  ">
        <div className="ml-5  w-[50%] text-xs md:text-xl md:ml-10">
          <p className="font-bold p-2 mt-10  w-20  md:w-fit  bg-purple-100 rounded-2xl  text-[#5c3eee]">
            <BsStars className="inline " />
            Stay Productive
          </p>
          <div className="mt-5 text-xl  md:text-6xl">
            <p className="font-bold  "> Manage Your Tasks. </p>
            <p className="font-bold text-[#5c3eee]"> Achieve More.</p>
            <br />
            <h4 className="text-xs md:text-2xl ">
              Organize your daily tasks, track your progress,
              <br /> and get things done with TaskFlow.
            </h4>
          </div>
          <div className="relative z-10 flex  mt-10  gap-20 md:gap-50 ">
            <Link
              to="/Signup"
              className="flex justify-center items-center  font-bold p-5  py-0.5 gap-2  text-xs md:text-xl md:h-20 rounded-2xl text-white bg-[#5c3eee]"
            >
              <MdOutlineSupervisorAccount className="text-2xl md:text-4xl" />
              <p className="">Create Your Account</p>
              <IoIosArrowRoundForward className="text-2xl md:text-4xl" />
            </Link>
            <Link
              to="/login"
              className="flex justify-center items-center  font-bold p-5  py-0.5 gap-2  text-xs md:text-2xl  border-2 border-[#5c3eee] text-[#5c3eee] rounded-2xl bg-white"
            >
              <IoLogInOutline className="text-xl md:text-4xl" /> Login
            </Link>
          </div>
        </div>
        <div className=" mt-5">
          <img src={hero} alt="Img" className="h-50 md:h-120  md:w-100" />
        </div>
      </div>

      <div className="text-center mt-5 text-xs md:text-4xl">
        <p className="inline-block font-bold p-2 mt-5  bg-purple-100 rounded-2xl  text-[#5c3eee]">
          Why TaskFlow?
        </p>
        <p className="font-bold text-xl my-5 md:text-5xl">
          Simple. Useful. Effective
        </p>
        <p className="  ">
          Everything you need to manage your tasks efficiently.
        </p>
      </div>
      <div className="justify-between m-5  gap-2 grid grid-cols-1 md:grid-cols-2 lg:flex">
        <Box
          title="Create Tasks"
          description="Add and organise your daily tasks."
          Lefticon={FaTasks}
          Arrow={IoIosArrowRoundForward}
          color="#4B2BC4"
          bgcolor="#EAE6FF"
        />
        <Box
          title="Track Progress"
          description="Mark tasks as completed and monitor progress."
          Lefticon={GiProgression}
          Arrow={IoIosArrowRoundForward}
          color="#15803D"
          bgcolor="#DCFCE7"
        />
        <Box
          title="Personal Account"
          description="Keep your tasks associated with your account."
          Lefticon={IoPerson}
          Arrow={IoIosArrowRoundForward}
          color="#D97706"
          bgcolor="#FEF3C7"
        />
      </div>
    </div>
  );
};

export default Home;
