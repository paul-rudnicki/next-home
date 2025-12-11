import Image from "next/image";

export function BlockImage({ src, alt, width, height }) {
  return <Image src={src} alt={alt} width={width} height={height} />;
}
