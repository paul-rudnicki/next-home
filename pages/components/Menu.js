import Link from "next/link";
import { FaHeart, FaHouseUser } from "react-icons/fa";
import { ButtonLink } from "./ButtonLink";

export function Menu(props) {
  console.log("PROPS MENU", props);
  return (
    <div className="bg-slate-800 text-white px-5 h-[64px] sticky top-0 z-20 flex items-center">
      <div className="py-4 pl-5 text-pink-600 flex items-center">
        <FaHouseUser size={24} />
        <FaHeart size={24} />
      </div>
      <div className="flex flex-1 justify-end h-full items-center">
        <ul className="flex h-full items-center">
          {props.mainMenu &&
            props.mainMenu.map((item) => (
              <li
                key={item.id}
                className="relative group h-full flex items-center"
              >
                <Link href={item.uri}>
                  <a className="h-full flex items-center px-3 hover:bg-slate-700 ">
                    {item.label}
                  </a>
                </Link>
                {item.items.length > 0 && (
                  <ul className="group-hover:block hidden bg-slate-800 text-right absolute right-0 top-full -mt-3">
                    {item.items.map((subItem) => (
                      <li key={subItem.id}>
                        <Link href={subItem.uri}>
                          <a className="block p-5 hover:bg-slate-700 whitespace-nowrap">
                            {subItem.label}
                          </a>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
        </ul>
        <ButtonLink
          destination={props.callToActionButton?.destination.uri}
          label={props.callToActionButton?.label}
        />
      </div>
    </div>
  );
}
