import type { review, dataType } from "@/constant/type";
import ReviewAddButton from "@/vectors/club_edit/reviewAddButton";
import ReviewBox from "./ReviewBox";
import { h1 } from "@/constant/textclass";
import type { FormikProps } from "formik";

///lock ห้ามลบหมด

type DataType = {
  review: review[];
  formik: FormikProps<dataType>; // pass Formik instance??? need to adjust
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

    const newReview: review = {
      count: "", //ค่อยใส่ในapi
      profile: "",
      nick: "",
      gen: "",
      contact: "",
      content: "",
    };
    const newReviews = [...formik.values.reviews, newReview];
    formik.setFieldValue("reviews", newReviews);
  };
  return (
    <section className={container.section}>
      <p className={item.h1}>รีวิวจากรุ่นพี่</p>

      {/* Map over the review array */}
      {formik.values.reviews.map((data: review, index: number) => (
        <ReviewBox
          data={data}
          i={index}
          formik={formik} // pass formik so ReviewBox can manipulate it
        />
      ))}
      {formik.values.reviews.length < 3 && (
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
