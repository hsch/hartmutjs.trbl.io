import { Photo } from "@trbl.io/hartmut";

export default function PhotoDemo() {
  return (
    <Photo
      src="https://placehold.co/320x200/png"
      width={320}
      height={200}
      title="Placeholder by placehold.co"
    />
  );
}
