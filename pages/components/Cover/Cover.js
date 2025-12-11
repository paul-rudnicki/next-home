import Image from "next/image";

export const Cover = ({ children, background }) => {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-800 relative min-h-[400px]">
      <Image
        src={background}
        layout="fill"
        alt=""
        className="mix-blend-soft-light object-cover"
      />
      <div className="max-w-5xl max-auto z-10">{children}</div>
    </div>
  );
};
