import React from 'react'
import { Button } from "@/components/ui/button"
import HomePageImage from '../assets/images/certificate.png'
import {  User2, UserStar } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/myComponents/Navbar'
const Home = () => {
const navigate = useNavigate();


const onhandleUserButton=()=>{
  navigate('/certificate');
}
const onhandleAdminButton=()=>{
  navigate('/AdminSignIn');
}



  return (
    <div className='bg-[#f1e7db] h-screen'>
        {/* navbar */}
        <Navbar/>


     {/* heading block  */}
   <div className='text-center flex flex-col gap-4 px-10 '>
    <h2 className='text-5xl text-gray-800 font-bold'>Certificate Management System</h2>
    <p className='text-2xl text-gray-700 px-10 '>This platform allows Admins to manage certificates and Users to securely download their certificates by ID</p>
   </div>

 
   {/* buttons */}  
<div className='flex space-x-2  justify-center my-7 '>
  <Button variant="outline" className="cursor-pointer bg-red-400 text-white hover:bg-red-600  hover:text-white transition-all duration-200 " onClick={onhandleAdminButton}><UserStar/>Admin</Button>
<Button   variant="outline"  className="cursor-pointer hover:text-white hover:bg-black/40 transition-all duration-450 "   onClick={onhandleUserButton}
>  <User2 /> User</Button>
</div>

{/* image  */}
   <div className='flex justify-center'>
    <img src={HomePageImage} alt="HomePageImage" width={400} />
   </div>

{/* Footer  */}
<div className='flex justify-end  py-3 '>
<p className='px-5'> &copy; 2025 INFOCUS-IT. All Rights Reserved.</p>
</div>

    </div>
  )
}

export default Home