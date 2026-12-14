import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Login = () => {
  const navigate = useNavigate();
  const [err, setErr] = useState("");
  const HandleUserLogin = async (e) => {
    setErr("");
    e.preventDefault();
    try {
      const formData = new FormData(e.target);
      const response = await fetch("https://taskflow-backend-3eeo.onrender.com/Login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
        credentials: "include",
      });
      const data = await response.json();
      if (!response.ok) {
        setErr(data.err);
      } else {
        navigate("/Dashboard");
      }
    } catch (Err) {
      setErr("Server Error");
    }
  };
  return (
    <div className="bg-[#F5F3FF]  w-full  min-h-200   pt-5">
      <Navbar/>
      <div className="my-5  w-[80%] md:w-150 md:h-120 md:p-10  md:text-2xl mx-auto  rounded-2xl p-5  bg-white">
        <h1 className="font-bold text-2xl md:text-5xl">Welcome Back!</h1>
        <h1 className="md:text-2xl text-xs my-3 text-gray-500">
          Log in to see your tasks.
        </h1>

        {err && <p style={{ color: "red" }}>{err}</p>}
        <form
          className="text-left"
          onSubmit={(e) => {
            HandleUserLogin(e);
          }}
        >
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
            className="border rounded-xl py-2 px-3 w-[90%]"
          />
          <br />
          <button className="bg-[#5c3eee] text-white font-bold rounded-2xl w-[90%] p-2 mt-5 ">
            Log In
          </button>
        </form>
        <div className="text-gray-700  text-2sm flex justify-center items-center   gap-2 p-5">
          <p> New to TaskFlow?</p>
          <Link to="/SignUp" className="text-[#5c3eee] font-bold ">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
