import { useState } from "react";
import { Link } from "react-router-dom";
import { LogOut, Menu, X } from "lucide-react";
import CompanyLogo from "../../assets/images/logo.png";

const AdminNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between border- sm:px-3 md:px-6 lg:px-10 border-b border-gray-300 shadow-md font-serif bg-white/70 backdrop-blur-lg sticky top-0 z-50">
      {/* Logo */}
      <img className="p-2" src={CompanyLogo} alt="Company Logo" width={150} />

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center justify-between w-full">
        <ul className="flex space-x-8 px-6 py-2 rounded-xl backdrop-blur-2xl bg-blue-300/30 shadow-md">
          <li className="cursor-pointer hover:text-red-600 transition">
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li className="cursor-pointer hover:text-red-600 transition">
            <Link to="/form">Generate Certificate</Link>
          </li>
          <li className="cursor-pointer hover:text-red-600 transition">
            <Link to="/certificates">View All Certificates</Link>
          </li>
        </ul>

        <div className="flex items-center space-x-2 cursor-pointer hover:text-red-500 transition">
          <Link to="/AdminSignIn" className="font-semibold text-lg">
            Logout
          </Link>
          <LogOut />
        </div>
      </div>

      <button
        className="lg:hidden p-2 text-gray-700 hover:text-blue-600  border-2 mx-2 hover:cursor-pointer hover:bg-blue-200 hover:rounded-xl  duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {isOpen && (
        <div className="absolute top-14 left-0 w-full bg-white backdrop-blur-md shadow-lg lg:hidden animate-slide-down">
          <ul className="flex flex-col items-center  space-y-6 py-6 text-lg ">
            <li onClick={() => setIsOpen(false)} className="cursor-pointer hover:text-blue-600 transition border-red-300 " >
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li onClick={() => setIsOpen(false)} className="cursor-pointer hover:text-blue-600 transition">
              <Link to="/form">Generate Certificate</Link>
            </li>
            <li onClick={() => setIsOpen(false)} className="cursor-pointer hover:text-blue-600 transition ">
              <Link to="/certificates">View All Certificates</Link>
            </li>
            <li className="flex items-center space-x-2 text-red-600" onClick={() => setIsOpen(false)}>
              <LogOut />
              <Link to="/AdminSignIn">Logout</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default AdminNavbar;
