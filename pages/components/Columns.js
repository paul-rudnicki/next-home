import { themes } from "utils/themes";
export function Columns({ isStackedOnMobile = false, children, backgroundColor, textColor }) {

  const textColorStyle = textColor ? { color: textColor } : null;
  const backgroundColorStyle = backgroundColor ? { backgroundColor } : null;

  return (
    <div className={`my-10`} style={{ ...textColorStyle, ...backgroundColorStyle }}>
      <div
        className={`max-w-5xl mx-auto block md:flex ${
          isStackedOnMobile ? "flex-row" : "flex-col"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
