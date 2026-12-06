import { nodes } from "./ui";
import type { SectionProps } from "../../primitives/reasonr-ui";

/** A section with its title. */
export default function Section({ caption, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-3 px-4 py-3">
      {caption && <h2 className="text-heading-xs">{caption}</h2>}
      {nodes(children)}
    </section>
  );
}
