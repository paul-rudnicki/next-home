import { themes } from "utils/themes";
import { Cover } from "../Cover/Cover";
import { Heading } from "../Heading";
import Paragraph from "../Paragraph";
import { CtaButton } from "../CtaButton";
import { Columns } from "../Columns";
import { Column } from "../Column";
import { BlockImage } from "../Image";
import { SearchProperties } from "../SearchProperties";
import FormSpreeForm from "../FromspreeForm";
import PropertyFeature from "../PropertyFeature";
import Gallery from "../Gallery";
import TickItem from "../TickItem";

export const BlockRenderer = ({ blocks }) => {
  return blocks.map((block) => {
    switch (block.name) {
      case "acf/property-feature":
        console.log("PROPERTY FEATEURE", block);
        return <PropertyFeature key={block.id} attributes={block.attributes} />;

      case "acf/formspree":
        return (
          <FormSpreeForm
            key={block.id}
            formId={block.attributes.data.form_id}
          />
        );

      case "core/paragraph":
        return (
          <Paragraph
            key={block.id}
            textAlign={block.attributes.textAlign}
            content={block.attributes.content}
            textColor={
              themes[block.attributes.textColor] ||
              block.attributes.style?.color?.text
            }
          />
        );
      case "core/heading":
      case "core/post-title":
        console.log("HEADING", block);
        return (
          <Heading
            key={block.id}
            textAlign={block.attributes.textAlign}
            content={block.attributes.content}
            level={block.attributes.level}
            textColor={
              themes[block.attributes.textColor] ||
              block.attributes.style?.color?.text
            }
          />
        );
      case "core/group":
        return <BlockRenderer key={block.id} blocks={block.innerBlocks} />;
      case "core/post-content":
        return <BlockRenderer key={block.id} blocks={block.innerBlocks} />;
      case "core/cover":
        return (
          <Cover key={block.id} background={block.attributes.url}>
            <BlockRenderer blocks={block.innerBlocks} />
          </Cover>
        );
      case "acf/cta-button":
        console.log("CTA BUTTON", block);
        return (
          <CtaButton
            key={block.id}
            destination={block.attributes.data.destination}
            label={block.attributes.data.label}
            align={block.attributes.data.align}
          />
        );
      case "core/columns":
        console.log("COLUMNS", block);
        return (
          <Columns
            key={block.id}
            isStackedOnMobile={block.attributes.isStackedOnMobile}
            backgroundColor={
              themes[block.attributes.backgroundColor] ||
              block.attributes.style?.color?.background
            }
            textColor={
              themes[block.attributes.textColor] ||
              block.attributes.style?.color?.text
            }
          >
            <BlockRenderer blocks={block.innerBlocks} />
          </Columns>
        );

      case "core/block":
        console.log("BlOCK", block);
        return <BlockRenderer key={block.id} blocks={block.innerBlocks} />;

      case "core/group":
        console.log("GROUP", block);
        return <BlockRenderer key={block.id} blocks={block.innerBlocks} />;

      case "core/column":
        console.log("COLUMN", block);
        return (
          <Column
            key={block.id}
            width={block.attributes?.width}
            backgroundColor={
              themes[block.attributes?.backgroundColor] ||
              block.attributes?.style?.color?.background
            }
            textColor={
              themes[block.attributes?.textColor] ||
              block.attributes?.style?.color?.text
            }
          >
            <BlockRenderer blocks={block.innerBlocks} />
          </Column>
        );

      case "acf/search-properties":
        return <SearchProperties key={block.id} />;

      case "core/gallery":
        console.log("GALLERY", block);
        return (
          <Gallery
            key={block.id}
            items={block.innerBlocks}
            columns={block.attributes.columns || 3}
            imageCrop={block.attributes.imageCrop}
          />
        );

      case "acf/tick-item":
        console.log("TICK ITEM", block);
        return (
          <TickItem key={block.id}>
            <BlockRenderer blocks={block.innerBlocks} />
          </TickItem>
        );
      case "core/image":
        console.log("IMAGE", block);
        return (
          <BlockImage
            key={block.id}
            src={block.attributes.url}
            alt={block.attributes.alt}
            width={block.attributes.width}
            height={block.attributes.height}
          />
        );
      default:
        console.log("UNKNOWN", block);
        return null;
    }
  });
};
