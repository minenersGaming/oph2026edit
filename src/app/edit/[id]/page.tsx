"use client";
/** จริง ๆ ต้องอยู่หน้าเดียวกันกับ /tucmc/ เลย
 *  เดี๋ยวต้องเอามากัน :skull:
 */
import { useParams } from "next/navigation";
import ShowWarning from "@/components/ShowWarning";
import BackArrow from "@/vectors/BackArrow";
import TestimgLink from "@/components/explodingcomputer";
import { useFormik } from "formik";
import { sampleClub } from "@/constant/sampleData";

const statusDisplay = {
  passed: { text: "ผ่านการตรวจสอบ", color: "#19C57C" },
  failed: { text: "ไม่ผ่านการตรวจสอบ", color: "#E80808" },
  pending: { text: "อยู่ระหว่างการตรวจสอบ", color: "#F8B043" },
};

const status = "pending"; // Example status, replace later

const EditPage = () => {
  const PageData = sampleClub;
  const formik = useFormik({
    initialValues: {
      Name: PageData.name,
      EnglishName: PageData.englishName,
      Member: PageData.member,
    },
    onSubmit: (values) => {
      console.log("Form submitted:", values);
    },
  });

  const { id } = useParams();
  console.log("Editing organization with id:", id);
  return (
    <div className="flex h-auto w-auto flex-col">
      <ShowWarning text="This is a warning message!" />
      <div className="flex h-full w-full flex-col px-[25px] lg:px-[70px] md:px-[275px] justify-between">
        <div className="flex w-full flex-row items-center justify-between">
          <div className="flex w-auto flex-row justify-start items-center">
            <BackArrow className="w-10 lg:w-[37px] pr-2.5" />
            <p className="font-normal text-[#354FB0] text-[24px]">ย้อนกลับ</p>
          </div>
        </div>
        <div className="flex w-full flex-row justify-between">
          <div className="flex flex-row justify-start">
            <p className="pr-2.5 font-normal text-[#354FB0] text-5 lg:text-[26px]">
              {"สถานะ :"}
            </p>
            <p
              className={"font-normal text-[#354FB0] text-5 lg:text-[26px]"}
              style={{ color: statusDisplay[status].color }}
            >
              {`⬤ ${statusDisplay[status].text}`}
            </p>
          </div>
          <div className="flex flex-row justify-end">
            <div className="gradient-blue flex h-10 w-[120px] lg:h-[55px] lg:w-[206px] flex-row items-center justify-center rounded-full px-5 py-2.5 transition-all hover:scale-105">
              <p className="text-[16px] lg:text-[26px] text-white">
                ส่งการแก้ไข
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-row items-center justify-center">
        <div className="gradient-blue flex flex-col h-80 max-w-[856px] md:flex-row items-center justify-evenly rounded-[50px]">
          <img
            className="w-[150px] h-[150px] lg:h-[278px] lg:w-[278px] rounded-[20px]"
            src={TestimgLink}
          />
          <div className="hidden sm:visible h-[290px] w-[7px] rounded-[20px] bg-white" />
          <div className="flex h-auto w-auto p-[10px] flex-col items-start justify-center">
            <p className="font-bold text-[30px] lg:text-[44px] text-white">
              ชมรม{PageData.name}
            </p>
            <p className="mt-5 font-normal text-[20px] lg:text-[26px] text-white uppercase">
              {PageData.englishName}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPage;
