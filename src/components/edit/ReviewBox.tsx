import type { ReviewItem } from "@/constant/type";
import Delete from "@/vectors/club_edit/delete";
import { p1 } from "@/constant/textclass";
import { useRef, useState, useEffect } from "react";
import { useFormikContext, Field } from "formik";
import { limit } from "@/constant/limit";

const container = {
  ImgHeaderBox:
    " flex flex-col border" + " w-[90px] " + " md:w-[55%] " + " lg:w-[45%] ",
  CommentBox:
    " border border-[#354FB0] " +
    " p-5 w-[70%] rounded-xl " +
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
    " text-[#042284] w-full not-italic font-bold " +
    " mt-2 text-sm " +
    " md:text-[20px] " +
    " lg:text-[2vw] ",
  h2:
    " text-[#042284] w-full whitespace-nowrap overflow-visible " +
    " text-[11px] " +
    " md:text-[20px] " +
    " lg:text-[1.5vw] ",
  p: " text-[#354FB0] w-full " + p1,
  delete:
    " mx-auto hover:scale-110 border " +
    " w-[35px] mt-1 mb-3 " +
    " md:w-[35vw] md:mt-[2vw] md:mb-[6vw] " +
    " lg:h-[4.5vw] lg:mt-[2vw] lg:mb-[6vw] ",
};

type ReviewBoxProps = {
  data: ReviewItem;
  i: number;
  formik: any; // pass Formik instance
};

export default function ReviewBox({ data, i, formik }: ReviewBoxProps) {
  const { values, setFieldValue } = useFormikContext<any>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState(values.review[i].img);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleImgClick = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setFieldValue(`review[${i}].img`, reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  //still err delete review idx 1 ค่า idx2 จะหายแทน
  const handleDelete = () => {
    const newReviews = [...formik.values.review];
    newReviews.splice(i, 1); // remove this review
    formik.setFieldValue("review", newReviews);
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
    setPreview(values.review[i]?.img || "");
  }, [i, values.review]);

  return (
    <div className="flex flex-col w-full border">
      <div
        className={
          " flex w-full " + (i == 1 ? " flex-row-reverse " : " flex-row ")
        }
      >
        <div className="flex-1 flex justify-center items-center">
          <div className={container.ImgHeaderBox}>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <img src={preview} className={item.img} onClick={handleImgClick} />

            <Field
              type="text"
              name={`review[${i}].name`}
              placeholder="ชื่อ"
              className={item.h1 + (i === 1 ? " text-end " : " ")}
              maxLength={limit.review.Name}
            />

            {/* err text-not overflow */}
            <div className="flex">
              <p className={item.h2 + (i === 1 ? " text-end " : " ")}>
                เตรียมอุดมรุ่นที่{" "}
              </p>
              <Field
                type="number"
                name={`review[${i}].tu`}
                placeholder="0"
                className={
                  item.h2 +
                  "mr-5 appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance:textfield] text-end"
                }
                maxLength={limit.review.tu}
              />
            </div>

            <Field
              type="text"
              name={`review[${i}].contact`}
              placeholder="ช่องทางการติดตาม"
              className={item.h2 + (i === 1 ? " text-end " : " ")}
              maxLength={limit.review.contact}
            />
          </div>
        </div>

        <div className={container.CommentBox}>
          <Field
            as="textarea"
            name={`review[${i}].text`}
            innerRef={textareaRef}
            placeholder="พิมพ์ข้อมูล..."
            className={item.p + " h-auto overflow-hidden resize-none "}
            maxLength={limit.review.text}
            onInput={adjustHeight}
          />
        </div>
      </div>

      <Delete
        className={
          item.delete &&
          (formik.values.review.length === 1 ? " hidden " : " mx-auto ")
        }
        onClick={handleDelete}
      />
    </div>
  );
}
