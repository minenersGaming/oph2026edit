import React from "react";
import type { FC } from "react";

const MenuIcon: FC<{
  className?: string;
  onClick?: () => void;
}> = ({ className, onClick }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`${className}`}
      onClick={onClick}
      viewBox="0 0 45 45"
      fill="none"
    >
      <path
        d="M7.5 11.25H37.5M7.5 22.5H37.5M7.5 33.75H37.5"
        stroke="#111827"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default MenuIcon;

/*

style={{ maskType: 'alpha' }}

<g style={{ mixBlendMode: 'soft-light' }}>

className={`${className}`}

 */
