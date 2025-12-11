export function CtaButton({ destination, label, align = "left" }) {
  const alignMap = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div className={alignMap[align]}>
      <a
        href={destination}
        className="bg-pink-600 inline-block mt-4 hover:bg-pink-700 py-2 px-5 rounded-full uppercase font-semibold text-white"
      >
        {label}
      </a>
    </div>
  );
}
