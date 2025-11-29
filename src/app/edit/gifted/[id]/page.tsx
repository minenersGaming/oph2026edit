//Frontend (React + Formik) → Backend API (Node/Express/Next.js) → Prisma Client → MongoDB
import { test_gifted } from "@/constant/sampleData";
import type { gifted } from "@/constant/type";
import GetPage from "../../getPage";

export default function GiftedEdit() {
  return (
    <>
      {/*<GetPage receivedData={data} />*/}
      <GetPage receivedData={test_gifted} />
    </>
  );
}
