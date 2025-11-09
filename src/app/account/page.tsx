import React from "react";
import { sampleClub } from "@/constant/sampleData";
import EditIcon from "@/vectors/EditIcon";

const statusDisplay = {
  passed: { text: "ผ่านการตรวจสอบ", color: "#19C57C" },
  failed: { text: "ไม่ผ่านการตรวจสอบ", color: "#E80808" },
  pending: { text: "อยู่ระหว่างการตรวจสอบ", color: "#F8B043" },
};
const status = "pending"; // Example status, replace later

const page = () => {
  const clubs = sampleClub; //replace with actual data fetching logic later
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <p className="">ข้อมูลหน่วยงาน</p>
      <div className="flex flex-col items-center justify-center mt-4">
        <p className="bg-clip-text text-transparent font-bold bg-linear-to-r from-[#4A9FEE] via-[#354FB0] to-[#042284] text-3xl lg:text-4xl">
          ชมรม{clubs.name}
        </p>
        <p className="uppercase text-gray-500 text-xl">
          {clubs.englishName} club
        </p>
        <p className="text-gray-500">สมาชิก {clubs.member} คน</p>
      </div>
      <div className="gap-2 gradient-blue rounded-full w-45 h-5 flex flex-row justify-center items-center px-5 py-4 mt-4 cursor-pointer hover:scale-105 transition-all">
        <p className="text-white">แก้ไข</p>
        <EditIcon className="w-3 mx-1" />
      </div>
      <div className="flex flex-row items-center jusitfy-evenly mt-2">
        <p>สถานะ : </p>
        <div
          className="w-3 h-3 rounded-full mx-1"
          style={{ backgroundColor: statusDisplay[status].color }}
        ></div>
        <p style={{ color: statusDisplay[status].color }}>
          {statusDisplay[status].text}
        </p>
      </div>
      <div className="flex flex-col justify-center items-center mt-6 text-center">
        <p className="text-xl">แก้ไขข้อมูลหน่วยงาน</p>
        <p className="text-gray-500">ข้อมูลจะแสดงผลในหน้าเว็บไซต์</p>
      </div>
    </div>
  );
};

export default page;
