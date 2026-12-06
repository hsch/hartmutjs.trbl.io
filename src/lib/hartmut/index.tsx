/**
 * Local TypeScript port of the hartmut.js components, used to render the demos.
 *
 * The published package (github.com/hsch/hartmutjs) targets React 16 and
 * react-router 4, which cannot run on this site's React version. The demos
 * import from "@trbl.io/hartmut", which Vite and TypeScript resolve to this file.
 */
import {
  Children,
  Fragment,
  useEffect,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import clsx from "clsx";

import slides from "./slides.gif";
import "./hartmut.css";

type WithChildren = { children?: ReactNode };

export function NavBar({ children }: WithChildren) {
  const items = Children.toArray(children);
  return (
    <div id="navbar" className="navbar">
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && <span> &gt; </span>}
          {item}
        </Fragment>
      ))}
    </div>
  );
}

export function Footer({ children }: WithChildren) {
  return (
    <div id="footer" className="footer disclaimer">
      {children}
    </div>
  );
}

export function Title({ children }: WithChildren) {
  return <h1 className="title">{children}</h1>;
}

export function Panel({ children }: WithChildren) {
  return (
    <div className="panel">
      <div className="panel-slides">
        <img src={slides} alt="" />
      </div>
      <div className="panel-content">{children}</div>
    </div>
  );
}

export type LinkProps = WithChildren & {
  href?: string;
  title?: string;
  style?: CSSProperties;
};

export function Link({ href, title, style, children }: LinkProps) {
  if (!href) {
    return <>{children}</>;
  }

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
    e.preventDefault();
    if (/^https?:\/\//.test(href)) {
      window.location.href = href;
      return;
    }
    if (window.location.pathname === href) {
      return;
    }
    window.history.pushState({}, "", href);
  };

  return (
    <a href={href} title={title} style={style} onClick={onClick}>
      {children}
    </a>
  );
}

export type PhotoProps = WithChildren & {
  src: string;
  width: number | string;
  height: number | string;
  title?: string;
  href?: string;
};

function blankImage(width: number, height: number): string {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas.toDataURL();
}

function InternalPhoto({ src, width, height, title }: PhotoProps) {
  // Show a blank image of the final size until the real one has loaded.
  const [shown, setShown] = useState(() => blankImage(Number(width), Number(height)));
  const loading = shown !== src;

  useEffect(() => {
    const image = new Image();
    image.onload = () => setShown(src);
    image.src = src;
    return () => {
      image.onload = null;
    };
  }, [src]);

  return <img className={clsx("with-border", { loading })} src={shown} alt={title} />;
}

export function Photo(props: PhotoProps) {
  const { children, href, title } = props;
  const photo = (
    <Link href={href} title={title}>
      <InternalPhoto {...props} />
    </Link>
  );

  if (Children.count(children) === 0) {
    return photo;
  }
  return (
    <div className="album-link">
      {photo}
      {children}
    </div>
  );
}
