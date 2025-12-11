import client from "client";
import { gql } from "@apollo/client";
import { cleanAndTransformBlocks } from "utils/cleanAndTransformBlocks";
import { BlockRenderer } from "./components/BlockRenderer";
import { getPageStaticProps } from "utils/getPageStaticProps";
import { MainContent } from "./components/MainContent";

export default MainContent;

export const getStaticProps = getPageStaticProps;

export async function getStaticPaths(props) {
  console.log("PROPS", props);
  const { data } = await client.query({
    query: gql`
      query AllPagesQuery {
        pages {
          nodes {
            uri
            title
          }
        }
        properties {
          nodes {
            uri
            title
          }
        }
      }
    `,
  });

  return {
    paths: [...data.pages.nodes, ...data.properties.nodes]
      .filter((page) => page.uri !== "/")
      .map((page) => ({
        params: {
          slug: page.uri.substring(1, page.uri.length - 1).split("/"), //  zaczyna od 1 a konczy na przedostatnim elemencie stringa a nastpnie dzieli ten string na tablice przy pomocy zanaku /
          // slug: page.uri.split("/").slice(2), //  dzieli string na tabliczy przy pomocy zanaku / a nastepnie zwraca tablice od 2 elementu czyli pomija dwa pierwszse bo iterowania od 0
        },
      })),
    fallback: "blocking",
  };
}
