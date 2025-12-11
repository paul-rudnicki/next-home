import { gql } from "@apollo/client";
import client from "client";
import { cleanAndTransformBlocks } from "./cleanAndTransformBlocks";
import { mapMainMenuItems } from "./mapMainMenuItems";

export const getPageStaticProps = async (context) => {
  const uri = context.params?.slug ? context.params.slug.join("/") + "/" : "/";

  const { data } = await client.query({
    query: gql`
      query PageQuery($uri: String!) {
        nodeByUri(uri: $uri) {
          ... on Page {
            id
            blocks(postTemplate: false)
            title
            seo {
              title
              metaDesc
            }
          }
          ... on Property {
            id
            blocks(postTemplate: false)
            title
            seo {
              title
              metaDesc
            }
          }
        }
        mainMenu {
          mainMenu {
            callToActionButton {
              label
              destination {
                ... on Page {
                  id
                  uri
                }
              }
            }
            menuItems {
              menuItem {
                destination {
                  ... on Page {
                    id
                    uri
                  }
                }
                label
              }
              items {
                destination {
                  ... on Page {
                    id
                    uri
                  }
                }
                label
              }
            }
          }
        }
      }
    `,
    variables: {
      uri: uri,
    },
  });
  return {
    props: {
      seo: data.nodeByUri?.seo,
      title: data.nodeByUri?.title,
      blocks: cleanAndTransformBlocks(data.nodeByUri?.blocks),
      mainMenu: mapMainMenuItems(data.mainMenu.mainMenu.menuItems),
      callToActionButton: data.mainMenu.mainMenu.callToActionButton,
    },
  };
};
