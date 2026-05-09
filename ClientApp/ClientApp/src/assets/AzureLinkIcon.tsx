import React from "react";

const AzureLinkIcon = () => {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_link_icon)">
        <g filter="url(#filter0_d_link_icon)">
          <path
            d="M16.2 3.40002C23.2693 3.40002 29 9.13077 29 16.2C29 23.2692 23.2692 29 16.2 29C9.13077 29 3.40002 23.2692 3.40002 16.2C3.40002 9.13077 9.13077 3.40002 16.2 3.40002Z"
            fill="#0078D7"
          />
          <path
            d="M16.2002 29.5C8.85487 29.5 2.90049 23.5455 2.90039 16.2002C2.90039 8.85481 8.85482 2.90039 16.2002 2.90039C23.5455 2.90049 29.5 8.85488 29.5 16.2002C29.4999 23.5454 23.5454 29.4999 16.2002 29.5Z"
            stroke="white"
          />
        </g>
        <path
          d="M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"
          fill="white"
          transform="translate(10.2, 10.2) scale(0.5)"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_link_icon"
          x="-0.799974"
          y="-0.799974"
          width="34"
          height="34"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="1.6" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.4 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow"
            result="shape"
          />
        </filter>
        <clipPath id="clip0_link_icon">
          <path
            d="M32 28.8C32 30.5673 30.5673 32 28.8 32L3.20002 32C1.43271 32 2.30134e-05 30.5673 2.31679e-05 28.8L2.5406e-05 3.20002C2.55605e-05 1.43271 1.43271 2.02159e-05 3.20002 2.03704e-05L28.8 2.26084e-05C30.5673 2.27629e-05 32 1.43271 32 3.20002L32 28.8Z"
            fill="white"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default AzureLinkIcon;

