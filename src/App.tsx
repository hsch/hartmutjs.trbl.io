import type { ComponentProps } from "react";
import { CodeBlock } from "./components/CodeBlock";
import { Example } from "./components/Example";

import NavBarDemo from "./demos/NavBarDemo";
import navBarSource from "./demos/NavBarDemo.tsx?raw";
import TitleDemo from "./demos/TitleDemo";
import titleSource from "./demos/TitleDemo.tsx?raw";
import PanelDemo from "./demos/PanelDemo";
import panelSource from "./demos/PanelDemo.tsx?raw";
import PhotoDemo from "./demos/PhotoDemo";
import photoSource from "./demos/PhotoDemo.tsx?raw";
import PhotoLinkDemo from "./demos/PhotoLinkDemo";
import photoLinkSource from "./demos/PhotoLinkDemo.tsx?raw";
import PhotoDescriptionDemo from "./demos/PhotoDescriptionDemo";
import photoDescriptionSource from "./demos/PhotoDescriptionDemo.tsx?raw";
import FooterDemo from "./demos/FooterDemo";
import footerSource from "./demos/FooterDemo.tsx?raw";

const REPO_URL = "https://github.com/hsch/hartmutjs";
const LICENSE_URL = "https://creativecommons.org/licenses/by-nc-sa/4.0/";
const STOPDESIGN_URL = "http://stopdesign.com/templates/photos/";

const examples: ComponentProps<typeof Example>[] = [
  {
    id: "navbar",
    title: "Navigation",
    description: "A breadcrumb bar for the top of the page. An item without href is the current page.",
    demo: NavBarDemo,
    source: navBarSource,
    previewStyle: { minHeight: 120 },
  },
  {
    id: "title",
    title: "Title",
    description: "The gallery's heading.",
    demo: TitleDemo,
    source: titleSource,
    previewStyle: { paddingBlock: 12 },
  },
  {
    id: "panel",
    title: "Panel",
    description: "A content area with the slide stack peeking out above it.",
    demo: PanelDemo,
    source: panelSource,
    previewStyle: { paddingInline: 24 },
  },
  {
    id: "photo",
    title: "Photo",
    description: "A framed photo. A blank image of the same size holds its place while it loads.",
    demo: PhotoDemo,
    source: photoSource,
    previewStyle: { padding: 24 },
  },
  {
    id: "photo-link",
    title: "Photo with link",
    demo: PhotoLinkDemo,
    source: photoLinkSource,
    previewStyle: { padding: 24 },
  },
  {
    id: "photo-description",
    title: "Photo with link and description",
    description: "Children are shown below the photo, one line each, truncated to its width.",
    demo: PhotoDescriptionDemo,
    source: photoDescriptionSource,
    previewStyle: { padding: 24 },
  },
  {
    id: "footer",
    title: "Footer",
    demo: FooterDemo,
    source: footerSource,
  },
];

const NPM_URL = "https://www.npmjs.com/package/@trbl.io/hartmut";

const installSnippet = "npm install @trbl.io/hartmut";

const usageSnippet = `import { NavBar, Link, Title } from "@trbl.io/hartmut";
import "@trbl.io/hartmut/hartmut.css";

export function Page() {
  return (
    <div className="body">
      <NavBar>
        <Link href="/">My Site</Link>
        <Link>The Album</Link>
      </NavBar>
      <Title>The Album</Title>
    </div>
  );
}`;

const routerSnippet = `import { useNavigate } from "react-router";
import { NavigationProvider } from "@trbl.io/hartmut";

function App() {
  const navigate = useNavigate();
  return (
    <NavigationProvider navigate={navigate}>
      ...
    </NavigationProvider>
  );
}`;

export function App() {
  return (
    <>
      <header className="site-header">
        <div className="container site-header-inner">
          <a className="brand" href="#top">
            hartmut<span>.js</span>
          </a>
          <nav aria-label="Main">
            <a href="#getting-started">Getting started</a>
            <a href="#components">Components</a>
            <a href={REPO_URL}>GitHub</a>
          </nav>
        </div>
      </header>

      <main className="container" id="top">
        <section className="hero">
          <h1>hartmut.js</h1>
          <p className="lead">
            The React components behind the design and layouts of{" "}
            <a href="https://www.hartmutschnepel.de/">www.hartmutschnepel.de</a>, based on the{" "}
            <a href={STOPDESIGN_URL}>Photo Gallery Templates</a> by Douglas Bowman of Stopdesign.
          </p>
          <div className="notice" role="note">
            <strong>Work in progress.</strong> hartmut.js keeps changing to fit our own needs and may
            change its designs at any time. It is not (yet) a general-purpose library.
          </div>
        </section>

        <section id="getting-started">
          <h2>Getting started</h2>
          <p>
            Install <a href={NPM_URL}>@trbl.io/hartmut</a> from npm:
          </p>
          <CodeBlock code={installSnippet} language="bash" />
          <p>
            It needs React 16.14 or later and a bundler that handles CSS and image imports, such
            as Vite. The components are styled inside an element with the class{" "}
            <code>body</code>, and <code>hartmut.css</code> sets up the base theme:
          </p>
          <CodeBlock code={usageSnippet} language="tsx" />

          <h3>Navigation</h3>
          <p>
            <code>Link</code> and the arrow-key navigation in <code>PhotoView</code> do a full
            page load by default. To navigate client-side instead, pass your router's navigate
            function to <code>NavigationProvider</code>, for example with React Router:
          </p>
          <CodeBlock code={routerSnippet} language="tsx" />

          <p className="version-note">
            Every demo on this page runs on <code>@trbl.io/hartmut@{__HARTMUT_VERSION__}</code>{" "}
            from npm. hartmut.js is available under a <a href={LICENSE_URL}>CC BY-NC-SA</a>{" "}
            license; the source is on <a href={REPO_URL}>GitHub</a>.
          </p>
        </section>

        <section id="components">
          <h2>Components</h2>
          {examples.map((example) => (
            <Example key={example.id} {...example} />
          ))}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          Built with ❤ in Munich · <a href={REPO_URL}>GitHub</a> ·{" "}
          <a href={LICENSE_URL}>CC BY-NC-SA 4.0</a>
        </div>
      </footer>
    </>
  );
}
