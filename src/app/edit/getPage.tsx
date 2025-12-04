"use client";

import type {
  gifted,
  program,
  club,
  organization,
  dataType,
} from "@/constant/type";
import NameSection from "@/components/editPage/NameSection";
import SectionBlock from "@/components/editPage/SectionBox";
import TopSection from "@/components/editPage/TopSection";
import ReviewSection from "@/components/editPage/ReviewSection";
import BackArrow from "@/vectors/BackArrow";
import { useFormik, FormikProvider } from "formik";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { uploadAllImg } from "@/components/editPage/UpLoadAllImg";
/**
 * refreash when submit
 *
 */

//format (default)+sm+md+lg
const container = {
  OuterBox:
    " flex flex-col items-center " +
    " my-2  mx-auto w-[98%] " +
    " md:my-20 md:mx-auto md:w-[90%] " +
    " lg:my-20 lg:mx-auto lg:w-[90%] ",
  //edit weight sm,md,lg
  InnerBox:
    " flex flex-col " +
    " my-7 w-[90%] mx-auto " +
    " md:my-15 md:mx-auto md:w-[80%] " +
    " lg:my-15 lg:mx-auto lg:w-[70%] ",
};

const item = {
  h1: " text-[#354FB0] " + " text-sm " + " md:text-[24px] " + " lg:text-[2vw] ",
  Arrow: "w-6 pr-1 h-auto " + " md:w-[5.3vw]  md:pr-2.5 " + " lg:w-[3vw] ",
};

type GetPageProps = {
  receivedData: gifted | program | club | organization;
};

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
  console.log(initialdata);

  return initialdata;
};
const check_empty = (values: dataType): boolean => {
  if (values.members === "" || values.members === "0") {
    toast.error("กรุณากรอกจำนวนสมาชิกให้ครบถ้วน");
    return true;
  }
  if (values.reviews.length < 1) {
    toast.error("กรุณาใส่ review อย่างน้อย 1 คน");
    return true;
  }

  for (let i = 0; i < values.reviews.length; i++) {
    if (
      values.reviews[i].profile === "" ||
      values.reviews[i].nick === "" ||
      values.reviews[i].gen === "" ||
      values.reviews[i].content === ""
    ) {
      toast.error("กรุณากรอกข้อมูล review ให้ครบถ้วน");
      return true;
    }
  }
  console.log(values);
  return false;
};

export default function GetPage({ receivedData }: GetPageProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const changeDataType = (data: dataType) => {
    switch (data.tag) {
      case "clubs":
        const clubData: club = {
          key: data.key,
          tag: data.tag,
          status: data.status,
          clubKey: data.key,
          name: data.name,
          thainame: data.thainame,
          members: data.members,
          ig: data.ig,
          fb: data.fb,
          others: data.others,
          activities: data.section[0].text,
          benefits: data.section[1].text,
          working: data.section[2].text,
          captureimg1: data.section[0].captureimg,
          descimg1: data.section[0].descimg,
          captureimg2: data.section[1].captureimg,
          descimg2: data.section[1].descimg,
          captureimg3: data.section[2].captureimg,
          descimg3: data.section[2].descimg,
          logo: data.logo,
          reviews: data.reviews,
          userEmail: receivedData.userEmail,
        };
        return clubData;
      case "programs":
        const programData: program = {
          key: data.key,
          tag: data.tag,
          status: data.status,
          name: data.name,
          thainame: data.thainame,
          members: data.members,
          ig: data.ig,
          fb: data.fb,
          others: data.others,
          admissions: data.section[0].text,
          courses: data.section[1].text,
          interests: data.section[2].text,
          captureimg1: data.section[0].captureimg,
          descimg1: data.section[0].descimg,
          captureimg2: data.section[1].captureimg,
          descimg2: data.section[1].descimg,
          captureimg3: data.section[2].captureimg,
          descimg3: data.section[2].descimg,
          reviews: data.reviews,
          userEmail: receivedData.userEmail,
        };
        return programData;
      case "gifted":
        const giftedData: gifted = {
          key: data.key,
          tag: data.tag,
          status: data.status,
          name: data.name,
          thainame: data.thainame,
          members: data.members,
          ig: data.ig,
          fb: data.fb,
          others: data.others,
          admissions: data.section[0].text,
          courses: data.section[1].text,
          interests: data.section[2].text,
          captureimg1: data.section[0].captureimg,
          descimg1: data.section[0].descimg,
          captureimg2: data.section[1].captureimg,
          descimg2: data.section[1].descimg,
          captureimg3: data.section[2].captureimg,
          descimg3: data.section[2].descimg,
          reviews: data.reviews,
          userEmail: receivedData.userEmail,
        };
        return giftedData;
      case "organizations":
        const organizationData: organization = {
          key: data.key,
          tag: data.tag,
          status: data.status,
          name: data.name,
          thainame: data.thainame,
          members: data.members,
          ig: data.ig,
          fb: data.fb,
          others: data.others,
          activities: data.section[0].text,
          position: data.section[1].text,
          working: data.section[2].text,
          captureimg1: data.section[0].captureimg,
          descimg1: data.section[0].descimg,
          captureimg2: data.section[1].captureimg,
          descimg2: data.section[1].descimg,
          captureimg3: data.section[2].captureimg,
          descimg3: data.section[2].descimg,
          reviews: data.reviews,
          userEmail: receivedData.userEmail,
        };
        return organizationData;
    }
  };

  //need more edit
  const updateProgram = async (data: dataType) => {
    const sendData: club | program | organization | gifted =
      changeDataType(data);
    const res = await fetch(
      `/api/doc/updateDocument?type=${sendData.tag}&key=${sendData.key}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sendData),
      }
    );
    const result = await res.json();
    if (!res.ok) {
      console.log(result.reason);
      throw new Error(result.reason || "Update failed");
    }
    return result;
  };

  const submitMutation = useMutation({
    mutationFn: updateProgram,
    onSuccess: (data) => {
      console.log("getData", receivedData.tag, receivedData.key);
      queryClient.invalidateQueries({
        queryKey: ["getData", receivedData.tag, receivedData.key],
        exact: true, // Add this to ensure exact match
      });
      toast.success(data.reason);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const formik = useFormik({
    initialValues: getInitialValues(receivedData),
    enableReinitialize: false, //need to edit
    onSubmit: async (values) => {
      const hasEmptyFields = check_empty(values);
      if (hasEmptyFields) return;
      const uploadedData = await uploadAllImg(values);
      if (!uploadedData) {
        toast.error("เกิดข้อผิดพลาดในการอัปโหลดรูปภาพ");
        throw new Error("can't upload img");
      }
      submitMutation.mutate(uploadedData);
    },
  });

  const handleBack = () => {
    router.push("/");
  };

  return (
    <>
      <div className={container.OuterBox}>
        {/* ย้อนกลับ button */}
        <div className=" flex w-full justify-start items-center cursor-pointer">
          <div
            onClick={handleBack}
            className="items-center flex transition-all hover:scale-110 "
          >
            <BackArrow className={item.Arrow} />
            <p className={item.h1 + " w-fit "}>ย้อนกลับ</p>
          </div>
        </div>
        <div className="w-full">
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
      </div>
    </>
  );
}
