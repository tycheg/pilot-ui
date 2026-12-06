// A transition to a screen: a list row with a chevron (the account's
// sections are links one under another).
import { ListItem } from "@theya/shadcn/ui/list-item";
import { NavArrowRight } from "iconoir-react";
import { InApp } from "./ui";
import type { LinkProps } from "../../primitives/reasonr-ui";

export default function Link({ href, go, caption, rr }: LinkProps) {
  return (
    <InApp go={go}>
      <ListItem {...rr.root} href={href} interactive title={caption} trailing={<NavArrowRight className="text-[var(--color-text-text-subtle)]" />} />
    </InApp>
  );
}
