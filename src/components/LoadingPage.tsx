"use client";

import LightRegister from "@/vectors/LightRegister";

const LoadingPage = ({
  top,
  text,
  from,
  to,
}: {
  top: string;
  text: string;
}) => {
  function ReloadPage() {
    window.location.reload();
    console.log("Reloading page...");
  }
  return (
    <>
      <div
        className={`transition-all overflow-hidden w-screen h-screen bg-linear-to-r from-[#042284] via-[#354FB0] to-[#467BCA] flex items-center justify-center flex-col text-white ${
          top !== "ERROR!" && "cursor-progress"
        }`}
      >
        <p className="font-bold text-5xl p-2 uppercase">{top}</p>
        <p className="font-light text-xl p-2 ">{text}</p>
        {top === "ERROR!" && (
          <button
            className=" z-100 bg-blue-900 p-3 rounded hover:scale-105 hover:shadow-xl hover:drop-shadow-black transition-all"
            onClick={ReloadPage}
          >
            กดเพื่อรีโหลดหน้านี้
          </button>
        )}
        <LightRegister className="absolute top-0 left-0 h-screen" />
      </div>
    </>
  );
};

export default LoadingPage;
