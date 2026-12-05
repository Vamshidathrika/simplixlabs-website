import React from "react";
import Image from "next/image";

interface SimplixLogoMarkProps {
  className?: string;
  variant?: "gradient" | "cobalt" | "ink" | "white";
}

export function SimplixLogoMark({
  className = "h-7 w-7",
  variant = "ink",
}: SimplixLogoMarkProps) {
  return (
    <Image
      src="/images/logo-mark.png"
      alt=""
      width={64}
      height={64}
      aria-hidden="true"
      className={`object-contain ${
        variant === "white" ? "brightness-0 invert" : "mix-blend-multiply"
      } ${className}`}
    />
  );
}
