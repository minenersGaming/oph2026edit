import React from "react";
import type { FC } from "react";

const CrossIcon: FC<{
  className?: string;
  onClick?: () => void;
}> = ({ className, onClick }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`${className}`}
      onClick={onClick}
      viewBox="0 0 30 30"
      fill="none"
    >
      <path
        d="M7.5 22.5L22.5 7.5M7.5 7.5L22.5 22.5"
        stroke="white"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default CrossIcon;

/*

style={{ maskType: 'alpha' }}

<g style={{ mixBlendMode: 'soft-light' }}>

className={`${className}`}

 */
