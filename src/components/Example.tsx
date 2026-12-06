import { useEffect, useState, type ComponentType, type CSSProperties } from "react";
import { NavigationProvider } from "@trbl.io/hartmut";
import { CodeBlock } from "./CodeBlock";

const PAGE_TITLE = "hartmut.js";

type ExampleProps = {
  id: string;
  title: string;
  description?: string;
  demo: ComponentType;
  source: string;
  previewStyle?: CSSProperties;
};

export function Example({ id, title, description, demo: Demo, source, previewStyle }: ExampleProps) {
  const [navigatedTo, setNavigatedTo] = useState<string>();

  // NavBar sets document.title to its breadcrumbs. Child effects run first,
  // so restoring the title here undoes that for this page.
  useEffect(() => {
    document.title = PAGE_TITLE;
  });

  return (
    <section className="example" id={id} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>
        <a href={`#${id}`}>{title}</a>
      </h3>
      {description && <p className="example-description">{description}</p>}
      <div className="example-card">
        {/* The package's styles apply inside an element with class "body". */}
        <div className="example-preview body" style={previewStyle}>
          {/* In-app links have no pages here: show where they would go instead. */}
          <NavigationProvider navigate={setNavigatedTo}>
            <Demo />
          </NavigationProvider>
          {navigatedTo && (
            <output className="example-navigation">
              Navigates to <code>{navigatedTo}</code>
            </output>
          )}
        </div>
        <CodeBlock code={source} language="tsx" />
      </div>
    </section>
  );
}
