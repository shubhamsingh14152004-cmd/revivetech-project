import React from "react";

interface LogoProps {
  variant?: "horizontal" | "icon";
  className?: string;
  priority?: boolean;
}

export function Logo({ variant = "horizontal", className = "", priority = true }: LogoProps) {
  if (variant === "icon") {
    return (
      <picture className="inline-flex items-center">
        <source srcSet="/images/revora-icon-transparent.webp" type="image/webp" />
        <img
          src="/images/revora-icon-transparent.png"
          alt="Revora Logo"
          width={32}
          height={32}
          decoding="async"
          loading={priority ? "eager" : "lazy"}
          className={`h-8 w-8 object-contain ${className}`}
        />
      </picture>
    );
  }

  return (
    <picture className="inline-flex items-center">
      <source srcSet="/images/revora-logo-horizontal.webp" type="image/webp" />
      <img
        src="/images/revora-logo-horizontal.png"
        alt="Revora"
        width={140}
        height={32}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        className={`h-[32px] md:h-[36px] w-auto max-w-[160px] object-contain ${className}`}
        style={{ minWidth: "100px" }}
      />
    </picture>
  );
}
