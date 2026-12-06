import type { ComponentType, CSSProperties } from "react";
import { CodeBlock } from "./CodeBlock";

type ExampleProps = {
  id: string;
  title: string;
  description?: string;
  demo: ComponentType;
  source: string;
  previewStyle?: CSSProperties;
};

export function Example({ id, title, description, demo: Demo, source, previewStyle }: ExampleProps) {
  return (
    <section className="example" id={id} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`}>
        <a href={`#${id}`}>{title}</a>
      </h3>
      {description && <p className="example-description">{description}</p>}
      <div className="example-card">
        <div className="example-preview hartmut" style={previewStyle}>
          <Demo />
        </div>
        <CodeBlock code={source} language="tsx" />
      </div>
    </section>
  );
}
