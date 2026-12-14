import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Signup = ({ err }) => {
  return (
      <div className="bg-[#F5F3FF]  w-full  min-h-200 pt-5">
     <Navbar />
      <div className="my-5  w-[80%] md:w-150 md:h-140 md:p-10  md:text-2xl mx-auto  rounded-2xl p-5  bg-white">
        <h1 className="font-bold md:text-5xl text-2xl">Create your account</h1>
        <p className="md:text-2xl text-xl my-3 text-gray-500">
          Start organizing your day with TaskFlow.
        </p>
        {err && <p style={{ color: "red" }}>{err}</p>}
        <form action="https://taskflow-backend-3eeo.onrender.com/Signup" method="POST">
          <label htmlFor="fullname" className="font-medium  mr-auto">
            Name 
          </label>
          <br />

          <input
            type="text"
            name="fullname"
            id="fullname"
            placeholder="Your name"
            className="border rounded-xl py-2 px-3 w-[90%] mb-3"
          />
          <br />
          <label htmlFor="email" className="font-medium">
            Email
          </label>
          <br />
          <input
            type="email"
            name="email"
            id="email"
            placeholder="you@example.com"
            className="border rounded-xl py-2 px-3 w-[90%] mb-3"
          />
          <br />
          <label htmlFor="password" className="font-medium">
            Password
          </label>
          <br />

          <input
            type="password"
            name="password"
            id="password"
            placeholder="At least 6 characters"
            className="border rounded-xl py-2 px-3 w-[90%] mb-3"
          />
          <br />

          <button className="bg-[#5c3eee] text-white border rounded-xl py-2 px-3 w-[90%] mb-3">
            Create account
          </button>
        </form>
        <p className="text-gray-700  text-2sm flex justify-center items-center   gap-2 p-5">
          <p>Already have an account?</p> 
          <Link to='/login' className="text-[#5c3eee] font-bold ">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
