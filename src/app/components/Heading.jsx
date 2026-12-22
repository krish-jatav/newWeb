
"use client";

import React from "react";

const Heading = ({
  headingText,
  tag: Tag = "h2",
  align = "center",
  color = "default",
  underline = true,
  className = "",
}) => {
  const textColor =
    color === "light" ? "text-white" : "text-[#202020]";

  const alignment =
    align === "left"
      ? "text-left"
      : "text-center";

  return (
    <div
      className={`relative inline-flex flex-col ${alignment} ${
        align === "center" ? "items-center" : "items-start"
      } ${className}`}
    >
      <Tag
        className={`text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-2xl md:text-3xl ${textColor}`}
      >
        {headingText}
      </Tag>

      {underline && (
        <span className="mt-3 h-[4px] w-16 rounded-full bg-[#F16B50]" />
      )}
    </div>
  );
};

export default Heading;