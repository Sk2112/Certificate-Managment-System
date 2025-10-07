import React from 'react'

import Navbar from "../../components/myComponents/Navbar";
import SignInImage from "../../assets/images/SignUp.png";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const AdminSignUp = () => {
const navigate = useNavigate();

const data ={
  Heading:"Admin Portal",
  SubHeading:"Secure access for certificate management.",
  SignInHeading:"Create Admin Account",
  SignInSubHeading:"Register to manage and issue certificates for the organization.",
  SignUpHeading:" Already have an account ? "
  
}

const onhandleSignIn=()=>{
  navigate("/AdminSignIn")
}


   return (

    <div className="bg-gradient-to-bl from-[#2a6edc] to-[#c2d8f0] min-h-screen  ">
      <Navbar />
      <div className="text-center flex flex-col gap-4 px-10  ">
        <h2 className="text-5xl text-gray-800 font-bold font-serif">
          {data.Heading}
        </h2>
        <p className="text-2xl text-gray-700 font-serif">
          {data.SubHeading}
        </p>
      </div>
      {/* Big Box */}
      <div className="flex  justify-center m-10  backdrop-blur-3xl  bg-white/20 rounded-xl sm:p-7 md:p-7 lg:p-4 w-max mx-auto mb-2 cursor-default ">
        <div className="flex gap-8 sm:flex-col md:flex-col lg:flex-row  ">
          <img
            src={SignInImage}
            alt="SignInImage"
            width={550}
            className="rounded-xl sm:w-120 md:w-140 lg:w-190 mx-auto"
          />

          <div className="sm:flex-col space-y-4 md:flex-col lg:flex-row lg:px-10 lg:py-2 font-serif  sm:w-120 md:w-120 lg:w-100  ">
            <div className="">
              <div>
                <h2 className="text-2xl text-center font-semibold font-serif mt-6">
                  {data.SignInHeading}
                </h2>
                <p className="text-lg text-center">
                  {data.SignInSubHeading}
                </p>
              </div>
              <div className="flex flex-col space-y-4 py-5 ">
                <input
    type="text"
    className="p-2 border-2 border-blue-700 rounded-xl outline-none"
    placeholder="Enter Full Name"
  />
                <input
    type="email"
    className="p-2 border-2 border-blue-700 rounded-xl outline-none"
    placeholder="Enter Email"
  />
    <input
    type="password"
    className="p-2 border-2 border-blue-600 rounded-xl outline-none"
    placeholder="Enter Password"
  />
  <input
    type="password"
    className="p-2 border-2 border-blue-600 rounded-xl outline-none"
    placeholder="Confirm Password"
  />
              </div>
              <div className="text-center mt-5">
                <Button className="hover:bg-blue-500 cursor-pointer transition-all duration-150">SIGN UP</Button>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6  text-center">
              {data.SignUpHeading}
              <div onClick={onhandleSignIn} className="hover:text-blue-600 cursor-pointer">Sign In</div>
            </div>
          </div>
        </div>
      </div>

      {/* Big Box */}
    </div>
  );
}

export default AdminSignUp