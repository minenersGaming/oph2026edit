"use client";
import LightRegister from "@/vectors/LightRegister";
import { useFormik } from "formik";
import { useState } from "react";
const RegisterPage = () => {
  const formik = useFormik({
    initialValues: {
      email: "",
      type: "",
      subtype: "", //start val
    },
    onSubmit: (values) => {
      console.log("Form submitted:", values);
      //API here
    },
  });
  return (
    <div className="w-screen h-screen register-gradient-blue relative overflow-hidden">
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
                  {[1, 2, 3, 4].map((num) => (
                    <label>
                      <input
                        type="radio"
                        name="type"
                        value={num.toString()}
                        checked={formik.values.type === num.toString()}
                        onChange={formik.handleChange}
                        className="mr-2"
                      />
                      {num === 1 && "สายการเรียน"}
                      {num === 2 && "ชมรม"}
                      {num === 3 && "โครงการพัฒนาความสามารถพิเศษ"}
                      {num === 4 && "องค์กรนักเรียน"}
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
                {formik.values.type === "1" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        สายการเรียน
                      </option>
                      <option value={1}>วิทย์-คณิต</option>
                      <option value={2}>ศิลป์-คำนวณ</option>
                      <option value={3}>ศิลป์-ฝรั่งเศส</option>
                      <option value={4}>ศิลป์-สเปน</option>
                      <option value={5}>ศิลป์-จีน</option>
                      <option value={6}>ศิลป์-เยอรมัน</option>
                      <option value={7}>ศิลป์-ญี่ปุ่น</option>
                      <option value={8}>ศิลป์-เกาหลี</option>
                    </select>
                  </div>
                )}
                {formik.values.type === "2" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700">
                      <option value="" disabled selected hidden>
                        ชมรม
                      </option>
                      <option value={1}>ชมรมการ์ตูน</option>
                      <option value={2}>ของเล่นเพื่อการเรียนรู้</option>
                      <option value={3}>ชมรมคณิตศาสตร์</option>
                      <option value={4}>ชมรมคอมพิวเตอร์</option>
                      <option value={5}>ชมรมดนตรีไทย</option>
                      <option value={6}>ชมรมดนตรีสากล</option>
                      <option value={7}>ชมรมดุริยางค์</option>
                      <option value={8}>ชมรมนันทนาการ</option>
                      {/* add ชมรมและ รหัสชมรมเพิ้ม */}
                    </select>
                  </div>
                )}
                {formik.values.type === "3" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700">
                      <option value="" disabled selected hidden>
                        โครงการความสามารถพิเศษ
                      </option>
                      <option value={1}>gifted math</option>
                      <option value={2}>gifted science</option>
                      <option value={3}>gifted english</option>
                      <option value={4}>gifted thai</option>
                      {/* แก้ไขคำนำหน้า */}
                    </select>
                  </div>
                )}
                {formik.values.type === "4" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700">
                      <option value="" disabled selected hidden>
                        องค์กรนักเรียน
                      </option>
                      <option value={1}>tucmc</option>
                      <option value={2}>tupro</option>
                      <option value={3}>AIC</option>
                      <option value={4}>กน.</option>
                      {/* แก้ไขชื่อองค์กร */}
                    </select>
                  </div>
                )}
              </div>

              <div className="w-full flex justify-center">
                <button
                  type="submit"
                  className="border border-[#4565DB] text-[#4565DB] text-xl rounded-sm mt-3 mb-7 py-1 px-3 uppercase"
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
