import LightRegister from "@/vectors/LightRegister";
const LoadingPage = ({
  top,
  text,
  from,
  to,
}: {
  top: string;
  text: string;
  from: string;
  to: string;
}) => {
  return (
    <>
      <div
        className={` fixed inset-0 transition-all overflow-hidden w-screen h-screen flex items-center justify-center flex-col text-white ${
          top === "ERROR!" ? "cursor-not-allowed" : "cursor-progress"
        }`}
        style={{
          background: `linear-gradient(to right, ${from}, ${to})`,
        }}
      >
        <p className="font-bold text-5xl p-2">{top}</p>
        <p className="font-light text-xl p-2 ">{text}</p>
        {top === "ERROR!" && <p>โปรดลองรีเฟรชหน้านี้</p>}
        <LightRegister className="absolute top-0 left-0 h-screen" />
      </div>
    </>
  );
};

export default LoadingPage;
