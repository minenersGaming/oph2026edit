"use client";
import { useParams } from "next/navigation";
import { sampleClub } from "@/constant/sampleData"; //dummy data
import MenuIcon from "@/vectors/MenuIcon";

const TucmcCheck = () => {
  const { id } = useParams();
  return (
    <div className="flex flex-col w-screen justify-center">
      <p className="font-bold text-md md:text-xl text-center transition-all my-10">
        ตรวจสอบข้อมูลหน่วยงานบนเว็บไซต์
      </p>
      <div>
        <div className="flex flex-col items-center w-screen justify-center">
          <div className="flex flex-row justify-between w-[90vw] sm:w-[75vw] ">
            <div className="flex flex-row justify-start items-center w-[90vw] sm:w-[70vw] text-xs md:text-md">
              <div className="mx-2 text-amber-500">⬤</div>
              <p className="w-screen">หน่วยงานที่มีสถานะรอการตรวจสอบ</p>
            </div>
            <div>
              <MenuIcon className="h-8 hover:scale-105 transition-all" />
            </div>
          </div>
          {/**Black bar */}
          <div className="bg-black h-0.5 w-[80vw] sm:w-[75vw] m-5"></div>
        </div>
        <div>
          <div className="flex flex-col w-screen justify-start items-center mb-10 ">
            <div className="flex flex-col justify-start items-center w-[95vw]  md:w-[75vw]  rounded-[20px] my-5 border-2 border-[#354FB0]">
              <div className="rounded-t-[17px] bg-[#354FB0] w-full h-45 md:h-20">
                <div className="flex flex-col md:flex-row m-3 w-full  h-40 md:h-15 justify-center items-center">
                  <div className="flex w-full lg:w-[50%] items-center">
                    <div className="flex flex-row items-center justify-between">
                      <p className="m-2">W</p>
                      <p className="text-white text-lg md:text-md">
                        ชมรมคอมพิวเตอร์ไฟไหม้
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-row w-full md:mr-8 items-center justify-start md:justify-end gap-x-3 h-20">
                    <p className="text-amber-500 text-md">
                      ⬤ อยู่ระหว่างการตรวจสอบ
                    </p>
                    <div className="h-7 w-10 lg:w-7 rounded-[5px] bg-green-400 hover:scale-110 transition-all"></div>
                    <div className="h-7 w-10 lg:w-7  rounded-[5px] bg-red-600 hover:scale-110 transition-all"></div>
                  </div>
                </div>
              </div>
              <iframe
                src="/template"
                className=" h-[3500px] w-[90vw] scale-80 -mt-80"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TucmcCheck;
