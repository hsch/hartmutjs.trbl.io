import { Photo } from "@trbl.io/hartmut";
import dusk from "./images/dusk.svg";

export default function PhotoDemo() {
  return (
    <Photo
      src={dusk}
      width={320}
      height={200}
      title="Dusk over the hills"
    />
  );
}
