import {
  exampleClub,
  exampleProgram,
  exampleOrganization,
} from "@/constant/sampleData";
import type { clubData, programData, organizeData } from "@/constant/type";
import ClubPage from "./ClubPage";
import ProgramPage from "./ProgramPage";
import OrganizationPage from "./OrganizationPage";

const receivedData: clubData | programData | organizeData = exampleOrganization;

/*
sm	640px	Small devices (phones in landscape, small tablets)
md	768px	Medium devices (tablets, small laptops)
lg	1024px	Large devices (desktops, laptops)
xl	1280px	Extra-large devices (large desktops)
2xl	1536px	Very large screens (ultra-wide monitors)
*/

export default function Template() {
  if (receivedData.type === "club")
    return <ClubPage receivedData={receivedData} />;
  if (receivedData.type === "program")
    return <ProgramPage receivedData={receivedData} />;
  if (receivedData.type === "organization")
    return <OrganizationPage receivedData={receivedData} />;
  return null;
}
