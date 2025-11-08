"use client";
import LightRegister from "@/vectors/LightRegister";
import { useState } from "react";
const RegisterPage = () => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleOptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(parseInt(e.target.value));
  };
  return (
    <div className="w-screen h-screen register-gradient-blue relative overflow-hidden">
      <LightRegister className="absolute z-1 block h-full w-auto" />
      {/*register box*/}
      <div className="absolute flex justify-center items-center w-full h-full">
        <div className="absolute z-2 w-[80%] -translate-y-[5vh] rounded-md bg-white  max-w-[800px]">
          <div className="w-full flex justify-center pt-6 pb-3">
            <p className="w-[476px] text-black text-center font-inter text-3xl font-semibold leading-normal ">
              กรอกข้อมูล
            </p>
          </div>
          <div>
            <form action="" className="">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="clubs@triamudom.com"
                  className="border-2 border-gray-300 rounded px-3 pt-2 pb-2 w-[90%] block relative left-1/2 -translate-x-1/2"
                />
                <label className="absolute top-0 -translate-y-1/2 left-[10%] text-gray-400 text-sm bg-white p-1">
                  Email
                </label>
              </div>
              <div className="py-2 px-[10%]">
                <p className="mb-2">ประเภท</p>
                <div className="flex flex-col gap-2 mb-4">
                  <label>
                    <input
                      type="radio"
                      value={1}
                      checked={selectedOption === 1}
                      onChange={handleOptionChange}
                      className="mr-2"
                    />
                    สายการเรียน
                  </label>
                  <label>
                    <input
                      type="radio"
                      value={2}
                      checked={selectedOption === 2}
                      onChange={handleOptionChange}
                      className="mr-2"
                    />
                    ชมรม
                  </label>
                  <label>
                    <input
                      type="radio"
                      value={3}
                      checked={selectedOption === 3}
                      onChange={handleOptionChange}
                      className="mr-2"
                    />
                    โครงการพัฒนาความสามารถพิเศษ
                  </label>
                  <label>
                    <input
                      type="radio"
                      value={4}
                      checked={selectedOption === 4}
                      onChange={handleOptionChange}
                      className="mr-2"
                    />
                    องค์กรนักเรียน
                  </label>
                </div>
              </div>
              <div className="flex justify-center">
                {!selectedOption && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select className="border-gray-300 border rounded p-2 text-gray-700">
                      <option value="" disabled selected hidden>
                        โปรดเลือกประเภทก่อน
                      </option>
                    </select>
                  </div>
                )}
                {selectedOption === 1 && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700">
                      <option value="" disabled selected hidden>
                        สายการเรียน
                      </option>
                      <option>วิทย์-คณิต</option>
                      <option>ศิลป์-คำนวน</option>
                      <option>ศิลป์-ฝรั่งเศษ</option>
                      <option>ศิลป์-สเปน</option>
                      <option>ศิลป์-จีน</option>
                      <option>ศิลป์-เยอรมัน</option>
                      <option>ศิลป์-ญี่ปุ่น</option>
                      <option>ศิลป์-เกาหลี</option>
                    </select>
                  </div>
                )}
              </div>
              <div className="w-full flex justify-center">
                <button
                  type="submit"
                  className="border border-[#4565DB] text-[#4565DB] text-xl rounded-sm mt-3 mb-7 py-1 px-3 "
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
