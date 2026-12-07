import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../../Storage/auth.js";
import { CommonButton, Input, Logo } from "./index.js";
import { useDispatch } from "react-redux";

import { useForm } from "react-hook-form";
import { useState } from "react";
import axios from "axios";

function Login() {
  const backurl = import.meta.env.VITE_BACKEND_URL_USER;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();
  const [error, seterror] = useState("");

  const login = async (data) => {
    seterror("");
    try {
      const session = await axios.post(`${backurl}/Login`, data);
      

      if (session) {
        const userdata = session.data.massage;
        
      
        if (userdata) {
           
          dispatch(authLogin(userdata));
          navigate("/Home");
        }
      }
    } catch (error) {
      seterror(error.response.data.data);
      
    }
  };
  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`mx-auto w-full max-w-lg bg-gray-300 rounded-xl p-10 border border-black/10`}
      >
        <div className="mb-2 flex justify-center">
          <span className="inline-block w-full max-w-[100px]">
            <Logo width="100%" />
          </span>
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-base text-black/60">
          Don&apos;t have any account?&nbsp;
          <Link
            to="/signup"
            className="font-medium text-primary transition-all duration-200 hover:underline text-blue-700 cursor-pointer"
          >
            Sign Up
          </Link>
        </p>
        {error && <p className="text-red-600 mt-8 text-center">{error}</p>}
        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-5">
            <Input
              label="Email: "
              placeholder="Enter your email"
              type="email"
              
              {...register("email", {
                required: true,
                validate: {
                  matchPatern: (value) =>
                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                },
              })}
            />
            <Input
              label="Password: "
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: true,
              })}
            />
            <CommonButton
              type="submit"
              className="w-full text-white bg-green-500 cursor-pointer hover:bg-blue-600 py-1.5"
            >
              Sign in
            </CommonButton>
            
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
