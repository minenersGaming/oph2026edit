import type { ReviewItem } from "@/constant/type";
import ReviewAddButton from "@/vectors/club_edit/reviewAddButton";
import ReviewBox from "./ReviewBox";
import { h1 } from "@/constant/textclass";

type DataType = {
  review: ReviewItem[]; // array of reviews
};

const container = {
  section:
    " flex flex-col mx-auto border " +
    " w-[90%] " +
    " md:w-full " +
    " lg:w-full ",
};

const item = {
  h1: " text-center w-full " + h1 + " my-4 ",
};

export default function ReviewSection({ review }: DataType) {
  return (
    <section className={container.section}>
      <p className={item.h1}>รีวิวจากรุ่นพี่</p>

      {/* Map over the review array */}
      {review.map((data, index) => (
        <ReviewBox key={index} data={data} i={index} />
      ))}
      {review.length < 3 && (
        <div className="w-full flex justify-center">
          <ReviewAddButton className="w-35 md:w-[27vw]" />
        </div>
      )}
    </section>
  );
}
