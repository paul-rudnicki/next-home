import { Menu } from "./Menu";
import { BlockRenderer } from "./BlockRenderer";
import Head from "next/head";

export const MainContent = (props) => {
  console.log("PAGE PROPS", props);
  return (
    <div className="font-body">
      <Head>
        <title>{props.seo.title}</title>
        <meta name="description" content={props.seo.metaDesc} />
      </Head>
      <Menu
        mainMenu={props.mainMenu}
        callToActionButton={props.callToActionButton}
      />
      <BlockRenderer blocks={props.blocks} />
    </div>
  );
};
