import { getTextAlign, getLevelHeading } from "../../utils/fonts";
import React from "react";

export const Heading = ({ textAlign, content, level = 2, textColor }) => {
  const Tag = `h${level}`;

  return (
    <Tag
      dangerouslySetInnerHTML={{ __html: content }}
      style={{ color: textColor }}
      className={`
        ${getTextAlign(textAlign)}
        ${getLevelHeading(level)}
        max-w-5xl mx-auto my-5  font-heading
      `}
    />
  );
};
