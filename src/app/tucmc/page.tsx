import MenuIcon from "@/vectors/MenuIcon";
import InspectorList from "@/components/InspectorList";
import {
  exampleClub,
  exampleProgram,
  exampleOrganization,
  exampleEMPTY,
} from "@/constant/sampleData";
const TUCMC = () => {
  return (
    <div className="flex flex-col w-screen justify-center">
      <p className="font-bold text-md md:text-xl text-center transition-all my-10">
        ตรวจสอบข้อมูลหน่วยงานบนเว็บไซต์
      </p>
      <div>
        <div className="flex flex-col items-center w-screen justify-center">
          <div className="flex flex-row justify-between w-[90vw] sm:w-[75vw] ">
            <div className="flex flex-row justify-start items-center w-[90vw] sm:w-[70vw]">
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
          <div className="flex flex-col w-screen justify-center mb-10 ">
            <InspectorList receivedData={exampleClub} />
            <InspectorList receivedData={exampleProgram} />
            <InspectorList receivedData={exampleOrganization} />
            <InspectorList receivedData={exampleEMPTY} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TUCMC;
