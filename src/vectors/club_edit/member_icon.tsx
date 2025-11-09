import type { FC } from "react";
const MemberIcon: FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M11.1436 1.39258C13.4558 1.39258 15.3223 3.25907 15.3223 5.5713C15.3223 7.88352 13.4558 9.75002 11.1436 9.75002C8.83134 9.75002 6.96484 7.88352 6.96484 5.5713C6.96484 3.25907 8.83134 1.39258 11.1436 1.39258Z"
        fill="white"
        stroke="white"
        stroke-width="2.78581"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11.1449 13.9277C16.7165 13.9277 20.8952 16.7135 20.8952 18.1065V20.8923H1.39453V18.1065C1.39453 16.7135 5.57325 13.9277 11.1449 13.9277Z"
        fill="white"
        stroke="white"
        stroke-width="2.78581"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
export default MemberIcon;
