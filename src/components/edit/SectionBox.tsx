import Pencil from "@/vectors/club_edit/pencil";
import type { Groups } from "@/constant/type";
import HeaderSection from "./HeaderSection";
import { p1, h2 } from "@/constant/textclass";

type sectionDataType = {
  type: Groups;
  section: number;
  img: string;
  description: string;
  text: string;
};

//received tsx object??
//Header text md
//Header text sm

//format default+sm+md+lg

const sectionClass = {
  section: " flex flex-col " + " my-5 " + " ",
  imgHeaderContainer:
    " flex border " +
    " flex-col mt-5 " +
    " md:items-center md:justify-end md:gap-[5.7vw] " +
    " lg:gap-[3vw] ",
  header: " block md:hidden " + h2,
  img:
    " aspect-[509/307] flex-shrink-0 w-full rounded-md shadow-sm border border-white " +
    " md:w-[70%] md:rounded-[23px] md:shadow-md " +
    " lg:w-[70%] lg:rounded-[23px] ",
  descriptionContainer: " flex w-full " + " mt-1 mb-3 ",
  description:
    " text-center text-[#354FB0] " +
    " text-[11px] w-full " +
    " md:text-[1.6vw] md:w-[70%] " +
    " lg:text-[1.3vw] w-[70%] ",
  pencil: " inline-block " + " w-3 " + " md:w-5 " + " lg:w-10 ",
  text: " text-[#354FB0] " + p1,
};

const SmHeaderText: Record<string, Record<number, string>> = {
  club: {
    0: "ชมรมนี้ทำอะไร",
    1: "ประโยชน์ที่ได้รับจากการเข้าชมรม",
    2: "ผลงานของชมรม",
  },
  gifted: {
    0: "โครงการนี้คืออะไร",
    1: "ประโยชน์ของโครงการ",
    2: "ใครสามารถเข้าร่วม",
  },
  program: {
    0: "โปรแกรมนี้คืออะไร",
    1: "เนื้อหาที่เรียน",
    2: "เส้นทางอาชีพ",
  },
  organization: {
    0: "องค์กรนี้ทำอะไร",
    1: "บทบาทสำคัญ",
    2: "วิธีเข้าร่วม",
  },
};

const SectionBlock = ({ data }: { data: sectionDataType }) => {
  return (
    <>
      <section className={sectionClass.section}>
        <div
          className={
            sectionClass.imgHeaderContainer +
            (data.section === 1 ? " md:flex-row-reverse " : " md:flex-row ")
          }
        >
          <p className={sectionClass.header}>
            {SmHeaderText[data.type]?.[data.section] ?? ""}
          </p>
          <div className="hidden md:block md:border">
            <HeaderSection
              data={{
                type: data.type,
                section: data.section,
              }}
            />
          </div>
          <img src={data.img} className={sectionClass.img} />
        </div>
        <div
          className={
            sectionClass.descriptionContainer +
            (data.section === 1 ? " md:justify-start " : " md:justify-end ")
          }
        >
          <p className={sectionClass.description}>
            ภาพบรรยากาศในชมรม
            <Pencil className={sectionClass.pencil} />
          </p>
        </div>
        <p className={sectionClass.text}>{data.text}</p>
      </section>
    </>
  );
};
export default SectionBlock;
