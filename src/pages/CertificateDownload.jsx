import React from 'react'
import Navbar from '../components/myComponents/Navbar'
import { InputWithButton } from '../components/ui/InputIWithButton'

const CertificateDownload = () => {
  return (
    <div className='h-screen bg-[#f1e7db]'>

<Navbar/>
      <div className='text-center flex flex-col gap-4 px-10 '>
    <h2 className='text-5xl text-gray-800 font-bold'>Certificate Verification Portal</h2>
    <p className='text-2xl text-gray-700 px-10 '>Enter your Certificate ID below to verify and download your certificate </p>
    <svg class="absolute top-10 left-20 w-32 h-20 text-white" viewBox="0 0 64 64" fill="currentColor">
  <path d="M20 40c-6 0-10-4-10-10s4-10 10-10c1-5 6-8 11-8s10 3 11 8c6 0 10 4 10 10s-4 10-10 10H20z"/>
</svg>

   </div>
   

<div className='border flex items-center justify-center p-10 mt-10'>
  <InputWithButton/>
</div>


    </div>
  )
}

export default CertificateDownload