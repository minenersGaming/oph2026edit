"use client";

import ShowWarning from "@/components/ShowWarning";
import BackArrow from "@/vectors/BackArrow";
import MemberIcon from "@/vectors/club_edit/member_icon";
import { useFormik } from "formik";
import Pencil from "@/vectors/club_edit/pencil";
import PencilWhite from "@/vectors/club_edit/pencil_white";
import Delete from "@/vectors/club_edit/delete";
import type { Status, clubData } from "@/constant/type";

const statusDisplay: Record<Status, { text: string; color: string }> = {
  passed: { text: "ผ่านการตรวจสอบ", color: "#19C57C" },
  failed: { text: "ไม่ผ่านการตรวจสอบ", color: "#E80808" },
  pending: { text: "อยู่ระหว่างการตรวจสอบ", color: "#F8B043" },
};

export default function ClubPage({ receivedData }: { receivedData: clubData }) {
  const { status } = receivedData;
  const display = statusDisplay[status];

  const formik = useFormik({
    initialValues: {
      orgName: "",
      orgEnglishName: "",
      orgMember: "",
    },
    onSubmit: (values) => {
      console.log("Form submitted:", values);
    },
  });
  return (
    <div className="m-5 md:m-20 lg:my-40 lg:mx-auto  lg:w-[950px] flex flex-col">
      {/*<ShowWarning text="This is a warning message!" />*/}
      {/* ย้อนหลับ button */}
      <div className="flex w-auto flex-row justify-start items-center">
        <BackArrow className="w-9 md:w-10 lg:w-[37px] pr-1 md:pr-2.5" />
        <p className="font-normal text-[#354FB0] text-md md:text-[24px]">
          ย้อนกลับ
        </p>
      </div>
      {/*top box*/}
      <div className=" flex">
        {/* status box */}
        <div className="flex justify-start items-center flex-1 ">
          <p className="pr-1 md:pr-2.5 font-normal text-[#354FB0] text-[11px] md:text-5 lg:text-[26px]">
            {"สถานะ :"}
          </p>
          <p
            className={
              "font-normal text-[#354FB0] text-[11px] md:text-5 lg:text-[26px]"
            }
            style={{ color: display.color }}
          >
            {`⬤ ${display.text}`}
          </p>

          {/* preview & ส่งการแก้ไข box */}
        </div>

        <div className="rounded-full p-px gradient-blue flex mx-1 md:mx-4 h-[26px] md:h-10">
          <div className="bg-white rounded-full flex items-center justify-center px-3 h-6 md:px-5 md:py-2.5  md:h-[38px]">
            <p className="text-[11px] md:text-[16px] lg:text-[26px] gradient-text-blue">
              preview
            </p>
          </div>
        </div>
        <div className="gradient-blue flex h-[26px] px-3 md:h-10 items-center justify-center rounded-full md:px-5 md:py-2.5 transition-all hover:scale-105">
          <p className="text-[11px] md:text-[16px] lg:text-[26px] text-white">
            ส่งการแก้ไข
          </p>
        </div>
      </div>

      <div className=" my-7 md:my-10 md:mx-auto md:w-[580px] lg:mx-auto lg:w-[772px] flex flex-col">
        {/*section 1 ป้ายชมรม  */}

        <section className=" flex items-center justify-center">
          <div className="gradient-blue flex items-center rounded-[20px] w-full">
            <div className="h-30 md:h-45 lg:h-[187px] w-auto  flex items-center">
              <img
                className="aspect-square h-full rounded-[20px] m-2 md:m-5"
                src={receivedData.img}
              ></img>
              <div className=" h-[110%] w-[5px] rounded-[20px] bg-white" />
            </div>
            <div className="flex-1 flex flex-col m-2 md:m-5  h-30 md:h-45 lg:h-[187px]">
              <div className="flex flex-col">
                <p className="font-bold text-md md:text-2xl text-white">
                  {receivedData.thaiName}
                </p>
                <p className="font-normal text-sm md:text-md text-white">
                  computer on fire club
                </p>
              </div>
              <div className="flex my-1 md:my-3 items-center">
                <MemberIcon className="mr-1 h-[15px] md:h-auto md:mr-2" />
                <p className="text-white text-[12px] md:text-sm">
                  สมาชิก {receivedData.member} คน
                </p>
              </div>
              <div className="flex flex-col">
                <p className="font-normal text-[11px] md:text-[14px] text-white">
                  IG : {receivedData.contact.IG}
                  <PencilWhite className="inline-block h-[11px] md:h-3.5" />
                </p>
                <p className="font-normal text-[11px] md:text-[14px] text-white">
                  FB : {receivedData.contact.FaceBook}
                  <PencilWhite className="inline-block h-[11px] md:h-3.5" />
                </p>
                <p className="font-normal text-[11px] md:text-[14px] text-white">
                  อื่นๆ : {receivedData.contact.other}
                  <PencilWhite className="inline-block h-[11px] md:h-3.5" />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* section 2 ชมรมนี้ทำอะไรฝการรับสมัคร */}
        <section className="flex flex-col  my-5">
          <div className="flex items-center  flex-col md:flex-row md:justify-between mt-5">
            <p className=" md:hidden  w-full text-lg text-left font-inter not-italic font-bold gradient-text-blue">
              ชมรมนี้ทำอะไร
            </p>
            <div className="hidden md:flex md:flex-col  lg:w-[220px]">
              <p className="md:-mb-3 lg:mb-[-17px] text-left font-inter md:text-[40px] lg:text-[60px] not-italic font-bold gradient-text-blue">
                ชมรมนี้
              </p>
              <p className="md:-mt-3 lg:mt-[-17px] text-right font-inter md:text-[40px] lg:text-[60px] not-italic font-bold gradient-text-blue">
                ทำอะไร
              </p>
            </div>
            <img
              src={receivedData.work.img}
              className=" aspect-509/307 w-full md:w-[380px] lg:w-[500px] bg-gray-200 rounded-[23px] "
            />
          </div>
          <div className="w-full  flex justify-end mb-5">
            <p className=" text-center text-[11px] w-full md:text-[16px] md:w-[380px] lg:w-[500] text-[#354FB0]">
              ภาพบรรยากาศในชมรม
              <Pencil className="inline-block w-3 md:w-auto" />
            </p>
          </div>
          <p className="text-[#354FB0] text-sm md:text-md">
            {receivedData.work.text}
          </p>
        </section>

        {/*section 3 ประโยชน์/วิชา */}
        <section className="flex flex-col  my-5">
          <div className="flex flex-col items-center  md:flex-row md:justify-between mt-5">
            <p className=" md:hidden  w-full text-lg text-left font-inter not-italic font-bold gradient-text-blue">
              ประโยชน์ที่ได้รับจากการเข้าชมรม
            </p>
            <img
              src={receivedData.benefit.img}
              className=" aspect-509/307 w-full md:w-[380px] lg:w-[500px] bg-gray-200 rounded-[23px]  "
            />
            <div className="hidden  md:flex md:flex-col items-start">
              <p className="text-center font-inter md:text-[40px] lg:text-[60px] not-italic font-bold leading-18 gradient-text-blue  p-0">
                ประโยชน์
              </p>
              <div className=" md:w-40 lg:w-55">
                <p className="font-inter md:text-[20px] lg:text-[30px] not-italic font-semibold leading-[0.85023] gradient-text-blue">
                  ที่ได้รับจากการเข้าชมรม
                </p>
              </div>
            </div>
          </div>

          <div className="w-full  flex justify-start mb-5">
            <p className=" text-center text-[11px] w-full md:w-[380px] lg:w-[500] text-[#354FB0] md:text-[16px]">
              ภาพบรรยากาศในชมรม
              <Pencil className="inline-block" />
            </p>
          </div>
          <p className="text-[#354FB0] text-sm md:text-md">
            {receivedData.benefit.text}
          </p>
        </section>
        {/* section 4 ผลงาน */}
        <section className="flex flex-col  my-5">
          <div className="flex items-center  flex-col md:flex-row md:justify-between mt-5">
            <p className=" md:hidden  w-full text-lg text-left font-inter not-italic font-bold gradient-text-blue">
              ผลงานของชมรม
            </p>
            <div className=" hidden md:flex md:flex-col  lg:w-[220px]">
              <p className="text-center font-inter md:text-[40px] lg:text-[60px] not-italic font-bold leading-18 gradient-text-blue  p-0">
                ผลงาน
              </p>
              <div className="">
                <p className="font-inter text-end md:text-[20px] lg:text-[30px] not-italic font-semibold leading-[0.85023] gradient-text-blue">
                  ของชมรม
                </p>
              </div>
            </div>
            <img
              src={receivedData.performance.img}
              className=" aspect-509/307 w-full md:w-[380px] lg:w-[500px] bg-gray-200 rounded-[23px] "
            />
          </div>
          <div className="w-full  flex justify-end mb-5">
            <p className=" text-center text-[11px] w-full md:w-[380px] lg:w-[500] text-[#354FB0] md:text-[16px]">
              ภาพบรรยากาศในชมรม
              <Pencil className="inline-block" />
            </p>
          </div>
          <p className="text-[#354FB0] text-sm md:text-md">
            {receivedData.performance.text}
          </p>
        </section>
      </div>
      {/* section รีวิว จากรุ่นพี่ */}
      <section className=" md:w-full lg:w-[830px] mx-auto  flex flex-col">
        <p className="text-center font-inter md:text-[40px] lg:text-[60px] not-italic font-bold  gradient-text-blue ">
          รีวิวจากรุ่นพี่
        </p>
        {/* div แต่ละ comment */}
        <div className="flex flex-col w-full">
          <div className="flex">
            <div className="flex-1 flex justify-center items-center">
              <div className="flex flex-col w-[120px] md:w-[153px]">
                <img
                  src={receivedData.review[0].img}
                  className="aspect-square rounded-2xl"
                />
                <p className="text-[#042284] w-[120px] md:w-[153px] mt-2 font-inter text-sm md:text-[20px] not-italic font-bold leading-none">
                  {receivedData.review[0].name}
                </p>
                <p className="gradient-text-blue w-[120px] md:w-[153px] font-inter text-sm md:text-[20px]">
                  เตรียมอุดม {receivedData.review[0].tu}
                </p>
                <p className="gradient-text-blue w-[120px] md:w-[153px] font-inter text-sm md:text-[20px]">
                  {receivedData.review[0].contact}
                </p>
              </div>
            </div>

            <div className="border border-[#354FB0] p-3 md:p-6 rounded-3xl w-[70%] lg:w-[537px]">
              <p className="text-[#354FB0] text-sm md:text-md w-full">
                {receivedData.review[0].text}
              </p>
            </div>
          </div>
          <Delete className="mx-auto mt-3 mb-10  hover:scale-110" />
        </div>

        {/* div แต่ละ comment */}
        <div className="flex flex-col w-full ">
          <div className="flex ">
            <div className="border border-[#354FB0] p-3 md:p-6 rounded-3xl w-[70%] lg:w-[537px]">
              <p className="text-[#354FB0] text-sm md:text-md w-full">
                {receivedData.review[0].text}
              </p>
            </div>
            <div className="flex-1 flex justify-center items-center">
              <div className="flex flex-col w-[120px] md:w-[153px]">
                <img
                  src={receivedData.review[0].img}
                  className="aspect-square rounded-2xl"
                />
                <p className="text-[#042284] w-[120px] text-sm md:w-[153px] mt-2 font-inter md:text-[20px] not-italic font-bold leading-none">
                  {receivedData.review[0].name}
                </p>
                <p className="gradient-text-blue w-[120px] text-sm md:w-[153px] font-inter md:text-[20px]">
                  เตรียมอุดม {receivedData.review[0].tu}
                </p>
                <p className="gradient-text-blue w-[120px] text-sm md:w-[153px] font-inter md:text-[20px]">
                  {receivedData.review[0].contact}
                </p>
              </div>
            </div>
          </div>
          <Delete className="mx-auto mt-3 mb-10 hover:scale-110" />
        </div>

        {/* div แต่ละ comment */}
        <div className="flex flex-col w-full ">
          <div className="flex ">
            <div className="flex-1 flex justify-center items-center">
              <div className="flex flex-col w-[120px] md:w-[153px]">
                <img
                  src={receivedData.review[0].img}
                  className="aspect-square rounded-2xl"
                />
                <p className="text-[#042284] w-[120px] md:w-[153px] mt-2 font-inter text-sm md:text-[20px] not-italic font-bold leading-none">
                  {receivedData.review[0].name}
                </p>
                <p className="gradient-text-blue w-[120px] md:w-[153px] font-inter text-sm md:text-[20px]">
                  เตรียมอุดม {receivedData.review[0].tu}
                </p>
                <p className="gradient-text-blue w-[120px] md:w-[153px] font-inter text-sm md:text-[20px]">
                  {receivedData.review[0].contact}
                </p>
              </div>
            </div>

            <div className="border border-[#354FB0] p-3 md:p-6 rounded-3xl w-[70%] lg:w-[537px] ">
              <p className="text-[#354FB0] text-sm md:text-md w-full">
                {receivedData.review[0].text}
              </p>
            </div>
          </div>
          <Delete className="mx-auto mt-3 mb-10  hover:scale-110" />
        </div>
      </section>
    </div>
  );
}
