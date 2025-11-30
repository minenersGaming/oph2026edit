import ProgrammeIcon from "@/vectors/tucmcPage/ProgrammeIcon";
import ClubsIcon from "@/vectors/tucmcPage/ClubsIcon";

const ClubsIconAny = ClubsIcon as any;

const GetIcon = ({
  category,
  color,
  className,
}: {
  category: string;
  color?: string;
  className?: string;
}) => {
  let colorFill = color ?? undefined;
  if (color === undefined) {
    colorFill = "white";
  }
  if (category === "program") {
    return <ProgrammeIcon className={className} color={colorFill} />;
  } else if (category === "club") {
    return <ClubsIconAny className={className} color={colorFill} />;
  } else {
    return <ProgrammeIcon className={className} color={colorFill} />;
  }
};
export default GetIcon;
