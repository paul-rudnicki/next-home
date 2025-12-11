import client from "client";
import { gql } from "@apollo/client";

const handler = async (req, res) => {
  try {
    const filters = JSON.parse(req.body);
    // console.log("FILTERS", filters);

    const offset = ((filters.page || 1) - 1) * 3;
    // console.log("OFFSET", offset);

    let hasParkingFilter = ``;
    let petFriendlyFilter = ``;
    let minPriceFilter = ``;
    let maxPriceFilter = ``;

    if (filters.hasParking) {
      hasParkingFilter = `{key: "has_parking", value: "1", compare: EQUAL_TO}`;
    }
    if (filters.petFriendly) {
      petFriendlyFilter = `{key: "pet_friendly", value: "1", compare: EQUAL_TO}`;
    }
    if (filters.minPrice) {
      minPriceFilter = `{key: "price", value: "${filters.minPrice}", compare: GREATER_THAN_OR_EQUAL_TO, type: DECIMAL}`;
    }
    if (filters.maxPrice) {
      maxPriceFilter = `{key: "price", value: "${filters.maxPrice}", compare: LESS_THAN_OR_EQUAL_TO, type: DECIMAL}`;
    }

    const { data } = await client.query({
      query: gql`
        query PropertiesQuery {
          properties(
            where: {
              offsetPagination: { offset: ${offset}, size: 3 },
              metaQuery: {
                relation: AND
                metaArray: [
                  ${hasParkingFilter}
                  ${petFriendlyFilter}
                  ${minPriceFilter}
                  ${maxPriceFilter}
                ]
              }
            }
          ) {
            pageInfo {
              offsetPagination {
                total
                hasMore
                hasPrevious
              }
            }
            nodes {
              uri
              title
              id
              propertyFeatures {
                bathrooms
                bedrooms
                hasParking
                petFriendly
                price
              }
              slug
              featuredImage {
                node {
                  title
                  sourceUrl
                }
              }
            }
          }
        }
      `,
    });

    return res.status(200).json({
      properties: data.properties.nodes,
      totalResults: data.properties.pageInfo.offsetPagination.total,
    });
  } catch (error) {
    console.error(error);
  }
};

export default handler;
