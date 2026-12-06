import { Photo, Link } from "@trbl.io/hartmut";
import coast from "./images/coast.svg";

export default function PhotoDescriptionDemo() {
  return (
    <div style={{ width: 240 }}>
      <Photo
        src={coast}
        width={240}
        height={100}
        title="The Coast"
        href="/album/coast"
      >
        <div>
          <Link href="/album/coast">The Coast</Link>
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
