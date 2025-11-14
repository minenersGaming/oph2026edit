import BackArrow from "@/vectors/BackArrow";
import type { Status } from "@/constant/type";

const statusDisplay: Record<Status, { text: string; color: string }> = {
  passed: { text: "ผ่านการตรวจสอบ", color: "#19C57C" },
  failed: { text: "ไม่ผ่านการตรวจสอบ", color: "#E80808" },
  pending: { text: "อยู่ระหว่างการตรวจสอบ", color: "#F8B043" },
};

type InputDataType = {
  status: Status;
};

const buttonHeight = " h-[26px] " + " md:h-[40px] " + " lg:h-[50px] ";
const buttonweight = " w-[90px] " + "md:w-[150px] " + " lg:w-[200px] ";

const buttonInnerHeight = " h-[24px] " + " md:h-[38px] " + " lg:h-[48px] ";
const buttonInnerweight = " w-[88px] " + "md:w-[148px] " + " lg:w-[198px] ";

const item = {
  h1: " text-[#354FB0] " + " text-sm " + " md:text-[24px] " + " lg:text-[2vw] ",
  h2: " text-[11px] " + " md:text-[20px]" + " lg:text-[1.3vw] ",
  Arrow: "w-6 pr-1 h-auto " + " md:w-[5.3vw]  md:pr-2.5 " + " lg:w-[3vw] ",
  button:
    " flex items-center justify-center rounded-full transition-all hover:scale-105 ",
};

const TopSection = ({ status }: InputDataType) => {
  const display = statusDisplay[status];
  return (
    <>
      {/* ย้อนหลับ button */}
      <div className="border flex w-full justify-start items-center">
        <div className=" flex transition-all hover:scale-110 border">
          <BackArrow className={item.Arrow} />
          <p className={item.h1 + " w-fit "}>ย้อนกลับ</p>
        </div>
      </div>
      {/*top box*/}
      <div className="border flex w-full">
        {/* status box */}
        <div className="flex justify-start items-center flex-1 ">
          <p className={"pr-1 md:pr-2.5 text-[#354FB0] " + item.h2}>
            {"สถานะ :"}
          </p>
          <p
            className={"text-[#354FB0] " + item.h2}
            style={{ color: display.color }}
          >
            {`⬤ ${display.text}`}
          </p>

          {/* preview & ส่งการแก้ไข box */}
        </div>

        <div
          className={
            " gradient-blue " +
            item.button +
            "hover:scale-105" +
            buttonHeight +
            buttonweight +
            "mr-4 md:mx-6"
          }
        >
          <div
            className={
              " bg-white " + item.button + buttonInnerHeight + buttonInnerweight
            }
          >
            <p className={" gradient-text-blue " + item.h2}>preview</p>
          </div>
        </div>
        <div
          className={
            " gradient-blue " + item.button + buttonHeight + buttonweight
          }
        >
          <p className={" text-white " + item.h2}>ส่งการแก้ไข</p>
        </div>
      </div>
    </>
  );
};
export default TopSection;
