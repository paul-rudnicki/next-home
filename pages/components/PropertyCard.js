import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDog,
  faCar,
  faBed,
  faBathtub,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";
import numeral from "numeral";

export default function PropertyCard({ property }) {
  return (
    <Link href={`/property/${property.slug}`}>
      <a className="border-2 border-slate-300 p-5 block hover:border-pink-600 hover:bg-slate-50 transition duration-300">
        <div className="flex w-full">
          <Image
            src={property.featuredImage.node.sourceUrl}
            alt={property.featuredImage.node.title}
            width="300px"
            height="200px"
            objectFit={"cover"}
          />
        </div>
        <div className="mt-3 text-lg font-bold">{property.title}</div>
        <div className="mt-3 text-lg font-bold">
          {numeral(property.propertyFeatures.price).format("0 0")} zl
        </div>
        <div className="flex justify-between text-sm mt-3">
          <div>
            <FontAwesomeIcon icon={faBathtub} />
            <span className="ml-2">
              {property.propertyFeatures.bathrooms} bathrooms
            </span>
          </div>
          <div>
            <FontAwesomeIcon icon={faBed} />
            <span className="ml-2">
              {property.propertyFeatures.bedrooms} bedrooms
            </span>
          </div>
        </div>
        <div className="flex justify-between text-sm mt-3">
          {!!property.propertyFeatures.petFriendly && (
            <div>
              <FontAwesomeIcon icon={faDog} /> pet friendly
            </div>
          )}
          {!!property.propertyFeatures.hasParking && (
            <div>
              <FontAwesomeIcon icon={faCar} /> parking available
            </div>
          )}
        </div>
      </a>
    </Link>
  );
}
