import type { ReviewItem } from "@/constant/type";
import Delete from "@/vectors/club_edit/delete";
import { p1 } from "@/constant/textclass";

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
    " aspect-square w-full " +
    " rounded-xl " +
    " md:rounded-2xl " +
    " lg:rounded-3xl ",
  h1:
    " text-[#042284] w-full not-italic font-bold " +
    " mt-2 text-sm " +
    " md:text-[20px] " +
    " lg:text-[2vw] ",
  h2:
    " text-[#042284] w-full " +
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
  data: ReviewItem; // the review object
  i: number; // index
};

export default function ReviewBox({ data, i }: ReviewBoxProps) {
  return (
    <div className="flex flex-col w-full border">
      <div
        className={
          " flex w-full " + (i == 1 ? " flex-row-reverse " : " flex-row ")
        }
      >
        <div className="flex-1 flex justify-center items-center">
          <div className={container.ImgHeaderBox}>
            <img src={data.img} className={item.img} />
            <p className={item.h1}>{data.name}</p>
            <p className={item.h2}>เตรียมอุดม {data.tu}</p>
            <p className={item.h2}>{data.contact}</p>
          </div>
        </div>

        <div className={container.CommentBox}>
          <p className={item.p}>{data.text}</p>
        </div>
      </div>

      <Delete className={item.delete} />
    </div>
  );
}
