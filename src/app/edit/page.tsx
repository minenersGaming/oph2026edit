import { exampleEMPTY } from "@/constant/sampleData";
import GetPage from "./getPage";
const data = exampleEMPTY;
export default function Edit() {
  return (
    <>
      {/*<GetPage receivedData={data} />*/}
      <GetPage receivedData={data} />
    </>
  );
}
