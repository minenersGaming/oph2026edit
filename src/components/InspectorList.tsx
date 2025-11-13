import ProgrammeIcon from "@/vectors/club_edit/ProgrammeIcon";
import ClubsIcon from "@/vectors/ClubsIcon";
const InspectorList = ({
  icon,
  text,
  link,
}: {
  icon?: string;
  text?: string;
  link?: string;
}) => {
  let IconComponent;
  if (icon === "program") {
    IconComponent = <ProgrammeIcon className="w-6" />;
  } else if (icon === "clubs") {
    IconComponent = <ClubsIcon className="w-6" />;
  }
  return (
    <div className="border-[#D9D9D9] border rounded-[20px] flex flex-row justify-between px-4 py-5 w-[80vw] md:w-[75vw]  items-center">
      <div className="flex flex-row w-[50%] items-center">
        <div className="mx-3">{IconComponent}</div>
        <p className="text-[#395FBC] font-semibold text-sm md:text-lg">
          {text}
        </p>
      </div>
      <div className="gradient-blue px-6 py-2 rounded-[20px] flex justify-center items-center text-white text-xs md:text-lg text-center hover:scale-105 transition-all">
        ดูข้อมูลหน่วยงาน
      </div>
    </div>
  );
};

export default InspectorList;
