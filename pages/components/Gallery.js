import Image from "next/image";

export default function Gallery({ columns, imageCrop, items }) {
    const imageWidth = 100 / columns;
    return <div className={`flex flex-cols-${columns} flex-wrap max-w-5xl mx-auto`}>
        {items.map((item) => (
            <div key={item.id} style={{ width: `${imageWidth}%` }} className="p-5 flex-grow">
                <Image
                    src={item.attributes.url}
                    height={item.attributes.height}
                    width={item.attributes.width}
                    objectFit='cover'
                    alt={item.attributes.alt}
                />
            </div>
        ))}
    </div>;
}
