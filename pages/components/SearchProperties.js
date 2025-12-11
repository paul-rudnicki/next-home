import { useEffect, useState } from "react";
import ResultsProperties from "./ResultsProperties";
import Pagination from "./Pagination";
import { useRouter } from "next/router";
import queryString from "query-string";
import Filters from "./Filters";

export function SearchProperties() {
  const [properties, setProperties] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const postsPerPage = 3;
  const router = useRouter();

  const handleSearch = async ({
    hasParking,
    petFriendly,
    minPrice,
    maxPrice,
  }) => {
    console.log("FILTERS", hasParking, petFriendly, minPrice, maxPrice);
    // update our browser url
    await router.push(
      `${router.query.slug.join(
        "/"
      )}?page=1&hasParking=${!!hasParking}&petFriendly=${!!petFriendly}&minPrice=${minPrice}&maxPrice=${maxPrice}`,
      null,
      {
        shallow: true,
      }
    );
    search();
    // search
  };

  const search = async () => {
    const { page, hasParking, petFriendly, minPrice, maxPrice } =
      queryString.parse(window.location.search); // pobiera wszystkie parametry z url i zwraca obiekt np {page: 1} lub {count: 2}
    // console.log("PAGE", page);

    const filters = {};

    if (minPrice) {
      filters.minPrice = parseInt(minPrice);
    }
    if (maxPrice) {
      filters.maxPrice = parseInt(maxPrice);
    }
    if (hasParking === "true") {
      filters.hasParking = true;
    }
    if (petFriendly === "true") {
      filters.petFriendly = true;
    }

    const response = await fetch("/api/searchProperties", {
      method: "POST",
      body: JSON.stringify({
        page: page ? parseInt(page) : 1,
        ...filters,
      }),
    });
    const data = await response.json();
    console.log("DATA SEARCH", data);
    setProperties(data.properties);
    setTotalResults(data.totalResults);
  };

  const handlePageClick = async (pageNumber) => {
    console.log("ROUTER", router);

    const { petFriendly, hasParking, minPrice, maxPrice } = queryString.parse(
      window.location.search
    );

    await router.push(
      `${router.query.slug.join("/")}?page=${pageNumber}&hasParking=${
        hasParking === "true"
      }&petFriendly=${
        petFriendly === "true"
      }&minPrice=${minPrice}&maxPrice=${maxPrice}`,
      null,
      {
        shallow: true,
      }
    );
    search();
  };

  useEffect(() => {
    search();
  }, []);
  return (
    <>
      <Filters onSearch={handleSearch} />
      <ResultsProperties properties={properties} />;
      <Pagination
        onPageClick={handlePageClick}
        totalPages={Math.ceil(totalResults / postsPerPage)}
      />
    </>
  );
}
