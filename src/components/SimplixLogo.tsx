import React, { useId } from "react";

interface SimplixLogoMarkProps {
  className?: string;
  variant?: "gradient" | "cobalt" | "ink" | "white";
}

export function SimplixLogoMark({
  className = "h-7 w-7",
  variant = "ink",
}: SimplixLogoMarkProps) {
  const gradId = useId();

  const fill =
    variant === "gradient"
      ? `url(#${gradId})`
      : variant === "cobalt"
        ? "#465CE8"
        : variant === "white"
          ? "#FFFFFF"
          : "#0B0E26";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {variant === "gradient" && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D8DFF" />
            <stop offset="55%" stopColor="#465CE8" />
            <stop offset="100%" stopColor="#3449D6" />
          </linearGradient>
        </defs>
      )}
      <g transform="translate(24, 24) rotate(-28) skewX(-18)">
        <rect x="-15" y="-11.5" width="30" height="10" rx="5" fill={fill} />
        <rect
          x="-15"
          y="1.5"
          width="30"
          height="10"
          rx="5"
          fill={fill}
          opacity={variant === "gradient" ? 0.92 : 1}
        />
      </g>
    </svg>
  );
}
