import Link from "next/link";

export function ButtonLink({ destination, label }) {
  return (
    <Link href={destination}>
      <a className="bg-pink-600 hover:bg-pink-700 py-2 px-5 rounded-full ml-4 uppercase font-semibold text-white">
        {label}
      </a>
    </Link>
  );
}
