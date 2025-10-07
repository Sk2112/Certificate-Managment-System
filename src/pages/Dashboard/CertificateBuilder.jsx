import React from 'react'
import { Button } from '../../components/ui/button';
import CeritificateFooterImage from "../../assets/images/certificateFooter.png";
import CeritificateHeaderImage from "../../assets/images/cerificateHeader.png";
import { Download, CloudUpload, ArrowLeft } from "lucide-react"

export const CertificateBuilder = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex flex-col items-center p-8">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-gray-800 mb-6 animate-fadeIn">
        🎓 Your Certificate
      </h1>
      <p className="text-gray-600 mb-8 text-center max-w-xl">
        Congratulations! Here is your generated certificate. You can download it
        or save it securely in the cloud.
      </p>

      {/* Certificate Image */}
      <div className="shadow-xl rounded-xl overflow-hidden border-4 border-black hover:scale-101 transition-transform duration-500 bg-white p-8">
       
       <div className='w-4xl h-auto'>
          <img src={CeritificateHeaderImage} alt="CeritificateHeaderImage"  className='w-full'/>
      <h2 className='text-center text-4xl  '>VAPT COMPLIANCE CERTIFICATE</h2>
      
     <div className='flex w-4xl justify-between my-3 mx-1 '>
       <div className='flex items-center space-x-1 space-y-0.5'>
        <h3 className='text-lg font-semibold'>Certificate No.:</h3>
        <h3>2025/INFO/082</h3>
      </div>
      <div className='flex items-center space-x-1.5 space-y-0.5'>
        <h3 className='text-lg font-semibold'>Date of Issue:</h3>
        <h3> July 02nd, 2025</h3>
      </div>
     </div>

{/* organisation Table */}
<div className="certificate-info w-full border border-black text-sm font-sans">
  
  <div className="flex border-b border-black ">
    <div className="w-1/3 font-bold p-2 border-r border-black">
      Name of Organization
    </div>
    <div className="w-2/3 p-2 ">
      <b>Controller General of Communication Accounts</b>
    </div>
  </div>

  <div className="flex border-b border-black ">
    <div className="w-1/3 font-bold p-2 border-r border-black">
      Website Tested:
    </div>
    <div className="w-2/3 p-2 text-blue-600 underline">
      https://cgca.gov.in/
    </div>
  </div>

  <div className="flex border-b border-black ">
    <div className="w-1/3  font-bold p-2 border-r border-black">
      URL Hash Value:
    </div>
    <div className="w-2/3 p-2">
      3f40fd31dee99faf030c3592a3567482b3605dd8
    </div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/3  font-bold p-2 border-r border-black">
      Production URL:
    </div>
    <div className="w-2/3 p-2 text-blue-600 underline">
      https://cgca.gov.in/
    </div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/3  font-bold p-2 border-r border-black">
      Test/ Audit Agency:<br/>Empanelment No
    </div>
    <div className="w-2/3 p-2">
      INFOCUS IT CONSULTING PVT LTD <br/>
      3(15)/2024-CERT-In (Vol. XIV)-E130
    </div>
  </div>

  <div className="flex">
    <div className="w-1/3 font-bold p-2 border-r border-black ">
      Testing/ Audit Dates:
    </div>
    <div className="w-2/3 p-2">
      06.06.2025 to 09.06.2025
    </div>
  </div>
</div>


<div className="my-1 m-1">
<h1 className='font-semibold'>Test/ Audit Result Summary</h1>
</div>



<div className="w-full border border-black text-sm font-sans">
  
  <div className="flex font-bold text-center bg-gray-200 border-b border-black">
    <div className="w-1/6 p-2 border-r border-black">OWASP Top Ten(2021)</div>
    <div className="w-2/6 p-2 border-r border-black">Web Application Vulnerabilities</div>
    <div className="w-1/6 p-2 border-r border-black">Compliance</div>
    <div className="w-1/6 p-2">Remark</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A1</div>
    <div className="w-2/6 p-2 border-r border-black">Broken Access Control</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A2</div>
    <div className="w-2/6 p-2 border-r border-black">Cryptographic Failures</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A3</div>
    <div className="w-2/6 p-2 border-r border-black">Injection</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A4</div>
    <div className="w-2/6 p-2 border-r border-black">Insecure Design</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A5</div>
    <div className="w-2/6 p-2 border-r border-black">Security Misconfiguration</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A6</div>
    <div className="w-2/6 p-2 border-r border-black">Vulnerable and Outdated Components</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A7</div>
    <div className="w-2/6 p-2 border-r border-black">Identification and Authentication Failures</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A8</div>
    <div className="w-2/6 p-2 border-r border-black">Software and Data Integrity Failures</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex border-b border-black">
    <div className="w-1/6 p-2 border-r border-black text-center">A9</div>
    <div className="w-2/6 p-2 border-r border-black">Security Logging and Monitoring Failures</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>

  <div className="flex">
    <div className="w-1/6 p-2 border-r border-black text-center">A10</div>
    <div className="w-2/6 p-2 border-r border-black">Server-Side Request Forgery</div>
    <div className="w-1/6 p-2 border-r border-black">Satisfactory</div>
    <div className="w-1/6 p-2">Nil</div>
  </div>
</div>

<div>
  <h6 className='font-semibold'>Conclusion:</h6>
  <p>The above-mentioned web application is free from OWASP Top 10, 2021 (and any other known) except 2 low 
open issues and risk accepted by client, application is Safe for Hosting.</p>
</div>


 <div className="mt-2">
        <p>Issued By :</p>
        <h3 className="font-bold text-lg">JAGBIR SINGH</h3>
        <h3 className="font-bold text-lg">CEH, CHFI ,CISA</h3>
        <h3 className="font-semibold">Head Cyber Security</h3>
        <h3 className="font-bold text-lg">INFOCUS IT CONSULTING PVT. LTD.</h3>
        <h3 className="font-bold">Validity & Disclaimer: </h3>
        <p className="text-[12px]">
          This certificate is valid for one year from the date of issuance,
          provided that there are no significant changes to the tested
          infrastructure, applications, or network environment...
        </p>
</div>

  <img
        src={CeritificateFooterImage}
        alt="FooterImage"
        className="w-full"
      />

   
       </div>
      </div>

    <div className="flex flex-wrap gap-4 mt-10">
  <Button
    className="px-6 py-3 rounded-xl text-lg font-semibold shadow-lg bg-blue-600 text-white hover:bg-blue-700 hover:scale-103 transition-all cursor-pointer"
  >
    <Download className="mr-2 h-5 w-5" /> Download
  </Button>

  <Button
    variant="outline"
    className="px-6 py-3 rounded-xl text-lg font-semibold shadow-md hover:bg-blue-50 transition-all hover:scale-103 cursor-pointer"
  >
    <CloudUpload className="mr-2 h-5 w-5" /> Save to Cloud
  </Button>

  {/* Back Action */}
  <Button
    variant="ghost"
    className="px-6 py-3 rounded-xl text-lg font-semibold hover:bg-gray-100 transition-all hover:scale-103 cursor-pointer"
  >
    <ArrowLeft className="mr-2 h-5 w-5" /> Back to Form
  </Button>
</div>




    </div>
  );
};


 CertificateBuilder