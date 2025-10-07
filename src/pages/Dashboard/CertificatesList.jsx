import React from 'react'
import AdminNavbar from '../../components/myComponents/AdminNavbar'
// import CertificateImage from '../../assets/images/CertificateIcon.png';; 
const CertificatesList = () => {


 const data = {
    Heading: "All Certificates",
    SubHeading: "Manage, review, and download issued certificates.",
  };

  return (
    <div className='bg-[#c2d8f0] min-h-screen'>
 <AdminNavbar/>
 <div className="text-center flex flex-col gap-4 mt-7  ">
        <h1 className="text-5xl text-gray-800 font-bold font-serif flex justify-center">
          {data.Heading} 
          <img src="/certificateSVG.svg" alt="CertificateSVG" width={50} className='m-2' />
        </h1>
        <p className="text-2xl text-gray-700 font-serif">{data.SubHeading}</p>
      </div>
   <div className="m-5 overflow-x-auto ">
  <table className="w-full border-collapse rounded-xl overflow-hidden shadow-xl backdrop-blur-md bg-white/80 animate-fade-in">
    <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
      <tr>
        <th className="px-4 py-3 text-left font-semibold tracking-wide">Serial No.</th>
        <th className="px-4 py-3 text-left font-semibold tracking-wide">Date of Issue</th>
        <th className="px-4 py-3 text-left font-semibold tracking-wide">Certificate ID</th>
        <th className="px-4 py-3 text-left font-semibold tracking-wide">Organisation Name</th>
        <th className="px-4 py-3 text-left font-semibold tracking-wide">Testing Dates</th>
        <th className="px-4 py-3 text-left font-semibold tracking-wide">Audit Dates</th>
        <th className="px-4 py-3 text-center font-semibold tracking-wide">Action</th>
      </tr>
    </thead>
    <tbody className="divide-y-2 divide-gray-200 ">
      {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].map((id) => (
        <tr
          key={id}
          className="hover:bg-blue-100  transition duration-300 ease-in-out transform hover:scale-[1.01] text-sm md:text-base hover:cursor-pointer cursor-default"
        >
          <td className="px-4 py-3 ">{id}</td>
          <td className="px-4 py-3">21/12/200{id}</td>
          <td className="px-4 py-3">20206/DS/12{id}</td>
          <td className="px-4 py-3 font-semibold">Demo Organisation {id}</td>
          <td className="px-4 py-3">21/12/200{id} - 23/12/200{id}</td>
          <td className="px-4 py-3">21/12/200{id} - 23/12/200{id}</td>
          <td className="px-4 py-3 text-center flex space-x-2 items-center  justify-self-center border-x-2">
            <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm shadow-md transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer ">
              Delete
            </button>
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-1 rounded-md text-sm shadow-md transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg cursor-pointer">
              View 
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>






    </div>
  )
}

export default CertificatesList