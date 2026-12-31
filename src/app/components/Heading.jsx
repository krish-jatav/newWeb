"use client";

import React from "react";
import { Sparkles } from "lucide-react";

const Heading = ({
  headingText,
  secondLine,
  eyebrow,
  subtitle,
  tag: Tag = "h2",
  align = "center",
  color = "default",
  underline = true,
  underlineColor = "#000",
  size = "default",
  className = "",
}) => {
  const isLight = color === "light";

  const alignment = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  const headingSize = {
    sm: "text-xl sm:text-2xl",
    default: "text-2xl sm:text-3xl md:text-4xl",
    lg: "text-3xl sm:text-4xl md:text-5xl",
    xl: "text-4xl sm:text-5xl md:text-6xl",
  };

  return (
    <div
      className={`flex flex-col ${alignment[align] || alignment.center} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 backdrop-blur-sm ${
            isLight
              ? "border-white/15 bg-white/[0.04]"
              : "border-black/10 bg-black/[0.03]"
          }`}
        >
          <Sparkles
            size={13}
            className={isLight ? "text-white" : "text-[#202020]"}
          />

          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
              isLight ? "text-white/70" : "text-[#202020]/70"
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <Tag
        className={`${headingSize[size] || headingSize.default} font-semibold leading-tight tracking-[-0.045em] ${
          isLight ? "text-white" : "text-[#202020]"
        }`}
      >
        {headingText}

        {secondLine && (
          <span
            className={`block ${
              isLight ? "text-white/50" : "text-[#202020]/50"
            }`}
          >
            {secondLine}
          </span>
        )}
      </Tag>

      {underline && (
        <span
          className="mt-4 h-[4px] w-48 rounded-full"
          style={{ backgroundColor: underlineColor }}
        />
      )}

      {subtitle && (
        <p
          className={`mx-auto mt-6 max-w-2xl text-sm leading-8 md:text-base ${
            isLight ? "text-white/50" : "text-[#77716D]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default Heading;