"use client";

import ShowWarning from "@/components/ShowWarning";
import BackArrow from "@/vectors/BackArrow";
import MemberIcon from "@/vectors/club_edit/member_icon";
import { useFormik } from "formik";
import Pencil from "@/vectors/club_edit/pencil";
import Delete from "@/vectors/club_edit/delete";

type Status = "passed" | "failed" | "pending";

const statusDisplay: Record<Status, { text: string; color: string }> = {
  passed: { text: "ผ่านการตรวจสอบ", color: "#19C57C" },
  failed: { text: "ไม่ผ่านการตรวจสอบ", color: "#E80808" },
  pending: { text: "อยู่ระหว่างการตรวจสอบ", color: "#F8B043" },
};

const exampleCLub = {
  status: "pending" as Status,
  img: "https://static.vecteezy.com/system/resources/thumbnails/050/766/421/small/a-laptop-computer-on-fire-on-a-desk-video.jpg",
  thaiName: "ชมรมคอมพิวเตอร์ไฟไหม้",
  engName: "computer on fire club",
  member: 40,
  contact: {
    IG: "",
    FaceBook: "",
    other: "",
  },
  work: {
    img: "https://png.pngtree.com/png-vector/20230912/ourmid/pngtree-illustration-of-a-fire-png-image_10023811.png",
    text: "มาบอกสูตรเด็ดของอาหารคลีนกันอีกแล้วจ้าอาหารคลีนไม่มีวันเอาท์แน่นอนสำหรับสาวๆที่รักสุขภาพต้องการห่างไกลจากเมนูที่ทำร้ายร่างกายแต่อะไรที่ไม่ดีต่อสุขภาพมักจะอร่อยอยู่เสมอๆอย่างเมนูผัดกะเพราที่ต้องเจอทุกมื้อกลางวันแต่สาวกอาหารคลีนไม่ต้องห่วงว่าจะอดกินกะเพราวันนี้มาแนะนำเมนูกะเพราไก่ไข่ดาวแบบฉบับอาหารคลีนเตรียมตัวเข้าครัวกันได้เลยมาบอกสูตรเด็ดของอาหารคลีนกันอีกแล้วจ้าอาหารคลีนไม่มีวันเอาท์แน่นอนสำหรับสาวๆที่รักสุขภาพต้องการห่างไกลจากเมนูที่ทำร้ายร่างกายแต่อะไรที่ไม่ดีต่อสุขภาพมักจะอร่อยอยู่เสมอๆอย่างเมนูผัดกะเพราที่ต้องเจอทุกมื้อกลางวันแต่สาวกอาหารคลีนไม่ต้องห่วงว่าจะอดกินกะเพราวันนี้มาแนะนำเมนูกะเพราไก่ไข่ดาวแบบฉบับอาหารคลีนเตรียมตัวเข้าครัวกันได้เลย",
  },
  benefit: {
    img: "https://cdn.shopify.com/s/files/1/1186/5476/files/LIFESTYLE_2000x2000_48e752d7-2561-4472-831d-f164a3ea7405_1024x1024.jpg?v=1565717897",
    text: "มาบอกสูตรเด็ดของอาหารคลีนกันอีกแล้วจ้าอาหารคลีนไม่มีวันเอาท์แน่นอนสำหรับสาวๆที่รักสุขภาพต้องการห่างไกลจากเมนูที่ทำร้ายร่างกายแต่อะไรที่ไม่ดีต่อสุขภาพมักจะอร่อยอยู่เสมอๆอย่างเมนูผัดกะเพราที่ต้องเจอทุกมื้อกลางวันแต่สาวกอาหารคลีนไม่ต้องห่วงว่าจะอดกินกะเพราวันนี้มาแนะนำเมนูกะเพราไก่ไข่ดาวแบบฉบับอาหารคลีนเตรียมตัวเข้าครัวกันได้เลยมาบอกสูตรเด็ดของอาหารคลีนกันอีกแล้วจ้าอาหารคลีนไม่มีวันเอาท์แน่นอนสำหรับสาวๆที่รักสุขภาพต้องการห่างไกลจากเมนูที่ทำร้ายร่างกายแต่อะไรที่ไม่ดีต่อสุขภาพมักจะอร่อยอยู่เสมอๆอย่างเมนูผัดกะเพราที่ต้องเจอทุกมื้อกลางวันแต่สาวกอาหารคลีนไม่ต้องห่วงว่าจะอดกินกะเพราวันนี้มาแนะนำเมนูกะเพราไก่ไข่ดาวแบบฉบับอาหารคลีนเตรียมตัวเข้าครัวกันได้เลย",
  },
  performance: {
    img: "data:image/png;base64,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",
    text: "มาบอกสูตรเด็ดของอาหารคลีนกันอีกแล้วจ้าอาหารคลีนไม่มีวันเอาท์แน่นอนสำหรับสาวๆที่รักสุขภาพต้องการห่างไกลจากเมนูที่ทำร้ายร่างกายแต่อะไรที่ไม่ดีต่อสุขภาพมักจะอร่อยอยู่เสมอๆอย่างเมนูผัดกะเพราที่ต้องเจอทุกมื้อกลางวันแต่สาวกอาหารคลีนไม่ต้องห่วงว่าจะอดกินกะเพราวันนี้มาแนะนำเมนูกะเพราไก่ไข่ดาวแบบฉบับอาหารคลีนเตรียมตัวเข้าครัวกันได้เลยมาบอกสูตรเด็ดของอาหารคลีนกันอีกแล้วจ้าอาหารคลีนไม่มีวันเอาท์แน่นอนสำหรับสาวๆที่รักสุขภาพต้องการห่างไกลจากเมนูที่ทำร้ายร่างกายแต่อะไรที่ไม่ดีต่อสุขภาพมักจะอร่อยอยู่เสมอๆอย่างเมนูผัดกะเพราที่ต้องเจอทุกมื้อกลางวันแต่สาวกอาหารคลีนไม่ต้องห่วงว่าจะอดกินกะเพราวันนี้มาแนะนำเมนูกะเพราไก่ไข่ดาวแบบฉบับอาหารคลีนเตรียมตัวเข้าครัวกันได้เลย",
  },
  review: [
    {
      img: "https://hot-thai-kitchen.com/wp-content/uploads/2021/10/Untitled-design-5.jpg",
      name: "ชื่อ",
      tu: "100",
      contact: "IG : iron chef",
      text: "มาบอกสูตรเด็ดของอาหารคลีนกันอีกแล้วจ้าอาหารคลีนไม่มีวันเอาท์แน่นอนสำหรับสาวๆที่รักสุขภาพต้องการห่างไกลจากเมนูที่ทำร้ายร่างกายแต่อะไรที่ไม่ดีต่อสุขภาพมักจะอร่อยอยู่เสมอๆอย่างเมนูผัดกะเพราที่ต้องเจอทุกมื้อกลางวันแต่สาวกอาหารคลีนไม่ต้องห่วงว่าจะอดกินกะเพราวันนี้มาแนะนำเมนูกะเพราไก่ไข่ดาวแบบฉบับอาหารคลีนเตรียมตัวเข้าครัวกันได้เลยมาบอกสูตรเด็ดของอาหารคลีนกันอีกแล้วจ้าอาหารคลีนไม่มีวันเอาท์แน่นอนสำหรับสาวๆที่รักสุขภาพต้องการห่างไกลจากเมนูที่ทำร้ายร่างกายแต่อะไรที่ไม่ดีต่อสุขภาพมักจะอร่อยอยู่เสมอๆอย่างเมนูผัดกะเพราที่ต้องเจอทุกมื้อกลางวันแต่สาวกอาหารคลีนไม่ต้องห่วงว่าจะอดกินกะเพราวันนี้มาแนะนำเมนูกะเพราไก่ไข่ดาวแบบฉบับอาหารคลีนเตรียมตัวเข้าครัวกันได้เลย",
    },
    {
      img: "",
      name: "",
      tu: "",
      contact: "",
      text: "",
    },
    {
      img: "",
      name: "",
      tu: "",
      contact: "",
      text: "",
    },
  ],
};

/*
sm	640px	Small devices (phones in landscape, small tablets)
md	768px	Medium devices (tablets, small laptops)
lg	1024px	Large devices (desktops, laptops)
xl	1280px	Extra-large devices (large desktops)
2xl	1536px	Very large screens (ultra-wide monitors)
*/

export default function Template() {
  const { status } = exampleCLub;
  const display = statusDisplay[status];

  const formik = useFormik({
    initialValues: {
      orgName: "",
      orgEnglishName: "",
      orgMember: "",
    },
    onSubmit: (values) => {
      console.log("Form submitted:", values);
    },
  });
  return (
    <div className="m-5 md:m-20 lg:my-40 lg:mx-auto  lg:w-[950px] border-2 border-red-800 flex flex-col">
      {/*<ShowWarning text="This is a warning message!" />*/}
      {/* ย้อนหลับ button */}
      <div className="flex w-auto flex-row justify-start items-center border hover:scale-105">
        <BackArrow className="w-9 md:w-10 lg:w-[37px] pr-1 md:pr-2.5" />
        <p className="font-normal text-[#354FB0] text-md md:text-[24px]">
          ย้อนกลับ
        </p>
      </div>
      {/*top box*/}
      <div className="border flex">
        {/* status box */}
        <div className="flex justify-start items-center flex-1 border">
          <p className="pr-1 md:pr-2.5 font-normal text-[#354FB0] text-[11px] md:text-5 lg:text-[26px]">
            {"สถานะ :"}
          </p>
          <p
            className={
              "font-normal text-[#354FB0] text-[11px] md:text-5 lg:text-[26px]"
            }
            style={{ color: display.color }}
          >
            {`⬤ ${display.text}`}
          </p>

          {/* preview & ส่งการแก้ไข box */}
        </div>

        <div className="rounded-full p-px gradient-blue flex mx-1 md:mx-4 h-[26px] md:h-10">
          <div className="bg-white rounded-full flex items-center justify-center px-3 h-6 md:px-5 md:py-2.5  md:h-[38px]">
            <p className="text-[11px] md:text-[16px] lg:text-[26px] gradient-text-blue">
              preview
            </p>
          </div>
        </div>
        <div className="gradient-blue flex h-[26px] px-3 md:h-10 items-center justify-center rounded-full md:px-5 md:py-2.5 transition-all hover:scale-105">
          <p className="text-[11px] md:text-[16px] lg:text-[26px] text-white">
            ส่งการแก้ไข
          </p>
        </div>
      </div>

      <div className=" my-7 md:my-10 border border-blue-600 md:mx-auto md:w-[580px] lg:mx-auto lg:w-[772px] flex flex-col">
        {/*section 1 ป้ายชมรม  */}
        <section className="border border-amber-700 flex items-center justify-center">
          <div className="gradient-blue flex items-center rounded-[20px] w-full">
            <div className="h-30 md:h-45 lg:h-[187px] w-auto border flex items-center">
              {/* img size 47*47 px*/}
              <img
                className="aspect-square h-full rounded-[20px] m-2 md:m-5"
                src={exampleCLub.img}
              ></img>
              <div className=" h-[110%] w-[5px] rounded-[20px] bg-white" />
            </div>

            <div className="flex-1 flex flex-col m-2 md:mx-5 border h-30 md:h-45 lg:h-[187px]">
              <div className="flex flex-col">
                <p className="font-bold text-md md:text-2xl text-white">
                  {exampleCLub.thaiName}
                </p>
                <p className="font-normal text-sm md:text-md text-white">
                  computer on fire club
                </p>
              </div>
              <div className="flex my-1 md:my-3 items-center">
                <MemberIcon className="mr-1 h-[15px] md:h-auto md:mr-2" />
                <p className="text-white text-[12px] md:text-sm">
                  สมาชิก {exampleCLub.member} คน
                </p>
              </div>
              <div className="flex flex-col">
                <p className="font-normal text-[11px] md:text-md text-white">
                  IG : {exampleCLub.contact.IG}
                </p>
                <p className="font-normal text-[11px] md:text-md text-white">
                  FB : {exampleCLub.contact.FaceBook}
                </p>
                <p className="font-normal text-[11px] md:text-md text-white">
                  อื่นๆ : {exampleCLub.contact.other}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* section 2 ชมรมนี้ทำอะไร */}
        <section className="flex flex-col border my-5">
          <div className="flex items-center border flex-col md:flex-row md:justify-between mt-5">
            <div className="hidden md:flex md:flex-col border lg:w-[220px]">
              <p className="md:-mb-3 lg:mb-[-17px] text-left font-inter md:text-[40px] lg:text-[60px] not-italic font-bold gradient-text-blue">
                ชมรมนี้
              </p>
              <p className="md:-mt-3 lg:mt-[-17px] text-right font-inter md:text-[40px] lg:text-[60px] not-italic font-bold gradient-text-blue">
                ทำอะไร
              </p>
            </div>
            <p className=" md:hidden border w-full text-lg text-left font-inter not-italic font-bold gradient-text-blue">
              ชมรมนี้ทำอะไร
            </p>
            <img
              src={exampleCLub.work.img}
              className=" aspect-509/307 w-full md:w-[380px] lg:w-[500px] bg-gray-200 rounded-[23px] border"
            />
          </div>
          <div className="w-full border flex justify-end mb-5">
            <p className=" text-center text-[11px] w-full md:text-[16px] md:w-[380px] lg:w-[500] text-[#354FB0]">
              ภาพบรรยากาศในชมรม
              <Pencil className="inline-block w-3 md:w-auto" />
            </p>
          </div>
          <p className="text-[#354FB0] text-sm md:text-md">
            {exampleCLub.work.text}
          </p>
        </section>

        {/*section 3 ประโยชน์ */}
        <section className="flex flex-col border my-5">
          <div className="flex flex-col items-center border md:flex-row md:justify-between mt-5">
            <p className=" md:hidden border w-full text-lg text-left font-inter not-italic font-bold gradient-text-blue">
              ประโยชน์ที่ได้รับจากการเข้าชมรม
            </p>
            <img
              src={exampleCLub.benefit.img}
              className=" aspect-509/307 w-full md:w-[380px] lg:w-[500px] bg-gray-200 rounded-[23px] border "
            />
            <div className="hidden border md:flex md:flex-col items-start">
              <p className="text-center font-inter md:text-[40px] lg:text-[60px] not-italic font-bold leading-18 gradient-text-blue border p-0">
                ประโยชน์
              </p>
              <div className="border md:w-40 lg:w-55">
                <p className="font-inter md:text-[20px] lg:text-[30px] not-italic font-semibold leading-[0.85023] gradient-text-blue">
                  ที่ได้รับจากการเข้าชมรม
                </p>
              </div>
            </div>
          </div>
          <div className="w-full border flex justify-start mb-5">
            <p className=" text-center text-[11px] w-full md:w-[380px] lg:w-[500] text-[#354FB0] md:text-[16px]">
              ภาพบรรยากาศในชมรม
              <Pencil className="inline-block" />
            </p>
          </div>
          <p className="text-[#354FB0] text-sm md:text-md">
            {exampleCLub.benefit.text}
          </p>
        </section>
        {/* section 4 ผลงาน */}
        <section className="flex flex-col border my-5">
          <div className="flex items-center border flex-col md:flex-row md:justify-between mt-5">
            <p className=" md:hidden border w-full text-lg text-left font-inter not-italic font-bold gradient-text-blue">
              ผลงานของชมรม
            </p>
            <div className=" hidden md:flex md:flex-col border lg:w-[220px]">
              <p className="text-center font-inter md:text-[40px] lg:text-[60px] not-italic font-bold leading-18 gradient-text-blue border p-0">
                ผลงาน
              </p>
              <div className="border">
                <p className="font-inter text-end md:text-[20px] lg:text-[30px] not-italic font-semibold leading-[0.85023] gradient-text-blue">
                  ของชมรม
                </p>
              </div>
            </div>
            <img
              src={exampleCLub.performance.img}
              className=" aspect-509/307 w-full md:w-[380px] lg:w-[500px] bg-gray-200 rounded-[23px] border"
            />
          </div>
          <div className="w-full border flex justify-end mb-5">
            <p className=" text-center text-[11px] w-full md:w-[380px] lg:w-[500] text-[#354FB0] md:text-[16px]">
              ภาพบรรยากาศในชมรม
              <Pencil className="inline-block" />
            </p>
          </div>
          <p className="text-[#354FB0] text-sm md:text-md">
            {exampleCLub.performance.text}
          </p>
        </section>
      </div>
      {/* section รีวิว จากรุ่นพี่ */}
      <section className=" md:w-full lg:w-[830px] mx-auto border flex flex-col">
        <p className="text-center font-inter md:text-[40px] lg:text-[60px] not-italic font-bold  gradient-text-blue border">
          รีวิวจากรุ่นพี่
        </p>
        {/* div แต่ละ comment */}
        <div className="flex flex-col w-full border border-red-800">
          <div className="flex border border-blue-800">
            <div className="flex-1 flex justify-center items-center">
              <div className="flex flex-col border w-[120px] md:w-[153px]">
                <img
                  src={exampleCLub.review[0].img}
                  className="aspect-square rounded-2xl"
                />
                <p className="text-[#042284] w-[120px] md:w-[153px] border mt-2 font-inter text-sm md:text-[20px] not-italic font-bold leading-none">
                  {exampleCLub.review[0].name}
                </p>
                <p className="gradient-text-blue w-[120px] md:w-[153px] font-inter text-sm md:text-[20px]">
                  เตรียมอุดม {exampleCLub.review[0].tu}
                </p>
                <p className="gradient-text-blue w-[120px] md:w-[153px] font-inter text-sm md:text-[20px]">
                  {exampleCLub.review[0].contact}
                </p>
              </div>
            </div>

            <div className="border border-[#354FB0] p-3 md:p-6 rounded-3xl w-[70%] lg:w-[537px]">
              <p className="text-[#354FB0] text-sm md:text-md w-full">
                {exampleCLub.review[0].text}
              </p>
            </div>
          </div>
          <Delete className="mx-auto mt-3 mb-10  hover:scale-110" />
        </div>

        {/* div แต่ละ comment */}
        <div className="flex flex-col w-full border border-red-800">
          <div className="flex border border-blue-800">
            <div className="border border-[#354FB0] p-3 md:p-6 rounded-3xl w-[70%] lg:w-[537px]">
              <p className="text-[#354FB0] text-sm md:text-md w-full">
                {exampleCLub.review[0].text}
              </p>
            </div>
            <div className="flex-1 flex justify-center items-center">
              <div className="flex flex-col border w-[120px] md:w-[153px]">
                <img
                  src={exampleCLub.review[0].img}
                  className="aspect-square rounded-2xl"
                />
                <p className="text-[#042284] w-[120px] text-sm md:w-[153px] border mt-2 font-inter md:text-[20px] not-italic font-bold leading-none">
                  {exampleCLub.review[0].name}
                </p>
                <p className="gradient-text-blue w-[120px] text-sm md:w-[153px] font-inter md:text-[20px]">
                  เตรียมอุดม {exampleCLub.review[0].tu}
                </p>
                <p className="gradient-text-blue w-[120px] text-sm md:w-[153px] font-inter md:text-[20px]">
                  {exampleCLub.review[0].contact}
                </p>
              </div>
            </div>
          </div>
          <Delete className="mx-auto mt-3 mb-10 hover:scale-110" />
        </div>

        {/* div แต่ละ comment */}
        <div className="flex flex-col w-full border border-red-800">
          <div className="flex border border-blue-800">
            <div className="flex-1 flex justify-center items-center">
              <div className="flex flex-col border w-[120px] md:w-[153px]">
                <img
                  src={exampleCLub.review[0].img}
                  className="aspect-square rounded-2xl"
                />
                <p className="text-[#042284] w-[120px] md:w-[153px] border mt-2 font-inter text-sm md:text-[20px] not-italic font-bold leading-none">
                  {exampleCLub.review[0].name}
                </p>
                <p className="gradient-text-blue w-[120px] md:w-[153px] font-inter text-sm md:text-[20px]">
                  เตรียมอุดม {exampleCLub.review[0].tu}
                </p>
                <p className="gradient-text-blue w-[120px] md:w-[153px] font-inter text-sm md:text-[20px]">
                  {exampleCLub.review[0].contact}
                </p>
              </div>
            </div>

            <div className="border border-[#354FB0] p-3 md:p-6 rounded-3xl w-[70%] lg:w-[537px] ">
              <p className="text-[#354FB0] text-sm md:text-md w-full">
                {exampleCLub.review[0].text}
              </p>
            </div>
          </div>
          <Delete className="mx-auto mt-3 mb-10  hover:scale-110" />
        </div>
      </section>
    </div>
  );
}

{
  /**
  section 3
        <section className="flex flex-col border">
          <div className="flex items-center border flex-col md:flex-row">
            <img
              src={exampleCLub.work.img}
              className="w-[509px] h-[307px] bg-gray-200 rounded-[23px] m-10 border"
            />

            <div className="flex-1 border flex flex-col items-start mr-10 ">
              <p className="text-center font-inter text-[70px] not-italic font-bold leading-18 gradient-text-blue border p-0">
                ประโยชน์
              </p>
              <div className="border w-55">
                <p className="font-inter text-[40px] not-italic font-semibold leading-[0.85023] gradient-text-blue">
                  ที่ได้รับจากการเข้าชมรม
                </p>
              </div>
            </div>
          </div>
          <p className="mx-10 text-[#354FB0]">{exampleCLub.work.text}</p>
        </section>

        section4
        <section className="flex flex-col border">
          <div className="flex items-center border flex-col md:flex-row">
            <div className="flex-1 border flex flex-col items-end ml-10 ">
              <p className="text-center font-inter text-[70px] not-italic font-bold leading-18 gradient-text-blue border p-0">
                ผลงาน
              </p>
              <div className="border">
                <p className="font-inter text-[40px] not-italic font-semibold leading-[0.85023] gradient-text-blue">
                  ของชมรม
                </p>
              </div>
            </div>
            <img
              src={exampleCLub.work.img}
              className="w-[509px] h-[307px] bg-gray-200 rounded-[23px] m-10 border"
            />
          </div>
          <p className="mx-10 text-[#354FB0]">{exampleCLub.work.text}</p>
        </section>
  
  */
}
