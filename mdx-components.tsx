import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-12 mb-4 font-heading text-2xl font-semibold tracking-tight text-foreground first:mt-0"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mt-8 mb-3 font-heading text-xl font-semibold tracking-tight text-foreground"
      {...props}
    />
  ),
  p: (props) => <p className="mb-5 leading-[1.85] text-foreground/90" {...props} />,
  em: (props) => <em className="italic text-foreground" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-8 border-l-2 border-primary/40 pl-5 font-heading text-lg italic text-foreground/80"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-border/70" />,
  ul: (props) => <ul className="mb-5 list-disc space-y-2 pl-5 text-foreground/90" {...props} />,
  ol: (props) => <ol className="mb-5 list-decimal space-y-2 pl-5 text-foreground/90" {...props} />,
  a: (props) => (
    <a className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary" {...props} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
