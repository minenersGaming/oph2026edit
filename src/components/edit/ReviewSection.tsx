import type { ReviewItem } from "@/constant/type";
import ReviewAddButton from "@/vectors/club_edit/reviewAddButton";
import ReviewBox from "./ReviewBox";
import { h1 } from "@/constant/textclass";

///lock ห้ามลบหมด

type DataType = {
  review: ReviewItem[];
  formik: any; // pass Formik instance??? need to adjust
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

export default function ReviewSection({ review, formik }: DataType) {
  const handleAdd = () => {
    console.log("add");

    const newReview: ReviewItem = {
      img: "",
      name: "",
      tu: 0,
      contact: "",
      text: "",
    };
    const newReviews = [...formik.values.review, newReview];
    formik.setFieldValue("review", newReviews);
  };
  return (
    <section className={container.section}>
      <p className={item.h1}>รีวิวจากรุ่นพี่</p>

      {/* Map over the review array */}
      {formik.values.review.map((data: ReviewItem, index: number) => (
        <ReviewBox
          data={data}
          i={index}
          formik={formik} // pass formik so ReviewBox can manipulate it
        />
      ))}
      {formik.values.review.length < 3 && (
        <div className="w-full flex justify-center">
          <ReviewAddButton
            onClick={handleAdd}
            className="mt-5 hover:scale-110 transition-all w-35 md:w-[27vw]"
          />
        </div>
      )}
    </section>
  );
}
