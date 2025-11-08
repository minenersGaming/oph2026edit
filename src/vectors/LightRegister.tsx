import type { FC } from "react";
const LightRegister: FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      width="1080"
      height="1920"
      viewBox="0 0 1080 1920"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        opacity="0.38"
        d="M1482 1973L236.913 -420H-110V-194.313L575.114 1973H1482Z"
        fill="url(#paint0_linear_1904_1379)"
      />
      <path
        opacity="0.69"
        d="M893 2031L-22.6573 -214H-348V-2.27095L126.658 2031H893Z"
        fill="url(#paint1_linear_1904_1379)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_1904_1379"
          x1="-110.792"
          y1="-418.806"
          x2="1474.75"
          y2="1402.75"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#F4F2C4" stop-opacity="0.74" />
          <stop offset="1" stop-color="#F3E19D" stop-opacity="0" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_1904_1379"
          x1="-282.393"
          y1="-71.9926"
          x2="974.118"
          y2="1557.93"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#F4F2C4" stop-opacity="0.68" />
          <stop offset="1" stop-color="#FAD1CF" stop-opacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};
export default LightRegister;
