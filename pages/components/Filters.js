import Input from "./Input";
import { useEffect, useState } from "react";
import queryString from "query-string";

export default function Filters({ onSearch }) {
  const [hasParking, setHasParking] = useState(false);
  const [petFriendly, setPetFriendly] = useState(false);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);

  const handleSearch = () => {
    onSearch({
      hasParking: hasParking,
      petFriendly,
      minPrice,
      maxPrice,
    });
  };

  useEffect(() => {
    const {
      petFriendly: petFriendlyInitial,
      hasParking: hasParkingInitial,
      minPrice: minPriceInitial,
      maxPrice: maxPriceInitial,
    } = queryString.parse(window.location.search);

    setPetFriendly(petFriendlyInitial === "true");
    setHasParking(hasParkingInitial === "true");
    setMinPrice(minPriceInitial ? parseInt(minPriceInitial) : "");
    setMaxPrice(maxPriceInitial ? parseInt(maxPriceInitial) : "");
  }, []);

  return (
    <div className="max-w-5xl mx-auto border my-5 flex gap-5 border-slate-300 rounded-md p-4 items-center">
      <div className="flex-1">
        <div>
          <label htmlFor="has-parking" className="coursor-pointer">
            <Input
              type="checkbox"
              id="has-parking"
              checked={hasParking}
              onChange={() => setHasParking((value) => !value)}
            />
            <span className="pl-2">has parking</span>
          </label>
        </div>
        <div>
          <label htmlFor="pet-friendly" className="coursor-pointer">
            <Input
              type="checkbox"
              id="pet-friendly"
              checked={petFriendly}
              onChange={() => setPetFriendly((value) => !value)}
            />
            <span className="pl-2">pet friendly</span>
          </label>
        </div>
      </div>
      <div className="flex-1 flex flex-col">
        <span>Min price</span>
        <Input
          type="number"
          className="border"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
      </div>
      <div className="flex-1 flex flex-col">
        <span>Max price</span>
        <Input
          type="number"
          className="border"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
      <div>
        <div
          onClick={handleSearch}
          className="bg-pink-600 hover:bg-pink-700 py-2 px-5 rounded-md ml-4 cursor-pointer uppercase font-semibold text-white"
        >
          Search
        </div>
      </div>
    </div>
  );
}
