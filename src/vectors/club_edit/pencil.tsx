import type { FC } from "react";
const Pencil: FC<{ className?: string }> = ({ className }) => {
  return (
    <svg
      width="19"
      height="18"
      viewBox="0 0 19 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12.9061 3.22643C13.6481 2.52348 14.8511 2.52348 15.5931 3.22643C16.3351 3.92937 16.3351 5.06907 15.5931 5.77201L14.8399 6.48561L12.1529 3.94003L12.9061 3.22643Z"
        fill="#354FB0"
      />
      <path
        d="M10.8094 5.21282L2.84961 12.7536V15.2992H5.53661L13.4964 7.75841L10.8094 5.21282Z"
        fill="#354FB0"
      />
    </svg>
  );
};
export default Pencil;
