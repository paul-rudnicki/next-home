import { faBathtub, faBed, faCar, faDog } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function PropertyFeature({attributes}) {
    const {price, bathrooms, bedrooms, has_parking, pet_friendly} = attributes;
    return (
        <div className="max-w-lg mx-auto bg-slate-300/80 text-slate-900 px-5 py-10">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <FontAwesomeIcon icon={faBathtub} /> {bathrooms} bathrooms
                </div>
                <div>
                    <FontAwesomeIcon icon={faBed} /> {bedrooms} bedrooms
                </div>
                <div>
                    {pet_friendly &&
                        <>
                            <FontAwesomeIcon icon={faDog} /> {pet_friendly} pet friendly
                        </>
                    }
                </div>
                <div>
                    {has_parking &&
                        <>
                            <FontAwesomeIcon icon={faCar} /> {has_parking} parking
                        </>
                    }
                </div>
            </div>
            <div className="mt-5 text-2xl font-bold text-center">{price} pln</div>
        </div>
    )
}
