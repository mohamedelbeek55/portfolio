/**
 * A labelled block with its heading in a narrow left column on desktop and
 * stacked above the content on mobile. Used on case-study pages and for the
 * home page's Skills and About sections.
 */
export function SplitSection({
  id,
  headingId = `${id}-title`,
  title,
  level = 2,
  size = "md",
  children,
  className = "",
}: {
  /** Anchor id for the <section>; omit for blocks that are not nav targets. */
  id?: string;
  headingId?: string;
  title: string;
  level?: 2 | 3;
  size?: "md" | "lg";
  children: React.ReactNode;
  className?: string;
}) {
  const Heading = `h${level}` as const;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`grid gap-6 border-t border-line md:grid-cols-12 md:gap-10 ${className}`}
    >
      <Heading
        id={headingId}
        className={`font-serif leading-tight text-ink md:col-span-4 lg:col-span-3 ${
          size === "lg" ? "text-5xl leading-none tracking-[-0.02em] sm:text-6xl" : "text-3xl"
        }`}
      >
        {title}
      </Heading>
      <div className="md:col-span-8 lg:col-span-9">{children}</div>
    </section>
  );
}
