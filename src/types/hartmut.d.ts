// @trbl.io/hartmut ships no type declarations; these follow its published dist/ code.
// The view components the site doesn't demo yet are typed loosely.

declare module "@trbl.io/hartmut" {
  import type { ComponentType, CSSProperties, ReactNode } from "react";

  type WithChildren = { children?: ReactNode };

  export function NavigationProvider(props: WithChildren & { navigate: (href: string) => void }): ReactNode;

  export function Link(
    props: WithChildren & { href?: string; title?: string; style?: CSSProperties },
  ): ReactNode;

  export function NavBar(props: WithChildren): ReactNode;
  export function Title(props: WithChildren): ReactNode;
  export function Panel(props: WithChildren): ReactNode;
  export function Footer(props: WithChildren): ReactNode;

  export function Photo(
    props: WithChildren & {
      src: string;
      width: number;
      height: number;
      title?: string;
      href?: string;
    },
  ): ReactNode;

  /* eslint-disable @typescript-eslint/no-explicit-any */
  export const Gallery: ComponentType<any>;
  export const AlbumView: ComponentType<any>;
  export const PhotoView: ComponentType<any> & { Previous: ComponentType<any>; Next: ComponentType<any> };
  export const SimpleView: ComponentType<any>;
}

declare module "@trbl.io/hartmut/*.css";

declare const __HARTMUT_VERSION__: string;
