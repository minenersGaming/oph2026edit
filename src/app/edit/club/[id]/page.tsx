import { exampleClub } from "@/constant/sampleData";
import GetPage from "../../getPage";
const data = exampleClub;
export default function ClubEdit() {
  return (
    <>
      {/*<GetPage receivedData={data} />*/}
      <GetPage receivedData={data} />
    </>
  );
}
