import { AllData } from "@/lib/data";

const ListedOptions = ({ Category }: { Category: string }) => {
  let slicedData: Record<string, string> = {};
  if (Category == "Programs") {
    slicedData = AllData.Programs;
  } else if (Category == "Clubs") {
    slicedData = AllData.Clubs;
  } else if (Category == "Gifted") {
    slicedData = AllData.Gifted;
  } else if (Category == "Organizations") {
    slicedData = AllData.Organizations;
  }

  return (
    <>
      {Object.entries(slicedData).map(([key, label]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </>
  );
};

export default ListedOptions;
