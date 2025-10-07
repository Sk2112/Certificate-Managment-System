import React from "react";
import companyLogo from "../../assets/images/Logo.png";
const Navbar = () => {
  return (
    <div className="flex justify-between p-1">
      {/* image  */}
      <img
        src={companyLogo}
        alt="CompanyLogo"
        width={150}
        className="transition duration-700 rounded-lg object-cover hover:scale-110"
      />
    </div>
  );
};

export default Navbar;
