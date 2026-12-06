import { Photo } from "@trbl.io/hartmut";
import meadow from "./images/meadow.svg";

export default function PhotoLinkDemo() {
  return (
    <Photo
      src={meadow}
      width={100}
      height={100}
      title="Meadow"
      href="/album/meadow"
    />
  );
}
