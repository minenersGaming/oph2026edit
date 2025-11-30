"use client";

import ProgrammeIcon from "@/vectors/club_edit/ProgrammeIcon";
import ClubsIcon from "@/vectors/ClubsIcon";
import { useState } from "react";
import GetIcon from "./GetIcon";
import TickIcon from "@/vectors/TickIcon";
import CrossIcon from "@/vectors/CrossIcon";
import NameSection from "@/components/edit/NameSection";
import SectionBlock from "@/components/edit/SectionBox";
import ReviewSection from "@/components/edit/ReviewSection";
import { type dataType } from "@/constant/type";
import InspectorDisplay from "./InspectorDisplay";

type GetPageProps = {
  receivedData: dataType;
};

const container = {
  OuterBox:
    " flex flex-col border items-center " +
    " w-full " +
    " md:my-20 md:mx-auto md:w-[90%] " +
    " lg:my-20 lg:mx-auto lg:w-[90%] ",
  //edit weight sm,md,lg
  InnerBox:
    " flex flex-col border " +
    " my-7 w-[90%] " +
    " md:my-15 md:mx-auto md:w-[80%] " +
    " lg:my-15 lg:mx-auto lg:w-[70%] ",
};

const InspectorList = ({ receivedData }: { receivedData: dataType }) => {
  const [Toggle, setToggle] = useState(false);
  let IconComponent;
  const icon = receivedData.type;
  if (icon === "program") {
    IconComponent = <ProgrammeIcon className="w-6" />;
  } else if (icon === "club") {
    IconComponent = <ClubsIcon className="w-6" />;
  }
  return (
    <div className="w-screen flex flex-col items-center mb-2">
      <div className="border-[#D9D9D9] border rounded-[20px] flex flex-row justify-between px-4 py-5 w-[80vw] md:w-[75vw] items-center">
        <div className="flex flex-row w-[50%] items-center">
          <div className="mx-3">{IconComponent}</div>
          <p className="text-[#395FBC] font-semibold text-sm md:text-lg">
            {receivedData.thaiName}
          </p>
        </div>
        <div
          onClick={function () {
            setToggle(!Toggle);
          }}
          className="gradient-blue px-6 py-2 rounded-[20px] flex justify-center items-center text-white text-xs md:text-lg text-center hover:scale-105 transition-all cursor-pointer overflow-visible"
        >
          <p className="cursor-pointer">
            {Toggle ? "ปิดข้อมูลหน่วยงาน" : "ดูข้อมูลหน่วยงาน"}
          </p>
        </div>
      </div>
      {Toggle && (
        <div className="w-[80vw] border border-[#354FB0] flex flex-col m-5 rounded-2xl overflow-hidden">
          <div className="bg-[#354FB0] h-15 flex flex-row w-full">
            <div className="flex flex-row justify-start w-full m-5 items-center">
              <GetIcon
                category={icon ?? "program"}
                color="white"
                className="w-5"
              />
              <p className="m-2 text-white text-clip">
                {receivedData.thaiName}
              </p>
            </div>
            <div className="flex flex-row justify-end m-5 items-center">
              <div className="aspect-square w-6 lg:w-8 bg-[#19C57C] rounded flex items-center justify-center cursor-pointer transition-all hover:scale-110 m-2">
                <TickIcon className="w-4 lg:w-6 " />
              </div>
              <div className="aspect-square w-6 lg:w-8 bg-[#F83E3E] rounded flex items-center justify-center cursor-pointer transition-all hover:scale-110 m-2">
                <CrossIcon className="w-4  lg:w-5" />
              </div>
            </div>
          </div>
          <div
            className={`overflow-hidden transition-all duration-500 ${
              Toggle ? "max-h-[20000px] p-3" : "max-h-0 p-0"
            }`}
          >
            <InspectorDisplay data={receivedData} />
          </div>
        </div>
      )}
    </div>
  );
};

export default InspectorList;
