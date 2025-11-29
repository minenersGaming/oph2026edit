//Frontend (React + Formik) → Backend API (Node/Express/Next.js) → Prisma Client → MongoDB
import { test_organization } from "@/constant/sampleData";
import GetPage from "../../getPage";
export default function GiftedEdit() {
  return (
    <>
      {/*<GetPage receivedData={data} />*/}
      <GetPage receivedData={test_organization} />
    </>
  );
}
