import type { FC } from "react";
const UserBlue: FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      width="45"
      height="45"
      viewBox="0 0 45 45"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M29.7373 13.0105C29.7373 17.1163 26.4088 20.4447 22.303 20.4447C18.1971 20.4447 14.8687 17.1163 14.8687 13.0105C14.8687 8.90462 18.1971 5.57617 22.303 5.57617C26.4088 5.57617 29.7373 8.90462 29.7373 13.0105Z"
        stroke="#111827"
        stroke-width="3.64566"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M22.303 26.0205C15.1177 26.0205 9.29297 31.8452 9.29297 39.0305H35.313C35.313 31.8452 29.4882 26.0205 22.303 26.0205Z"
        stroke="#111827"
        stroke-width="3.64566"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
export default UserBlue;
