import React from "react";
import AdminNavbar from "../../components/myComponents/AdminNavbar";
import DashboardImage from "../../assets/images/Dashboard.png";
import { Button } from "../../components/ui/button";
import { Link } from "react-router-dom";
import { Eye } from 'lucide-react';
import { Trash2 } from 'lucide-react';  
const Dashboard = () => {
  return (
    <div className="min-h-screen bg-blue-200">
      <AdminNavbar />

      <div className="p-10 text-center">
        <h1 className="text-4xl md:text-6xl font-semibold text-gray-800 font-serif">
          WELCOME ADMIN
        </h1>
      </div>

      {/* Major box  */}
      <div className=" lg:flex lg:flex-row lg:justify-between space-y-5 space-x-6  md:px-10 lg:px-30 mt-5 mx-5 flex flex-col-reverse">
        <div className=" flex flex-col lg:w-180 md:w-150 space-y-4">
          <div className=" h-24 flex justify-center items-center bg-white/40 backdrop-blur-3xl shadow-lg rounded-xl cursor-pointer m-2">
            <h1 className="lg:text-4xl text-2xl font-serif">
              Certificates Generated :{" "}
              <span className="text-green-700 font-bold text-5xl ">21</span>
            </h1>
          </div>
          <div className=" p-2 lg:h-100  flex flex-col space-y-3  items-center justify-center bg-white/40 backdrop-blur-3xl shadow-lg rounded-xl cursor-pointer overflow-y-auto">
            <div className="flex space-x-4 items-center">
              <h1 className="lg:text-4xl text-xl text-center font-serif">
                Recent Certificates
              </h1>
              <img
                src="/public/certificateSVG.svg"
                alt="certificateSVG"
                className="w-8 lg:w-12  "
              />
            </div>
            <table className="w-full mt-2 mx-1  border-separate border-spacing-y-2 lg:border-separate lg:border-spacing-7 font-serif">
              <thead>
                <tr className=" lg:text-xl text-sm font-serif">
                  <th>Certificate ID</th>
                  <th>Organisation Name</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody className="lg:text-xl">
                <tr className="text-center">
                  <td>3</td>
                  <td>Organisation Name</td>
                  <td className="flex justify-evenly ">
                      <Eye className="text-gray-700  hover:text-blue-500" />
                       <Trash2 className="text-red-400" />
                  </td>
                </tr>
                <tr className="text-center">
                  <td>3</td>
                  <td>Organisation Name</td>
                  <td className="flex justify-evenly ">
                      <Eye className="text-gray-700  hover:text-blue-500" />
                       <Trash2 className="text-red-400" />
                  </td>
                </tr>
                <tr className="text-center">
                  <td>3</td>
                  <td>Organisation Name</td>
                  <td className="flex justify-evenly ">
                      <Eye className="text-gray-700  hover:text-blue-500" />
                       <Trash2 className="text-red-400" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* image of Dashboard  */}
        <img
          className="md:w-150  lg:w-180 rounded-xl"
          src={DashboardImage}
          alt="Dashboard Image"
        />
      </div>



      <div className="text-center mt-5">
        <Button className="cursor-pointer bg-red-500 text-white hover:text-white hover:bg-red-600 px-13 py-6  ">
          <Link to="/form">Generate New Certificate</Link>
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;
