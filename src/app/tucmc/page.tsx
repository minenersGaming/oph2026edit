import MenuIcon from "@/vectors/MenuIcon";

const TUCMC = () => {
  return (
    <div className="flex flex-col w-screen justify-center">
      <p className="font-bold text-md md:text-xl text-center transition-all my-10">
        ตรวจสอบข้อมูลหน่วยงานบนเว็บไซต์
      </p>
      <div>
        <div className="flex flex-col items-center w-screen justify-center">
          <div className="flex flex-row justify-between w-[90vw] ">
            <div className="flex flex-row w-auto justify-start items-center">
              <div className="rounded-full w-3 h-3 bg-[#FCB52B] mx-2"></div>
              <p className="w-screen">หน่วยงานที่มีสถานะรอการตรวจสอบ</p>
            </div>
            <MenuIcon className="h-5 w-5 my-5 " />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TUCMC;
