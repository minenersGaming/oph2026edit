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
  h2: " text-[11px] " + " md:text-[20px]" + " lg:text-[1.3vw] ",
  button: " flex items-center justify-center rounded-full ",
};

const TopSection = ({ status }: InputDataType) => {
  // const handlePreview = () => {
  //   alert("Previewยังไม่พร้อมใช้งาน");
  // };
  const display = statusDisplay[status];
  return (
    <>
      {/*top box*/}
      <div className="flex w-full justify-between">
        {/* status box */}
        <div className="flex items-center">
          <p className={"pr-1 md:pr-2.5 text-[#354FB0] " + item.h2}>
            {"สถานะ :"}
          </p>
          <div
            className="size-3 lg:size-4 xl:size-5 rounded-full mr-1 lg:mr-2"
            style={{ backgroundColor: statusDisplay[status].color }}
          ></div>
          <p
            className={"text-[#354FB0] " + item.h2}
            style={{ color: display.color }}
          >
            {` ${display.text}`}
          </p>

          {/* preview & ส่งการแก้ไข box */}
        </div>

        {/* <div
          className={
            " gradient-blue " +
            item.button +
            " transition-all hover:scale-105 " +
            buttonHeight +
            buttonweight +
            "mr-4 md:mx-6"
          }
          onClick={handlePreview}
        >
          <div
            className={
              " bg-white " + item.button + buttonInnerHeight + buttonInnerweight
            }
          >
            <p className={" gradient-text-blue " + item.h2}>preview</p>
          </div>
        </div> */}
        {/* <button
          type="submit"
          className={
            " gradient-blue transition-all hover:scale-105  " +
            item.button +
            buttonHeight +
            buttonweight
          }
        >
          <p className={" text-white cursor-pointer" + item.h2}>ส่งการแก้ไข</p>
        </button> */}
      </div>
    </>
  );
};
export default TopSection;
