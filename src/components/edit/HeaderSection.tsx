import type { Groups } from "@/constant/type";
type InputData = {
  type: Groups;
  section: number; //1,2,3
};

type HeaderSectionProps = {
  data: InputData;
};

//default+md+lg
const Text = {
  h1:
    " not-italic font-bold gradient-text-blue whitespace-nowrap overflow-x-auto overflow-hidden " +
    " md:text-[5vw] " +
    " lg:text-[4vw] ",
  h2:
    " not-italic font-semibold gradient-text-blue overflow-x-auto overflow-hidden" +
    " md:text-[3vw] " +
    " lg:text-[2vw] ",
};

const HeaderSection = ({ data }: HeaderSectionProps) => {
  if (data.type === "clubs") {
    if (data.section === 0) {
      return (
        <div className="hidden md:flex md:flex-col">
          <p className={"md:-mb-3 lg:mb-[-1vw] text-right " + Text.h1}>
            ชมรมนี้
          </p>
          <p className={"md:-mt-3 lg:mt-[-1vw] text-right " + Text.h1}>
            ทำอะไร
          </p>
        </div>
      );
    }
    if (data.section === 1) {
      return (
        <div className="hidden  md:flex md:flex-col items-start">
          <p className={" text-left " + Text.h1}>ประโยชน์</p>
          <div className=" md:w-[17vw] border lg:w-[20vw] ">
            <p className={" text-left " + Text.h2}>ที่ได้รับจากการเข้าชมรม</p>
          </div>
        </div>
      );
    }
    if (data.section === 2) {
      return (
        <div className=" hidden md:flex md:flex-col ">
          <p className={Text.h1 + " md:mb-[-0.7vw] lg:mb-[-0.5vw]"}>ผลงาน</p>
          <p className={Text.h2 + " text-end md:mt-[-0.7vw] lg:mt-[-0.5vw]"}>
            ของชมรม
          </p>
        </div>
      );
    }
  }

  if (data.type === "programs") {
    if (data.section === 0) {
      return (
        <div className="hidden md:flex md:flex-col ">
          <p className={"md:-mb-3 lg:mb-[-0.7vw] text-center " + Text.h1}>
            การรับสมัคร
          </p>
          <div className="flex">
            <p className={Text.h2 + "lg:mt-[-0.7vw]"}>และ</p>
            <p className={"text-right lg:mt-[-0.7vw]" + Text.h1}>การสอบเข้า</p>
          </div>
        </div>
      );
    }
    if (data.section === 1) {
      return (
        <div className="hidden  md:flex md:flex-col items-start">
          <p className={Text.h1}>วิชา/</p>
          <p
            className={
              Text.h2 + " md:w-[18vw] lg:w-[14vw] border leading-[120%]"
            }
          >
            หลักสูตรเพิ่มเติมที่เรียน
          </p>
        </div>
      );
    }
    if (data.section === 2) {
      return (
        <div className=" hidden md:flex md:flex-col">
          <p className={"text-right md:mb-[-1vw]" + Text.h1}>ความ</p>
          <p className={"text-right md:mt-[-1vw] " + Text.h1}>น่าสนใจ</p>
          <p className={"text-right md:mt-[-1vw] w-[25vw]  " + Text.h2}>
            ของสายการเรียน
          </p>
        </div>
      );
    }
  }

  if (data.type === "gifted") {
    if (data.section === 0) {
      return (
        <div className="hidden md:flex md:flex-col ">
          <p className={"md:-mb-3 lg:mb-[-0.7vw] text-center " + Text.h1}>
            การรับสมัคร
          </p>
          <div className="flex">
            <p className={Text.h2 + "lg:mt-[-0.7vw]"}>และ</p>
            <p className={"text-right lg:mt-[-0.7vw]" + Text.h1}>การสอบเข้า</p>
          </div>
        </div>
      );
    }
    if (data.section === 1) {
      return (
        <div className="hidden  md:flex md:flex-col items-start">
          <p className="text-center font-inter md:mb-[-15px] lg:-mb-2.5 md:text-[30px] lg:text-[40px] not-italic font-bold leading-18 gradient-text-blue  p-0">
            วิชา/
          </p>
          <div className="md:w-40 lg:w-50">
            <p className="font-inter md:text-[20px] lg:text-[25px] not-italic font-semibold leading-[0.9523] gradient-text-blue">
              หลักสูตรเพิ่มเติมที่เรียน
            </p>
          </div>
        </div>
      );
    }
    if (data.section === 2) {
      return (
        <div className=" hidden md:flex md:flex-col  lg:w-[220px]">
          <p className="text-right font-inter md:mb-[-18px] md:text-[30px] lg:text-[40px] not-italic font-bold leading-18 gradient-text-blue">
            ความ
          </p>
          <p className="text-right font-inter md:mt-[-18px] md:text-[30px] lg:text-[40px] not-italic font-bold leading-18 gradient-text-blue">
            น่าสนใจ
          </p>
          <p className="text-right md:mt-[-15px] font-inter md:text-[20px] lg:text-[25px] not-italic font-semibold leading-[0.85023] gradient-text-blue">
            ของสายการเรียน
          </p>
        </div>
      );
    }
  }
  if (data.type === "organizations") {
    if (data.section === 0) {
      return (
        <div className="hidden md:flex md:flex-col">
          <p className={"md:mb-[-1vw] lg:mb-[-1vw] text-right " + Text.h1}>
            องค์กรนี้
          </p>
          <p className={"md:mt-[-1vw] lg:mt-[-1vw] text-right " + Text.h1}>
            ทำอะไร
          </p>
        </div>
      );
    }
    if (data.section === 1) {
      return (
        <div className="hidden  md:flex md:flex-col items-start">
          <p className={"text-left" + Text.h1}>ตำแหน่ง</p>
          <p className={Text.h2 + " leading-[120%] w-[20vw]  border"}>
            และหน้าที่ในแต่ละตำแหน่ง
          </p>
        </div>
      );
    }
    if (data.section === 2) {
      return (
        <div className=" hidden md:flex md:flex-col">
          <p className={"text-right mb-[-1vw] " + Text.h1}>ผลงาน</p>
          <p className={Text.h2 + " mt-[-1vw]"}>ของชมรม</p>
        </div>
      );
    }
  }
};
export default HeaderSection;
