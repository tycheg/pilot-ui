// A transition to a screen: a list row with a chevron (the account's
// sections are links one under another).
import { ListItem } from "@theya/shadcn/ui/list-item";
import { NavArrowRight } from "iconoir-react";
import type { RR } from "@tycheg/reasonr-runtime";

export default function Link({ href, go, caption, rr }: { href: string; go(): void; caption?: string; rr: RR }) {
  return (
    <ListItem
      {...rr.root}
      href={href}
      interactive
      title={caption}
      trailing={<NavArrowRight className="text-[var(--color-text-text-subtle)]" />}
      onClick={(e) => {
        e.preventDefault();
        go();
      }}
    />
  );
}
