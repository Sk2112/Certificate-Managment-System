import { Button } from "../../components/ui/button";
import AdminNavbar from "../../components/myComponents/AdminNavbar";
import { Link, useNavigate } from "react-router-dom";
import { DateInput } from "../../components/myComponents/DateInput";
import { Controller, useForm } from "react-hook-form";

const CertificateForm = () => {
  //  handling input heading data--------->
  const data = {
    Heading: "Issue New Certificate",
    SubHeading: "Fill all required fields carefully.",
  };
  const navigate = useNavigate();

  // handling form validation here-------------->
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      validationEndDate: "",
      validationStartDate: "",
      dateOfIssue: "",
      testingStartDate: "",
      testingEndDate: "",
    },
  });

  const onSubmit = async (formData) => {
    console.log("Form Data before saving:", formData);
    console.log("working");

    navigate("/pdf");
  };

  return (
    <div className="bg-[#c2d8f0] min-h-screen">
      <AdminNavbar />
      <div className="text-center flex flex-col gap-4 mt-7  ">
        <h2 className="text-5xl text-gray-800 font-bold font-serif">
          {data.Heading}
        </h2>
        <p className="text-2xl text-gray-700 font-serif">{data.SubHeading}</p>
      </div>
      {/* main box  */}
      <div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mt-5  w-3/4 mx-auto border-2 border-gray-400  p-10 backdrop-blur-3xl bg-white/10 rounded-xl shadow-lg ">
            <h1 className="text-center font-semibold font-serif text-2xl">
              Certificate & Organization Details
            </h1>

            {/* 2. Organization Details */}
            <div className="lg:grid lg:grid-cols-1 gap-x-6 md:grid md:grid-cols-1 sm:grid sm:grid-cols-1">
              <div className="my-6">
                <h1 className=" md:text-2xl  lg:text-2xl   text-white  bg-gradient-to-r from-blue-400 to-cyan-500  rounded-xl  flex items-center justify-center h-10 my-3 px-5 shadow-lg">
                  ORGANISATION DETAILS
                </h1>
                <div className="flex flex-col space-y-4 ">
                  <div className="flex flex-col space-y-1">
                    <label>
                      Name of Organization{" "}
                      <span className="text-red-700"> * </span>
                    </label>
                    <input
                      type="text"
                      {...register("organisationName", { required: true })}
                      placeholder="Enter Organisation Name"
                      className="p-1  px-2 border-4 rounded-xl border-gray-400 font-semibold outline-none "
                    />
                    {errors.organisationName?.type === "required" && (
                      <p
                        role="alert"
                        className="font-sm text-red-600 text-center"
                      >
                        Organisation Name is Required
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col space-y-1 ">
                    <label>
                      Website Tested <span className="text-red-700"> * </span>
                    </label>
                    <input
                      type="text"
                      {...register("websiteTested", { required: true })}
                      placeholder="Enter WebSite Tested"
                      className="p-1  px-2 border-4 rounded-xl border-gray-400 font-semibold outline-none"
                    />
                    {errors.websiteTested?.type === "required" && (
                      <p
                        role="alert"
                        className="font-sm text-red-600 text-center"
                      >
                        Website Testing is Required
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col space-y-1 ">
                    <label>
                      URL Hash Value <span className="text-red-700"> * </span>
                    </label>
                    <input
                      type="text"
                      {...register("urlHashValue", { required: true })}
                      placeholder="Enter Url Hash Value"
                      className="p-1  px-2 border-4 rounded-xl border-gray-400 font-semibold outline-none"
                    />
                    {errors.urlHashValue?.type === "required" && (
                      <p
                        role="alert"
                        className="font-sm text-red-400 text-center"
                      >
                        Url Hash Value is Requireed
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col space-y-1 ">
                    <label>
                      Production URL <span className="text-red-700"> * </span>
                    </label>
                    <input
                      type="text"
                      {...register("productionUrl", { required: true })}
                      placeholder="Enter Production Url "
                      className="p-1  px-2 border-4 rounded-xl border-gray-400 font-semibold outline-none"
                    />
                    {errors.productionUrl?.type === "required" && (
                      <p
                        role="alert"
                        className="font-sm text-red-600 text-center"
                      >
                        Production Url is Required
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/*1.  Certificate Info */}
              <div className="my-6">
                <h1 className="  md:text-2xl  lg:text-2xl   text-white  bg-gradient-to-r from-blue-400 to-cyan-500  rounded-xl  flex items-center justify-center h-10 my-3 px-5">
                  CERTIFICATE INFO
                </h1>
                <div className="flex flex-col space-y-4 ">
                  <div className="flex flex-col space-y-1">
                    <label>Certificate ID</label>
                    <input
                      type="text"
                      {...register("certificateId")}
                      placeholder="Enter Certificate ID"
                      className="p-1  px-2 border-4 rounded-xl border-gray-400 font-semibold outline-none "
                    />
                  </div>
                  <div className="flex flex-col space-y-1 ">
                    <label>
                      Date Of Issue <span className="text-red-700"> * </span>
                    </label>
                    <Controller
                      name="dateOfIssue"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <DateInput
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="Issue Date"
                        />
                      )}
                    />
                    {errors.dateOfIssue?.type === "required" && (
                      <p
                        role="alert"
                        className="text-center font-sm text-red-600"
                      >
                        Issue Date is Missing
                      </p>
                    )}
                  </div>
                </div>
              </div>
              {/* 3. Audit Agency Details */}
              <div className="my-6">
                <h1 className=" md:text-2xl  lg:text-2xl   text-white  bg-gradient-to-r from-blue-400 to-cyan-500  rounded-xl  flex items-center justify-center h-10 my-3 px-5 ">
                  AUDIT AGENCY DETAILS
                </h1>
                <div className="flex flex-col space-y-4">
                  <div className="flex flex-col space-y-2 ">
                    <label>
                      Start date{" "}
                      <span className="text-red-700"> * </span>
                    </label>

                    <Controller
                      name="StartDate"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <DateInput
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="Select Start Date"
                        />
                      )}
                    />

                    {errors.StartDate?.type === "required" && (
                      <p
                        role="alert"
                        className="text-center text-sm text-red-600"
                      >
                        {" "}
                        Date is missing
                      </p>
                    )}

                    <label>
                      End date
                      <span className="text-red-700"> * </span>
                    </label>
                    <Controller
                      name="EndDate"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <DateInput
                          value={field.value}
                          onChange={field.onChange}
                          placeholder="Select end date"
                        />
                      )}
                    />

                    {errors.EndDate?.type === "required" && (
                      <p
                        role="alert"
                        className="text-center text-sm text-red-600"
                      >
                        {" "}
                        Date is missing
                      </p>
                    )}
                  </div>
                </div>
              </div>

{/* adding herr  */}
              <div className="my-6">
                <h1 className="  md:text-2xl  lg:text-2xl   text-white  bg-gradient-to-r from-blue-400 to-cyan-500  rounded-xl  flex items-center justify-center h-10 my-3 px-5">
                  CONCLUSION
                </h1>
                <div className="flex flex-col space-y-4 ">
                  <div className="flex flex-col space-y-1">
                    <label>Conclusion</label>
                    <textarea
                      {...register("conclusion")}
                      placeholder="Enter Conclusion Here"
                      className="p-1  px-2 border-4 rounded-xl border-gray-400 font-semibold outline-none "
                    ></textarea>
                  </div>
                </div>
              </div>
            


            </div>
          </div>


          <div className=" my-5 space-y-5 text-center ">
            <div>
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-blue-200 text-blue-800 font-medium hover:bg-blue-300 transition cursor-pointer"
              >
                Preview Certificate{" "}
              </button>
            </div>
            <div>
              <button
                type="reset"
                onClick={() => {
                  if (
                    window.confirm("Are you sure you want to reset all fields?")
                  ) {
                    reset();
                  }
                }}
                className="px-5 py-2 rounded-lg border border-gray-400 text-gray-600 hover:bg-gray-100 transition cursor-pointer"
              >
                Reset Certificate{" "}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Main Ui of UI  */}
      <div className=" font-semibold  text-center">
        <p className="px-5"> &copy; 2024 INFOCUS-IT. All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default CertificateForm;
