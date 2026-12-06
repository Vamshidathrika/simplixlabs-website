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
  if (variant === "gradient") {
    return (
      <span
        aria-hidden="true"
        className={`inline-block shrink-0 ${className}`}
        style={{
          background:
            "linear-gradient(135deg, #6D8DFF 0%, #465CE8 55%, #3449D6 100%)",
          WebkitMaskImage: "url('/images/logo-mark.png')",
          maskImage: "url('/images/logo-mark.png')",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
      />
    );
  }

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
