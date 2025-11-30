import { exampleClub, sampleClub } from "@/constant/sampleData";
import { type dataType } from "@/constant/type";

const InspectorDisplay = ({ data }: { data: dataType }) => {
  const DescriptiveText: Record<string, string[]> = {
    club: ["ชมรมนี้ทำอะไร", "ประโยชน์ที่ได้รับจากการเข้าชมรม", "ผลงานของชมรม"],
    program: [
      "การรับสมัครและการสอบเข้า",
      "วิชา/หลักสูตรเพิ่มเติมที่เรียน",
      "ความน่าสนใจของสายการเรียน",
    ],
    organization: [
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
            {receivedData.thaiName}
          </p>
          <div className="flex flex-col justify-center items-center text-[#828282] uppercase">
            <p>{receivedData.engName}</p>
            <p className="text-lg">สมาชิก {receivedData.member} คน</p>
            <div className="p-2 flex flex-col justify-center items-center">
              <p>IG: {receivedData.contact.IG}</p>
              <p>FB: {receivedData.contact.FB}</p>
              <p>อื่น ๆ : {receivedData.contact.other}</p>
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
            {DescriptiveText[receivedData.type][i]}
          </p>

          <img className={imgClass} src={receivedData.section[i].img} />
          <p className="text-[#354FB0] p-1 text-md lg:text-lg font-light">
            {receivedData.section[i].description}
          </p>

          <p className="p-2 lg:p-10 text-md lg:text-xl text-[#354FB0]">
            {receivedData.section[i].text}
          </p>
        </section>
      ))}
      {/* review */}
      <section className="flex flex-col justify-center items-center mt-5 mx-12 xl:mx-25">
        <p className="font-bold text-xl lg:text-3xl text-transparent bg-clip-text bg-linear-to-r from-[#467BCA] to-[#042284] text-center">
          รีวิวจากรุ่นพี่
        </p>
        {receivedData.review.map((rev, index) => (
          <div
            key={index}
            className={`flex flex-col justify-center items-center ${
              index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            }`}
          >
            <div
              className={`flex flex-col justify-center items-center m-2 lg:min-w-35`}
            >
              <img
                className="rounded-[20px] p-2 aspect-square object-cover w-30 xl:w-60"
                src={rev.img}
              />
              <p
                className={`text-[#042284] font-bold text-lg ${
                  index % 2 === 0 ? "lg:text-left" : "lg:text-right"
                }`}
              >
                {rev.name}
              </p>
              <p className="text-[#354FB0]">เตรียมอุดม {rev.tu}</p>
              <p className="text-[#354FB0]">{rev.contact}</p>
            </div>

            <div className="rounded-[20px] border p-2 lg:p-6 text-[#354FB0] lg:m-3 min-w-60 lg:min-w-auto xl:text-xl">
              <p>{rev.text}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};
export default InspectorDisplay;
