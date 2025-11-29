import { test_club } from "@/constant/sampleData";
import GetPage from "../../getPage";
export default function ClubEdit() {
  return (
    <>
      {/*<GetPage receivedData={data} />*/}
      <GetPage receivedData={test_club} />
    </>
  );
}
