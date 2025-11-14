import type { dataType } from "@/constant/type";
import NameSection from "@/components/edit/NameSection";
import SectionBlock from "@/components/edit/SectionBox";
import TopSection from "@/components/edit/TopSection";
import ReviewSection from "@/components/edit/ReviewSection";

//format (default)+sm+md+lg
const container = {
  OuterBox:
    " flex flex-col border items-center " +
    " w-full " +
    " md:my-20 md:mx-auto md:w-[90%] " +
    " lg:my-20 lg:mx-auto lg:w-[90%] ",
  //edit weight sm,md,lg
  InnerBox:
    " flex flex-col border " +
    " my-7 w-[90%] " +
    " md:my-15 md:mx-auto md:w-[80%] " +
    " lg:my-15 lg:mx-auto lg:w-[70%] ",
};
//small fix size??? or w-full?

type GetPageProps = {
  receivedData: dataType;
};

export default function GetPage({ receivedData }: GetPageProps) {
  return (
    <>
      <div className={container.OuterBox}>
        <TopSection status={receivedData.status} />

        <div className={container.InnerBox}>
          {/*section 1 ป้ายชมรม  */}

          <NameSection receivedData={receivedData} />

          {/* section 2 ชมรมนี้ทำอะไรฝการรับสมัคร */}
          <SectionBlock
            data={{
              type: receivedData.type,
              section: 0,
              img: receivedData.section[0].img,
              description: receivedData.section[0].description,
              text: receivedData.section[0].text,
            }}
          />

          {/*section 3 ประโยชน์/วิชา */}
          <SectionBlock
            data={{
              type: receivedData.type,
              section: 1,
              img: receivedData.section[1].img,
              description: receivedData.section[1].description,
              text: receivedData.section[1].text,
            }}
          />
          {/* section 4 ผลงาน */}
          <SectionBlock
            data={{
              type: receivedData.type,
              section: 2,
              img: receivedData.section[2].img,
              description: receivedData.section[2].description,
              text: receivedData.section[2].text,
            }}
          />
        </div>
        {/* section รีวิว จากรุ่นพี่ */}
        <ReviewSection review={receivedData.review} />
      </div>
    </>
  );
}
