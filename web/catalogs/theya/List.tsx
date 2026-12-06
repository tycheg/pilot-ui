// A list of a query result as rows: the first field is the title, the
// last one sits at the end (a price, a state), the others are the line
// under the title. An empty list says so; More reads on.
import { Button } from "@theya/shadcn/ui/button";
import { EmptyState } from "@theya/shadcn/ui/empty-state";
import { ListItem } from "@theya/shadcn/ui/list-item";
import { useT, type Item, type RowItem } from "@tycheg/reasonr-runtime";
import { QueryErrors, rowsOf, type Any } from "./ui";

/** What an empty list of the rider app says, by its query: why it is empty and what to do. */
const empties: Record<string, [string, string]> = {
  "Booking.Ride.MyRides": ["No rides yet", "Your rides will show here once you take one."],
  "Payments.Card.MyCards": ["No cards yet", "Add a card to pay for rides without cash."],
  "Riders.Rider.MyPlaces": ["No saved places", "Save home or work to pick them in one tap."],
  "Messaging.Ticket.MyRiderTickets": ["No requests", "Ask us about a ride, a payment or your account."],
};

function Empty({ node, fallback }: { node?: Any; fallback: string }) {
  const q = node?.bind ? `${node.bind.type}.${node.bind.method}` : "";
  const [title, description] = empties[q] ?? [fallback, ""];
  return <EmptyState title={title} description={description || undefined} className="py-10" />;
}

export default function List(p: Any) {
  const rows = rowsOf(p.data);
  const t = useT();
  const fields = (p.children ?? []) as RowItem<Any>[];
  const actions = (p.rowActions ?? []) as RowItem<Any>[];
  return (
    <div {...p.rr.root} className="flex flex-col">
      {(p.filters as Item[] | undefined)?.length ? (
        <div className="flex flex-wrap gap-2 px-4 pb-2">{(p.filters as Item[]).map((f) => <div key={f.key}>{f.node}</div>)}</div>
      ) : null}
      <QueryErrors errors={p.errors} />
      {!p.loading && rows.length === 0 && !p.errors?.length && <Empty node={p.node} fallback={t("empty")} />}
      {rows.map((row, i) => {
        const [first, ...rest] = fields;
        const last = rest.length > 1 ? rest[rest.length - 1] : undefined;
        const middle = last ? rest.slice(0, -1) : rest;
        return (
          <ListItem
            key={row.$key}
            {...p.rr.item(row)}
            interactive={!!p.onOpen}
            onClick={p.onOpen ? () => p.onOpen(row) : undefined}
            title={first?.render(row, i)}
            description={
              middle.length ? (
                <span className="flex flex-wrap items-center gap-x-2">{middle.map((c) => <span key={c.key}>{c.render(row, i)}</span>)}</span>
              ) : undefined
            }
            trailing={
              last || actions.length ? (
                <span className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  {last && <span className="rr-num">{last.render(row, i)}</span>}
                  {actions.map((a) => <span key={a.key}>{a.render(row, i)}</span>)}
                </span>
              ) : undefined
            }
          />
        );
      })}
      {p.hasMore && (
        <div className="px-4 py-2">
          <Button appearance="ghost" {...p.rr.more} onClick={p.loadMore}>{t("more")}</Button>
        </div>
      )}
    </div>
  );
}
