import { Photo } from "@trbl.io/hartmut";

export default function PhotoLinkDemo() {
  return (
    <Photo
      src="https://placehold.co/100x100/png"
      width={100}
      height={100}
      title="Placeholder by placehold.co"
      href="https://placehold.co"
    />
  );
}
