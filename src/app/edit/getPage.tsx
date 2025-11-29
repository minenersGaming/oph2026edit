"use client";

import type {
  gifted,
  program,
  club,
  organization,
  dataType,
} from "@/constant/type";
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
  receivedData: gifted | program | club | organization;
};

//react quill

export default function GetPage({ receivedData }: GetPageProps) {
  const getInitialValues = (data: gifted | club | organization | program) => {
    const initialdata: dataType = {
      key: data.key,
      logo: ("logo" in data && data.logo) || "",
      status: data.status,
      tag: data.tag,
      name: data.name,
      thainame: data.thainame,
      members: data.members,
      ig: data.ig,
      fb: data.fb,
      others: data.others,
      section: [
        {
          text:
            ("activities" in data && data.activities) ||
            ("admissions" in data && data.admissions) ||
            "",
          captureimg: data.captureimg1,
          descimg: data.descimg1,
        },
        {
          text:
            ("benefits" in data && data.benefits) ||
            ("position" in data && data.position) ||
            ("courses" in data && data.courses) ||
            "",
          captureimg: data.captureimg2,
          descimg: data.descimg2,
        },
        {
          text:
            ("working" in data && data.working) ||
            ("interests" in data && data.interests) ||
            "",
          captureimg: data.captureimg3,
          descimg: data.descimg3,
        },
      ],
      reviews: data.reviews,
    };
    return initialdata;
  };

  const check_empty = (values: dataType): boolean => {
    if (values.members === "") {
      toast.error("กรุณากรอกจำนวนสมาชิกให้ครบถ้วน");
      return true;
    }
    for (let i = 0; i < 3; i++) {
      if (
        values.section[i].captureimg === "" ||
        values.section[i].descimg === "" ||
        values.section[i].text === ""
      ) {
        toast.error("กรุณากรอกข้อมูลsectionให้ครบถ้วน");
        return true;
      }
    }
    if (values.reviews.length < 1) {
      toast.error("กรุณาใส่reviewอย่างน้อย1คน");
      return true;
    }

    for (let i = 0; i < values.reviews.length; i++) {
      if (
        values.reviews[i].profile === "" ||
        values.reviews[i].nick === "" ||
        values.reviews[i].gen === "" ||
        values.reviews[i].content === ""
      ) {
        toast.error("กรุณากรอกข้อมูลreview ให้ครบถ้วน");
        return true;
      }
    }

    return false;
  };

  const formik = useFormik({
    initialValues: getInitialValues(receivedData),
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
                  type: receivedData.tag,
                  status: receivedData.status,
                  id: receivedData.key,
                  img: ("logo" in receivedData && receivedData.logo) || "",
                  thaiName: receivedData.thainame,
                  engName: receivedData.name,
                }}
              />

              {/* section 2 ชมรมนี้ทำอะไรฝการรับสมัคร */}
              <SectionBlock index={0} type={receivedData.tag} />

              {/*section 3 ประโยชน์/วิชา */}
              <SectionBlock index={1} type={receivedData.tag} />
              {/* section 4 ผลงาน */}
              <SectionBlock index={2} type={receivedData.tag} />
            </div>
            {/* section รีวิว จากรุ่นพี่ */}
            <ReviewSection review={receivedData.reviews} formik={formik} />
          </form>
        </FormikProvider>
      </div>
    </>
  );
}
