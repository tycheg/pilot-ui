// A record: its title, its fields as terms and details (empty fields are
// not shown), its actions under them.
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@theya/shadcn/ui/description-list";
import { Skeleton } from "@theya/shadcn/ui/skeleton";
import type { Item } from "@tycheg/reasonr-runtime";
import { get, QueryErrors, shown, type Any } from "./ui";

export default function Card(p: Any) {
  const fields = ((p.children ?? []) as Item[]).filter((f) => !f.field || shown(get(p.data, f.field)));
  return (
    <section {...p.rr.root} className="flex flex-col gap-4 px-4 py-4">
      {p.loading && !p.data ? (
        <Skeleton className="h-24 w-full" />
      ) : p.errors?.length ? (
        <QueryErrors errors={p.errors} />
      ) : (
        <DescriptionList>
          {fields.map((f) => (
            <DescriptionItem key={f.key}>
              <DescriptionTerm>{f.label}</DescriptionTerm>
              <DescriptionDetails>{f.node}</DescriptionDetails>
            </DescriptionItem>
          ))}
        </DescriptionList>
      )}
      {(p.actions as Item[] | undefined)?.length ? (
        <div className="flex flex-col gap-2">{(p.actions as Item[]).map((a) => <div key={a.key}>{a.node}</div>)}</div>
      ) : null}
    </section>
  );
}
