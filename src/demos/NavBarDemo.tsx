import { NavBar, Link } from "@trbl.io/hartmut";

export default function NavBarDemo() {
  return (
    <NavBar>
      <Link href="/">My Site</Link>
      <Link href="/album">The Album</Link>
      <Link>The Photo</Link>
    </NavBar>
  );
}
