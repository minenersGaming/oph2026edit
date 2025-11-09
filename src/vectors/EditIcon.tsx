import React from "react";
import type { FC } from "react";

const EditIcon: FC<{
  className?: string;
}> = ({ className }) => {
  return (
    <svg
      className={`${className}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 19 19"
      fill="none"
    >
      <path
        d="M13.7615 0.761522C14.7769 -0.253841 16.4231 -0.253841 17.4385 0.761522C18.4538 1.77689 18.4538 3.42311 17.4385 4.43848L16.4077 5.46924L12.7308 1.79228L13.7615 0.761522Z"
        fill="white"
      />
      <path
        d="M10.8923 3.63076L0 14.523V18.2H3.67695L14.5692 7.30772L10.8923 3.63076Z"
        fill="white"
      />
    </svg>
  );
};

export default EditIcon;

/*

style={{ maskType: 'alpha' }}

<g style={{ mixBlendMode: 'soft-light' }}>

className={`${className}`}

 */
