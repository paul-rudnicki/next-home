import Pagination from "./Pagination";
import PropertyCard from "./PropertyCard";

const ResultsProperties = ({ properties }) => {
  console.log("PROPERTIES", properties);
  return (
    <>
      <div className="max-w-5xl mx-auto grid grid-cols-3 gap-5 mb-10">
        {properties &&
          properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
      </div>
    </>
  );
};

export default ResultsProperties;
