import { getTextAlign } from "utils/fonts";
import { relativeToAbsoluteUrls } from "utils/relativeToAbsoluteUrls";
export default function Paragraph({ textAlign, content, textColor }) {
  return (
    <p
      style={{ color: textColor }}
      className={` ${getTextAlign(
        textAlign
      )} mx-auto max-w-5xl my-3  p>a:font-bold`}
      dangerouslySetInnerHTML={{ __html: relativeToAbsoluteUrls(content) }}
    />
  );
}
