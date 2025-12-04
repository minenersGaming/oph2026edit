"use client";

import ProgrammeIcon from "@/vectors/tucmcPage/ProgrammeIcon";
import ClubsIcon from "@/vectors/tucmcPage/ClubsIcon";
import { useState } from "react";
import GetIcon from "./GetIcon";
import TickIcon from "@/vectors/tucmcPage/TickIcon";
import CrossIcon from "@/vectors/tucmcPage/CrossIcon";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { Status } from "@/constant/type";
import type {
  dataType,
  gifted,
  program,
  club,
  organization,
} from "@/constant/type";
import InspectorDisplay from "./InspectorDisplay";

type GetPageProps = {
  receivedData: gifted | program | club | organization;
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

//map data to dataType
const getInitialValues = (data: gifted | club | organization | program) => {
  const initialdata: dataType = {
    key: data.key,
    logo: ("logo" in data && data.logo) || "",
    status: data.status,
    tag: data.tag,
    name: data.name,
    thainame: data.thainame,
    members: data.members,
    ig: data.ig,
    fb: data.fb,
    others: data.others,
    section: [
      {
        text:
          ("activities" in data && data.activities) ||
          ("admissions" in data && data.admissions) ||
          "",
        captureimg: data.captureimg1,
        descimg: data.descimg1,
      },
      {
        text:
          ("benefits" in data && data.benefits) ||
          ("position" in data && data.position) ||
          ("courses" in data && data.courses) ||
          "",
        captureimg: data.captureimg2,
        descimg: data.descimg2,
      },
      {
        text:
          ("working" in data && data.working) ||
          ("interests" in data && data.interests) ||
          "",
        captureimg: data.captureimg3,
        descimg: data.descimg3,
      },
    ],
    reviews: data.reviews,
  };
  return initialdata;
};

const InspectorList = ({ receivedData }: GetPageProps) => {
  const [Toggle, setToggle] = useState(false);
  const data = getInitialValues(receivedData);
  let IconComponent;
  const icon = data.tag;
  if (icon === "programs") {
    IconComponent = <ProgrammeIcon className="w-6" />;
  } else if (icon === "clubs") {
    IconComponent = <ClubsIcon className="w-6" />;
  }

  const queryClient = useQueryClient();
  const updateStatusMutation = useMutation({
    mutationFn: async ({
      status,
      type,
      key,
    }: {
      status: Status;
      type: string;
      key: string;
    }) => {
      const res = await fetch(
        `/api/tucmc/updateStatus?status=${status}&type=${type}&key=${key}`,
        {
          method: "POST",
        }
      );
      const data = await res.json();
      if (!res.ok || !data.ok)
        throw new Error(data.reason || "Failed to update");
      return data;
    },
    onSuccess: (_, variables) => {
      toast.success(`Status updated to "${variables.status}"`);
      queryClient.invalidateQueries({ queryKey: ["statusList"], exact: false });
    },
    onError: (error: any) => {
      toast.error(error.message || "Server error");
    },
  });

  return (
    <div className=" w-screen flex flex-col items-center mb-2">
      <div className="border-[#D9D9D9] border rounded-[20px] flex flex-row justify-between px-4 py-5 w-[80vw] md:w-[75vw] items-center">
        <div className="flex flex-row w-[50%] items-center">
          <div className="mx-3">{IconComponent}</div>
          <p className="text-[#395FBC] font-semibold text-sm md:text-lg">
            {data.thainame}
          </p>
        </div>
        <div
          onClick={function () {
            setToggle(!Toggle);
          }}
          className="gradient-blue px-6 py-2 rounded-[20px] flex justify-center items-center text-white text-xs md:text-lg text-center hover:scale-105 transition-all cursor-pointer overflow-visible"
        >
          <p className="cursor-pointer">
            {Toggle ? "ซ่อนข้อมูลหน่วยงาน" : "ดูข้อมูลหน่วยงาน"}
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
              <p className="m-2 text-white text-clip">{data.thainame}</p>
            </div>
            <div className="flex flex-row justify-end m-5 items-center">
              <div className="aspect-square w-6 lg:w-8 bg-[#19C57C] rounded flex items-center justify-center cursor-pointer transition-all hover:scale-110 m-2">
                <TickIcon
                  className="w-4 lg:w-6 "
                  onClick={() =>
                    updateStatusMutation.mutate({
                      status: "passed",
                      key: data.key,
                      type: data.tag,
                    })
                  }
                />
              </div>
              <div className="aspect-square w-6 lg:w-8 bg-[#F83E3E] rounded flex items-center justify-center cursor-pointer transition-all hover:scale-110 m-2">
                <CrossIcon
                  className="w-4  lg:w-5"
                  onClick={() =>
                    updateStatusMutation.mutate({
                      status: "failed",
                      key: data.key,
                      type: data.tag,
                    })
                  }
                />
              </div>
            </div>
          </div>
          <div
            className={`overflow-hidden transition-all duration-500 ${
              Toggle ? "max-h-[20000px] p-3" : "max-h-0 p-0"
            }`}
          >
            <InspectorDisplay data={data} />
          </div>
        </div>
      )}
    </div>
  );
};

export default InspectorList;
