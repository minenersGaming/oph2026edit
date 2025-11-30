import { exampleClub } from "@/constant/sampleData";
import NameSection from "./edit/NameSection";
const InspectorDisplay = ({}) => {
  const receivedData = exampleClub;
  return (
    <>
      <NameSection
        receivedData={{
          type: receivedData.type,
          status: receivedData.status,
          id: receivedData.id,
          img: receivedData.img,
          thaiName: receivedData.thaiName,
          engName: receivedData.engName,
          member: receivedData.member,
          contact: {
            IG: receivedData.contact.IG,
            FB: receivedData.contact.FB,
            other: receivedData.contact.other,
          },
        }}
      />
    </>
  );
};
export default InspectorDisplay;
