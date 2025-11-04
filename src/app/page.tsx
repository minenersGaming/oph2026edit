import Windows from "@/vectors/Windows";
import LightBeams from "@/vectors/LightBeams";

export default function Home() {
  return (
    <section className="h-screen bg-linear-to-bl from-[#467BCA] via-[#354FB0] via-41% to-[#042284] relative">
      <div className="absolute top-0 right-0 z-0">
        <LightBeams className="h-screen" />
      </div>
      <div className="flex flex-col items-center justify-center h-full space-y-16 z-10 relative">
        <div className="-mt-10">
          <Windows className="h-[40vh]" />
        </div>
        <div className="h-40 flex flex-col items-center justify-center space-y-2 w-[60vw]">
          <h1 className="bg-clip-text text-transparent font-bold bg-linear-to-r from-[#FAD1CF] to-[#F4F2C4] to-66% text-5xl">
            REGISTER
          </h1>
          <div className="flex justify-between w-full items-center">
            <div className="bg-[#F9D4CE] h-[0.15rem] rounded-full w-36"></div>
            <p className="bg-clip-text text-transparent font-bold bg-linear-to-r from-[#FAD1CF] to-[#F4F2C4] text-xl">
              ลงทะเบียน
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
