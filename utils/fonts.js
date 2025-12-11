export const getTextAlign = (textAlign = "left") => {
  switch (textAlign) {
    case "center":
      return "text-center";
    case "left":
      return "text-left";
    case "right":
      return "text-right";
  }
};

export const getLevelHeading = (level = 1) => {
  const fontSizeMap = {
    1: "text-7xl",
    2: "text-5xl",
    3: "text-3xl",
    4: "text-2xl",
    5: "text-xl",
    6: "text-lg",
  };
  return fontSizeMap[level];
};
