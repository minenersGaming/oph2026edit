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

const InspectorList = ({
  icon,
  text,
  receivedData,
}: {
  icon?: string;
  text?: string;
  link?: string;
  receivedData: GetPageProps;
}) => {
  let IconComponent;
  if (icon === "program") {
    IconComponent = <ProgrammeIcon className="w-6" />;
  } else if (icon === "clubs") {
    IconComponent = <ClubsIcon className="w-6" />;
  }
  return (
    <div className="w-screen flex flex-col items-center mb-5">
      <div className="border-[#D9D9D9] border rounded-[20px] flex flex-row justify-between px-4 py-5 w-[80vw] md:w-[75vw] items-center">
        <div className="flex flex-row w-[50%] items-center">
          <div className="mx-3">{IconComponent}</div>
          <p className="text-[#395FBC] font-semibold text-sm md:text-lg">
            {text}
          </p>
        </div>
        <div className="gradient-blue px-6 py-2 rounded-[20px] flex justify-center items-center text-white text-xs md:text-lg text-center hover:scale-105 transition-all cursor-pointer overflow-visible">
          ดูข้อมูลหน่วยงาน
        </div>
      </div>
      <div className="w-[80vw] border border-[#354FB0] flex flex-col m-5 rounded-t-2xl overflow-hidden">
        <div className="bg-[#354FB0] h-15 flex flex-row w-full">
          <div className="flex flex-row justify-start w-full m-5 items-center">
            <GetIcon
              category={icon ?? "program"}
              color="white"
              className="w-5"
            />
            <p className="m-2 text-white">{text}</p>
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
        <div className={container.InnerBox}>
          {/*section 1 ป้ายชมรม  */}

          {/* <NameSection receivedData={receivedData} />

          {/* section 2 ชมรมนี้ทำอะไรฝการรับสมัคร */}
          <SectionBlock
            data={{
              type: receivedData.type,
              section: 0,
              img: receivedData.section[0].img,
              description: receivedData.section[0].description,
              text: receivedData.section[0].text,
            }}
          />

          {/*section 3 ประโยชน์/วิชา */}
          <SectionBlock
            data={{
              type: receivedData.type,
              section: 1,
              img: receivedData.section[1].img,
              description: receivedData.section[1].description,
              text: receivedData.section[1].text,
            }}
          />
          {/* section 4 ผลงาน */}
          <SectionBlock
            data={{
              type: receivedData.type,
              section: 2,
              img: receivedData.section[2].img,
              description: receivedData.section[2].description,
              text: receivedData.section[2].text,
            }}
          />
        </div>
        {/* section รีวิว จากรุ่นพี่ */}
        <ReviewSection review={receivedData.review} />
      </div>
      </div> 
    </div>*/}
  );
};

export default InspectorList;
