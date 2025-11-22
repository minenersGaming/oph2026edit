"use client";
import LightRegister from "@/vectors/LightRegister";
import { useFormik } from "formik";
import ListedOptions from "@/components/ListedOptions";
import { useSession } from "@/lib/auth-client";

//add initail email

const RegisterPage = () => {
  const { data: session, isPending } = useSession();

  const formik = useFormik({
    initialValues: {
      email: session?.user?.email || "",
      type: "",
      subtype: "", //start val
    },
    onSubmit: (values) => {
      console.log("Form submitted:", values);
      //API here
    },
  });

  const typeOptions = [
    { value: "program", label: "สายการเรียน" },
    { value: "club", label: "ชมรม" },
    { value: "gifted", label: "โครงการพัฒนาความสามารถพิเศษ" },
    { value: "organization", label: "องค์กรนักเรียน" },
  ];

  if (isPending) return <p>Loading...</p>;
  return (
    <div className="w-screen h-screen register-gradient-blue relative overflow-visible">
      <LightRegister className="absolute z-1 block h-full w-auto" />
      <div className="absolute flex justify-center items-center w-full h-full">
        <div className="absolute z-2 w-[80%] -translate-y-[5vh] rounded-md bg-white  max-w-[800px]">
          <div className="w-full flex justify-center pt-6 pb-3">
            <p className="w-[476px] text-black text-center font-inter text-3xl font-semibold leading-normal ">
              กรอกข้อมูล
            </p>
          </div>
          <div>
            <form onSubmit={formik.handleSubmit}>
              <div className="relative w-full">
                <input
                  type="text"
                  name="email"
                  placeholder="clubs@triamudom.ac.th"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  className="border-2 border-gray-300 rounded px-3 pt-2 pb-2 w-[90%] block relative left-1/2 -translate-x-1/2"
                />
                <label className="absolute top-0 -translate-y-1/2 left-[10%] text-gray-400 text-sm bg-white p-1">
                  Email
                </label>
              </div>
              <div className="py-2 px-[10%]">
                <p className="mb-2">ประเภท</p>
                <div className="flex flex-col gap-2 mb-4">
                  {typeOptions.map((option) => (
                    <label key={option.value}>
                      <input
                        type="radio"
                        name="type"
                        value={option.value}
                        checked={formik.values.type === option.value}
                        onChange={formik.handleChange}
                        className="mr-2"
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                {formik.values.type === "" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      className="border-gray-300 border rounded p-2 text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        โปรดเลือกประเภทก่อน
                      </option>
                    </select>
                  </div>
                )}
                {formik.values.type === "program" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      value={formik.values.subtype}
                      onChange={formik.handleChange}
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        สายการเรียน
                      </option>
                      <ListedOptions Category="Programs" />
                    </select>
                  </div>
                )}
                {formik.values.type === "club" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      value={formik.values.subtype}
                      onChange={formik.handleChange}
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        ชมรม
                      </option>
                      <ListedOptions Category="Clubs" />
                      {/* add ชมรมและ รหัสชมรมเพิ้ม */}
                    </select>
                  </div>
                )}
                {formik.values.type === "gifted" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      value={formik.values.subtype}
                      onChange={formik.handleChange}
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        โครงการความสามารถพิเศษ
                      </option>
                      <ListedOptions Category="Gifted" />
                      {/* แก้ไขคำนำหน้า */}
                    </select>
                  </div>
                )}
                {formik.values.type === "organization" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      value={formik.values.subtype}
                      onChange={formik.handleChange}
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        องค์กรนักเรียน
                      </option>
                      <ListedOptions Category="Organizations" />
                      {/* แก้ไขชื่อองค์กร */}
                    </select>
                  </div>
                )}
              </div>

              <div className="w-full flex justify-center">
                <button
                  type="submit"
                  className=" hover:scale-105 transition-all border border-[#4565DB] text-[#4565DB] bg-transparent  hover:bg-[#4565DB] hover:text-white text-lg font-semibold rounded-[7px] mt-3 mb-7 py-1 px-6 uppercase"
                >
                  submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;
