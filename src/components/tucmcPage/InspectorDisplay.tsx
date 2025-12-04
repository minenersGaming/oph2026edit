import type { dataType, Groups } from "@/constant/type";
import DOMPurify from "dompurify";

const InspectorDisplay = ({ data }: { data: dataType }) => {
  const DescriptiveText: Record<Groups, string[]> = {
    clubs: ["ชมรมนี้ทำอะไร", "ประโยชน์ที่ได้รับจากการเข้าชมรม", "ผลงานของชมรม"],
    programs: [
      "การรับสมัครและการสอบเข้า",
      "วิชา/หลักสูตรเพิ่มเติมที่เรียน",
      "ความน่าสนใจของสายการเรียน",
    ],
    gifted: [
      "การรับสมัครและการสอบเข้า",
      "วิชา/หลักสูตรเพิ่มเติมที่เรียน",
      "ความน่าสนใจของสายการเรียน",
    ],
    organizations: [
      "องค์กรนี้ทำอะไร",
      "ตำแหน่งและหน้าที่ในแต่ละตำแหน่ง",
      "ผลงานขององค์กร",
    ],
  };
  const receivedData = data;
  const imgClass =
    "rounded-[20px] m-2 lg:m-5 aspect-[1.6] object-cover w-[400px]";
  return (
    <>
      {/**Header**/}
      <section className="w-full flex flex-col items-center justify-center my-20">
        <div className="flex flex-col">
          <p className="p-1 font-bold text-xl lg:text-3xl text-transparent bg-clip-text bg-linear-to-r from-[#467BCA] to-[#042284] text-center">
            {receivedData.thainame}
          </p>
          <div className="flex flex-col justify-center items-center text-[#828282] uppercase">
            <p>{receivedData.name}</p>
            <p className="text-lg">สมาชิก {receivedData.members} คน</p>
            <div className="p-2 flex flex-col justify-center items-center">
              <p>IG: {receivedData.ig}</p>
              <p>FB: {receivedData.fb}</p>
              <p>อื่น ๆ : {receivedData.others}</p>
            </div>
          </div>
        </div>
      </section>
      {/** description*/}
      {[0, 1, 2].map((i) => (
        <section
          key={i}
          className="flex flex-col justify-center items-center mt-5 lg:mx-15 xl:mx-20"
        >
          <p className="font-bold text-xl lg:text-3xl xl:text-4xl text-transparent bg-clip-text bg-linear-to-r from-[#467BCA] to-[#042284] text-center">
            {DescriptiveText[receivedData.tag][i]}
          </p>

          {receivedData.section[i].captureimg ? (
            <img
              className={imgClass}
              src={receivedData.section[i].captureimg}
            />
          ) : (
            <div className=" rounded-[20px] aspect-[1.6] m-2 lg:m-5 bg-gray-400 flex justify-center items-center w-[76vw] max-w-[400px]">
              <p className=" text-white ">ไม่มีรูปภาพ</p>
            </div>
          )}

          <p className="text-[#354FB0] p-1 text-md lg:text-lg font-light">
            {receivedData.section[i].descimg}
          </p>

          <div
            className="p-2 lg:p-10 text-md lg:text-xl text-[#354FB0]"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(receivedData.section[i].text),
            }}
          />
        </section>
      ))}
      {/* review */}
      <section className="flex flex-col justify-center items-center mt-5 mx-12 xl:mx-25">
        <p className="font-bold text-xl lg:text-3xl text-transparent bg-clip-text bg-linear-to-r from-[#467BCA] to-[#042284] text-center">
          รีวิวจากรุ่นพี่
        </p>
        {receivedData.reviews.map((rev, index) => (
          <div
            key={index}
            className={`flex flex-col justify-center items-center ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
          >
            <div
              className={`flex flex-col justify-center items-center m-2 lg:min-w-35`}
            >
              {rev.profile ? (
                <img
                  className="rounded-[20px] p-2 aspect-square object-cover w-[400px] xl:w-60"
                  src={rev.profile}
                />
              ) : (
                <div className="flex items-center justify-center rounded-[20px] p-2 aspect-square object-cover bg-gray-400 w-30 xl:w-60">
                  <p className="text-white">ไม่มีรูปภาพ</p>
                </div>
              )}

              <p
                className={`text-[#042284] font-bold text-lg ${
                  index % 2 === 0 ? "lg:text-left" : "lg:text-right"
                }`}
              >
                {rev.nick}
              </p>
              <p className="text-[#354FB0]">เตรียมอุดม {rev.gen}</p>
              <p className="text-[#354FB0]">{rev.contact}</p>
            </div>

            <div
              className="rounded-[20px] border p-2 lg:p-6 text-[#354FB0] lg:m-3 min-w-60 lg:min-w-auto xl:text-xl"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(rev.content),
              }}
            ></div>
          </div>
        ))}
      </section>
    </>
  );
};
export default InspectorDisplay;
