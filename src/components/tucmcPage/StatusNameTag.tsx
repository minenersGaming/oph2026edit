"use client";

import ProgrammeIcon from "@/vectors/editPage/ProgrammeIcon";
import { useRouter } from "next/navigation";
import ClubsIcon from "@/vectors/tucmcPage/ClubsIcon";
import { type dataType } from "@/constant/type";

type GetPageProps = {
  receivedData: dataType;
};

const StatusNameTag = ({
  type,
  text,
  itemKey,
}: {
  type: string;
  text: string;
  itemKey: string;
}) => {
  const router = useRouter();
  const handleOnclick = () => {
    console.log(itemKey);
    router.push(`/tucmc/account/${type}/${itemKey}`);
  };
  let IconComponent;
  if (type === "programs" || type === "organizations" || type === "gifted") {
    IconComponent = <ProgrammeIcon className="w-6" />;
  } else if (type === "clubs") {
    IconComponent = <ClubsIcon className="w-6" />;
  }
  return (
    <div className=" flex flex-col items-center">
      <div className="border-[#D9D9D9] border rounded-[20px] flex flex-row justify-between px-4 py-5 w-[80vw] md:w-[75vw] items-center">
        <div className="flex flex-row w-[50%] items-center">
          <div className="mx-3">{IconComponent}</div>
          <p className="text-[#395FBC] font-semibold text-sm md:text-lg">
            {text}
          </p>
        </div>
        <div
          onClick={handleOnclick}
          className="gradient-blue px-6 py-2 rounded-[20px] flex justify-center items-center text-white text-xs md:text-lg text-center hover:scale-105 transition-all cursor-pointer overflow-visible"
        >
          ดูข้อมูลหน่วยงาน
        </div>
      </div>
    </div>
  );
};

export default StatusNameTag;
