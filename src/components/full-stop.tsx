import type { ReactNode } from "react";

/** A heading that ends the way every GOCO statement does. */
export function Sentence({
  as: Tag = "h2",
  className = "title",
  id,
  children,
}: {
  as?: "h2" | "h3";
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id} className={`display ${className}`}>
      {children}
      <span className="full-stop" aria-hidden />
    </Tag>
  );
}
