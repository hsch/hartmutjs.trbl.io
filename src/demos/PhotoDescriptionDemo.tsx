import { Photo, Link } from "@trbl.io/hartmut";

export default function PhotoDescriptionDemo() {
  return (
    <div style={{ width: 240 }}>
      <Photo
        src="https://placehold.co/240x100/png"
        width={240}
        height={100}
        title="Placeholder by placehold.co"
        href="https://placehold.co"
      >
        <div>
          <Link href="https://placehold.co">Placeholder by placehold.co</Link>
        </div>
        <div>
          Lorem ipsum dolor sit amet consectetur adipiscing elit, pharetra scelerisque nascetur
          tempor praesent sagittis tortor.
        </div>
        <div>
          Hac rhoncus nulla nibh sociis cubilia magnis cursus condimentum facilisis tincidunt
          lectus, sollicitudin maecenas malesuada nisi scelerisque imperdiet.
        </div>
      </Photo>
    </div>
  );
}
