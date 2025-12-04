import Pencil from "@/vectors/editPage/pencil";
import type { Groups } from "@/constant/type";
import HeaderSection from "./HeaderSection";
import { p1, h2 } from "@/constant/textclass";
import { Field, useFormikContext } from "formik";
import type { FormikProps } from "formik";
import { useRef, useState, useEffect } from "react";
import TextEditor from "./TextEditor";
import type { dataType } from "@/constant/type";
import { toast } from "react-toastify";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import Image from "next/image";

const ReactQuillNew = dynamic(() => import("react-quill-new"), {
  ssr: false,
});
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB limit

const sectionClass = {
  section: " flex flex-col " + " mb-10 " + " ",
  imgHeaderContainer:
    " flex  " +
    " flex-col mt-5 " +
    " md:items-center md:justify-end md:gap-[5.7vw] " +
    " lg:gap-[3vw] ",
  header: " block md:hidden " + h2,
  img:
    " aspect-[509/307] shrink-0 w-full rounded-md bg-gray-300 shadow-sm-white cursor-pointer " +
    " md:w-full md:rounded-[23px] md:shadow-md " +
    " lg:w-full lg:rounded-[23px] ",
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
  clubs: {
    0: "ชมรมนี้ทำอะไร",
    1: "ประโยชน์ที่ได้รับจากการเข้าชมรม",
    2: "ผลงานของชมรม",
  },
  gifted: {
    0: "โครงการนี้คืออะไร",
    1: "ประโยชน์ของโครงการ",
    2: "ใครสามารถเข้าร่วม",
  },
  programs: {
    0: "โปรแกรมนี้คืออะไร",
    1: "เนื้อหาที่เรียน",
    2: "เส้นทางอาชีพ",
  },
  organizations: {
    0: "องค์กรนี้ทำอะไร",
    1: "บทบาทสำคัญ",
    2: "วิธีเข้าร่วม",
  },
};
type SectionBlockProps = {
  index: number;
  type: Groups;
};

const SectionBlock = ({ index, type }: SectionBlockProps) => {
  const { values, setFieldValue } = useFormikContext<dataType>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(values.section[index].captureimg);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleImgOnclick = () => {
    console.log("onclick");

    fileInputRef.current?.click();
  };

  function AddImage() {
    return (
      <div>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden z-20"
          accept="image/*"
          onChange={handleFileChange}
        />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center z-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="white"
            className="absolute inset-0 m-auto w-[6vw] h-[6vw] "
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
          <p className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[200%] z-10 text-white text-md">
            คลิกเพื่ออัปโหลด
          </p>
        </div>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        toast.error("ขนาดไฟล์ภาพต้องไม่เกิน 2 MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string); // preview image
        setFieldValue(`section[${index}].captureimg`, reader.result); // update Formik value
      };
      reader.readAsDataURL(file);
    }
  };

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // reset
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px"; // expand
    }
  };

  useEffect(() => {
    adjustHeight();
  }, [values]);
  const descriptionRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <section className={sectionClass.section}>
        <div
          className={
            sectionClass.imgHeaderContainer +
            (index === 1 ? " md:flex-row-reverse " : " md:flex-row ")
          }
        >
          <p className={sectionClass.header}>
            {SmHeaderText[type]?.[index] ?? ""}
          </p>
          <div className="hidden md:block">
            <HeaderSection data={{ type, section: index }} />
          </div>

          {values.section[index].captureimg ? (
            <div
              className="md:w-[70%] shrink-0 relative group cursor-pointer"
              onClick={handleImgOnclick}
            >
              {/* Image */}
              <img
                alt="รูปภาพกิจกรรม"
                src={preview}
                className={sectionClass.img}
              />
              <div className="absolute inset-0 bg-gray-600 rounded-md md:rounded-[23px] opacity-0 group-hover:opacity-30  transition-opacity duration-300 pointer-events-none" />
              <AddImage />
            </div>
          ) : (
            <div className="md:w-[70%] shrink-0 relative group cursor-pointer">
              <div
                className={`text-gray-600 ${sectionClass.img}`}
                onClick={handleImgOnclick}
              />
              <div className="absolute inset-0 bg-gray-600 rounded-md md:rounded-[23px] opacity-0 group-hover:opacity-30  transition-opacity duration-300 pointer-events-none" />
              <AddImage />
            </div>
          )}
        </div>
        <div
          className={
            sectionClass.descriptionContainer +
            (index === 1 ? " md:justify-start " : " md:justify-end ")
          }
        >
          <div className="w-full md:w-[70%] flex justify-center items-center">
            <Field
              type="text"
              placeholder="ภาพบรรยากาศกิจกรรม"
              name={`section[${index}].descimg`}
              className={sectionClass.description}
              innerRef={descriptionRef}
            />
            <Pencil
              onClick={() => {
                descriptionRef.current?.focus();
              }}
            />
          </div>
        </div>

        <div className="w-full">
          <TextEditor
            value={values.section[index].text}
            onChange={(content) =>
              setFieldValue(`section[${index}].text`, content)
            }
            className="mt-3 mb-7"
          />
        </div>
      </section>
    </>
  );
};
export default SectionBlock;
