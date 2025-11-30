import type { FC } from "react";
const PencilWhite: FC<{ className?: string; onClick?: () => void }> = ({
  className,
  onClick,
}) => {
  return (
    <svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      onClick={onClick}
    >
      <path
        d="M16.0993 4.02581C17.0248 3.14895 18.5255 3.14895 19.4511 4.02581C20.3766 4.90267 20.3766 6.32434 19.4511 7.20119L18.5114 8.09135L15.1596 4.91596L16.0993 4.02581Z"
        fill="white"
      />
      <path
        d="M13.4837 6.50366L3.55469 15.9101V19.0855H6.90648L16.8355 9.67904L13.4837 6.50366Z"
        fill="white"
      />
    </svg>
  );
};
export default PencilWhite;
