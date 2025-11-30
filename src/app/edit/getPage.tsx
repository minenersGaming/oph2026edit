"use client";

import type { dataType } from "@/constant/type";
import NameSection from "@/components/edit/NameSection";
import SectionBlock from "@/components/edit/SectionBox";
import TopSection from "@/components/edit/TopSection";
import ReviewSection from "@/components/edit/ReviewSection";
import BackArrow from "@/vectors/BackArrow";
import { useFormik, FormikProvider } from "formik";
import { toast } from "react-toastify";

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
    " my-7 w-[90%] mx-auto " +
    " md:my-15 md:mx-auto md:w-[80%] " +
    " lg:my-15 lg:mx-auto lg:w-[70%] ",
};

const item = {
  h1: " text-[#354FB0] " + " text-sm " + " md:text-[24px] " + " lg:text-[2vw] ",
  Arrow: "w-6 pr-1 h-auto " + " md:w-[5.3vw]  md:pr-2.5 " + " lg:w-[3vw] ",
};

//small fix size??? or w-full?

type GetPageProps = {
  receivedData: dataType;
};

//react quill

export default function GetPage({ receivedData }: GetPageProps) {
  const check_empty = (values: any): boolean => {
    if (values.member === "") {
      toast.error("กรุณากรอกจำนวนสมาชิกให้ครบถ้วน");
      return true;
    }
    for (let i = 0; i < 3; i++) {
      if (
        values.section[i].img === "" ||
        values.section[i].description === "" ||
        values.section[i].text === ""
      ) {
        toast.error("กรุณากรอกข้อมูล section ให้ครบถ้วน");
        return true;
      }
    }
    if (values.review.length < 1) {
      toast.error("กรุณาใส่ review อย่างน้อย 1 คน");
      return true;
    }

    for (let i = 0; i < values.review.length; i++) {
      if (
        values.review[i].img === "" ||
        values.review[i].name === "" ||
        values.review[i].tu === "" ||
        values.review[i].tu === 0 ||
        values.review[i].contact === "" ||
        values.review[i].text === ""
      ) {
        toast.error("กรุณากรอกข้อมูล review ให้ครบถ้วน");
        return true;
      }
    }

    return false;
  };

  const formik = useFormik({
    initialValues: {
      type: receivedData.type,
      status: receivedData.status,
      id: receivedData.id,
      img: receivedData.img,
      thaiName: receivedData.thaiName,
      engName: receivedData.engName,
      member: receivedData.member,
      contact: {
        IG: receivedData.contact.IG,
        FB: receivedData.contact.FB,
        other: receivedData.contact.other,
      },
      section: [
        {
          img: receivedData.section[0].img,
          description: receivedData.section[0].description,
          text: receivedData.section[0].text,
        },
        {
          img: receivedData.section[1].img,
          description: receivedData.section[1].description,
          text: receivedData.section[1].text,
        },
        {
          img: receivedData.section[2].img,
          description: receivedData.section[2].description,
          text: receivedData.section[2].text,
        },
      ],
      review: receivedData.review, //array
    },
    enableReinitialize: true,
    onSubmit: (values) => {
      const hasEmptyFields = check_empty(values);

      if (!hasEmptyFields) {
        // add api
        toast.success("บันทึกข้อมูลสำเร็จ!");
        console.log("submit:", values);
      }
    },
  });
  return (
    <>
      <div className={container.OuterBox}>
        {/* ย้อนหลับ button */}
        <div className="border flex w-full justify-start items-center">
          <div className=" flex transition-all hover:scale-110 border">
            <BackArrow className={item.Arrow} />
            <p className={item.h1 + " w-fit "}>ย้อนกลับ</p>
          </div>
        </div>
        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <TopSection status={receivedData.status} />

            <div className={container.InnerBox}>
              {/*section 1 ป้ายชมรม  */}

              <NameSection
                receivedData={{
                  type: receivedData.type,
                  status: receivedData.status,
                  id: receivedData.id,
                  img: receivedData.img,
                  thaiName: receivedData.thaiName,
                  engName: receivedData.engName,
                  member: receivedData.member,
                  contact: {
                    IG: receivedData.contact.IG,
                    FB: receivedData.contact.FB,
                    other: receivedData.contact.other,
                  },
                }}
              />

              {/* section 2 ชมรมนี้ทำอะไรฝการรับสมัคร */}
              <SectionBlock
                index={0}
                type={receivedData.type}
                formik={formik}
              />

              {/*section 3 ประโยชน์/วิชา */}
              <SectionBlock
                index={1}
                type={receivedData.type}
                formik={formik}
              />
              {/* section 4 ผลงาน */}
              <SectionBlock
                index={2}
                type={receivedData.type}
                formik={formik}
              />
            </div>
            {/* section รีวิว จากรุ่นพี่ */}
            <ReviewSection review={receivedData.review} formik={formik} />
          </form>
        </FormikProvider>
      </div>
    </>
  );
}
