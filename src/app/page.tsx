import Topline from "@/vectors/Topline";
import Windows from "@/vectors/Windows";
import LightBeams from "@/vectors/LightBeams";
import StarL from "@/vectors/StarL";
import StarR from "@/vectors/StarR";
import GoogleIcon from "@/vectors/GoogleIcon";

export default function Home() {
  return (
    <section className="h-screen bg-linear-to-bl from-[#467BCA] via-[#354FB0] via-41% to-[#042284] relative">
      {/*TopLine md*/}
      <div className="absolute w-full h-auto flex justify-center pt-0 lg:hidden">
        <Topline className="w-[80vw] h-auto block" />
      </div>
      {/*star md*/}
      <div className="absolute ml-3 h-screen justify-start flex z-40 lg:hidden">
        <StarL className="w-1/2" />
        <StarR className="w-1/2" />
      </div>
      {/*star lg*/}
      <div className="hidden lg:block "></div>
      {/*light beam */}
      <div className="absolute top-0 right-0 z-20">
        <LightBeams className="h-screen" />
      </div>
      {/* window md */}
      <div className="flex flex-col items-center justify-center h-full space-y-16 z-30 relative">
        <div className="-mt-10">
          <Windows className="h-[40vh]" />
        </div>
        <div className="h-40 flex flex-col items-center justify-center space-y-2 w-[250]">
          <h1 className=" bg-clip-text text-transparent font-bold bg-linear-to-r from-[#FAD1CF] to-[#F4F2C4] to-66% text-5xl">
            REGISTER
          </h1>
          <div className="flex justify-between items-center w-[90%]">
            <div className="bg-[#F9D4CE] h-[0.15rem] rounded-full w-[70%] m-2"></div>
            <p className="bg-clip-text text-transparent font-bold bg-linear-to-r from-[#FAD1CF] to-[#F4F2C4] text-xl text-nowrap">
              ลงทะเบียน
            </p>
          </div>
          <div className="mt-2 bg-linear-to-r from-[#FAD1CF] from-[1.12%] to-[#F4F2C4] to-[66.02%]  py-3 px-4 rounded-full flex justify-evenly">
            <GoogleIcon className="h-5 mr-2" />
            <p className="font-bold text-[#193596] font-[Noto_Sans_Thai] text-nowrap">
              LOG IN WITH GOOGLE
            </p>
          </div>
          <div className="flex items-center justify-center mt-2">
            <p className="text-[#F4F2C4] text-4xl font-bold text-shadow-black ">
              กช.
            </p>
            <div className="mx-3 h-6 w-0.5 bg-[#F4F2C4] sm:h-8"></div>
            <div className="flex flex-col text-[#F4F2C4] text-xs">
              <p>งานกิจกรรมพัฒนาผู้เรียน</p>
              <p>โรงเรียนเตรียมอุดมศึกษา</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col-reverse absolute bottom-0 z-10">
        <div className="bg-[#0B1956] w-screen h-[8vh]"></div>
        <div className="bg-[#0B1956] w-screen h-[3vh] mb-3"></div>
      </div>
      <div></div>
    </section>
  );
}
