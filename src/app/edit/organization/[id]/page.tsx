//Frontend (React + Formik) → Backend API (Node/Express/Next.js) → Prisma Client → MongoDB
import {
  exampleClub,
  exampleProgram,
  exampleOrganization,
} from "@/constant/sampleData";
import GetPage from "../../getPage";
const data = exampleOrganization;
export default function GiftedEdit() {
  return (
    <>
      {/*<GetPage receivedData={data} />*/}
      <GetPage receivedData={data} />
    </>
  );
}
