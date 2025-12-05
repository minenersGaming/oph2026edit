import type { review, dataType } from "@/constant/type";
import Delete from "@/vectors/editPage/delete";
import { p1 } from "@/constant/textclass";
import { useRef, useState, useEffect } from "react";
import { useFormikContext, Field } from "formik";
import Pencil from "@/vectors/editPage/pencil";
import TextEditor from "./TextEditor";
import { toast } from "react-toastify";

const maxSizeMB = 5;

const container = {
  ImgHeaderBox:
    " flex flex-col " + " w-[90px] " + " md:w-[55%] " + " lg:w-[45%] ",
  CommentBox:
    " border border-[#354FB0] " +
    " p-2 w-[65%] rounded-xl " +
    "md:w-[65%] md:p-[5vw] md:rounded-3xl " +
    " lg:w-[65%] lg:p-8 lg:rounded-4xl ",
};

const item = {
  img:
    " aspect-square w-full shadow-sm bg-gray-300 " +
    " rounded-xl " +
    " md:rounded-2xl " +
    " lg:rounded-3xl ",
  h1:
    " text-[#042284] not-italic font-bold " +
    " text-sm " +
    " md:text-[20px] " +
    " lg:text-[2vw] ",
  h2:
    " text-[#042284] whitespace-nowrap overflow-visible " +
    " text-[11px] " +
    " md:text-[2vw] " +
    " lg:text-[1.5vw] ",
  p: " text-[#354FB0] " + p1,
  delete:
    " mx-auto transition-all hover:scale-110 " +
    " w-[35px] mt-1 mb-3 " +
    " md:w-[35vw] md:mt-[1vw] md:mb-[3vw] " +
    " lg:h-[4.5vw] lg:mt-[2vw] lg:mb-[4vw] ",
};

type ReviewBoxProps = {
  data: review;
  i: number;
  formik: any; // pass Formik instance
};

export default function ReviewBox({ data, i, formik }: ReviewBoxProps) {
  const { values, setFieldValue } = useFormikContext<dataType>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(values.reviews[i].profile);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleImgClick = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > maxSizeMB * 1024 * 1024) {
        toast.error(`ขนาดไฟล์ภาพต้องไม่เกิน ${maxSizeMB} MB`);
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setFieldValue(`reviews[${i}].profile`, reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  //still err delete review idx 1 ค่า idx2 จะหายแทน
  const handleDelete = () => {
    const newReviews = [...formik.values.reviews];
    newReviews.splice(i, 1); // remove this review
    formik.setFieldValue("reviews", newReviews);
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

  useEffect(() => {
    setPreview(values.reviews[i]?.profile || "");
  }, [i, values.reviews]);

  const nameRef = useRef<HTMLInputElement>(null);
  const tuRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col w-full ">
      <div
        className={
          " flex w-full " + (i == 1 ? " flex-row-reverse " : " flex-row ")
        }
      >
        <div className="flex-1 flex overflow-visible justify-center items-center">
          <div className={container.ImgHeaderBox}>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            {preview ? (
              <div
                className={
                  item.img + "relative overflow-hidden cursor-pointer group"
                }
              >
                <div className="absolute inset-0 bg-gray-600 rounded-md md:rounded-[23px] opacity-0 group-hover:opacity-30  transition-opacity duration-300 pointer-events-none" />
                <img
                  className="w-full h-auto aspect-square "
                  src={preview}
                  onClick={handleImgClick}
                ></img>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center z-10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="white"
                    className="absolute top-1/2 left-1/2 w-[6vw] h-[6vw] -translate-x-1/2 -translate-y-1/2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </div>
              </div>
            ) : (
              <div
                className={
                  item.img +
                  " bg-gray-400 relative flex items-center justify-center cursor-pointer group"
                }
                onClick={handleImgClick}
              >
                <div className="absolute inset-0 bg-gray-600 rounded-md md:rounded-[23px] opacity-0 group-hover:opacity-30  transition-opacity duration-300 pointer-events-none" />
                {/* Centered SVG */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center z-10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="white"
                    className="w-[6vw] h-[6vw]"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>

                  {/* Text below SVG */}
                  <p className=" whitespace-nowrap absolute top-[70%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-white text-[1.2vw] mt-3 text-center">
                    คลิกเพื่ออัปโหลด
                  </p>
                </div>
              </div>
            )}

            <div
              className={
                " mt-2 flex items-center " + (i === 1 ? " justify-end " : " ")
              }
            >
              <Field
                type="text"
                name={`reviews[${i}].nick`}
                placeholder="ชื่อ"
                className={
                  item.h1 +
                  " w-full  shrink-0 " +
                  (i === 1 ? " text-end " : " ")
                }
                innerRef={nameRef}
              />
              <Pencil
                className=" h-auto shrink-0 w-[3vw]  "
                onClick={() => {
                  nameRef.current?.focus();
                }}
                color="#042284"
              />
            </div>

            {/* err text-not overflow */}
            <div className={"flex " + (i === 1 ? " justify-end " : " ")}>
              <p
                className={
                  item.h2 +
                  " flex items-center w-[83%]" +
                  (i === 1 ? " text-end " : " shrink-0 ")
                }
              >
                เตรียมอุดมรุ่นที่
              </p>
              <Field
                type="text"
                name={`reviews[${i}].gen`}
                placeholder="0"
                className={
                  item.h2 +
                  " w-[17%] appearance-none shrink-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance:textfield] text-end"
                }
                innerRef={tuRef}
              />
              <Pencil
                className=" h-auto shrink-0 w-[2vw]  "
                onClick={() => {
                  tuRef.current?.focus();
                }}
                color="#042284"
              />
            </div>

            <div className={"flex w-full " + (i === 1 ? " justify-end " : " ")}>
              <Field
                type="text"
                name={`reviews[${i}].contact`}
                placeholder="ช่องทางการติดตาม"
                className={
                  item.h2 +
                  "  w-full shrink-0 " +
                  (i === 1 ? " text-end " : " ")
                }
                innerRef={contactRef}
              />
              <Pencil
                className=" h-auto shrink-0 w-[2vw]  "
                onClick={() => {
                  contactRef.current?.focus();
                }}
                color="#042284"
              />
            </div>
          </div>
        </div>

        <div className={container.CommentBox}>
          <div className="w-full">
            <TextEditor
              value={values.reviews[i].content}
              onChange={(content) =>
                setFieldValue(`reviews[${i}].content`, content)
              }
              className=""
            />
          </div>
        </div>
      </div>

      <Delete
        className={
          item.delete +
          (formik.values.reviews.length === 1 ? " hidden " : " mx-auto ")
        }
        onClick={handleDelete}
      />
    </div>
  );
}
