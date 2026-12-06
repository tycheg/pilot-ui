// Shared pieces of the rider catalog on Theya: errors with their UI
// receipts (pilot plan F16), rows of a query result, field labels.
import { createContext, useEffect, type ReactNode } from "react";
import { receipt, type Item, type Page } from "@tycheg/reasonr-runtime";

export type Any = Record<string, any>;

/** The rows of a query result: a page's items or a list. */
export function rowsOf(data: unknown): Any[] {
  const rows = (Array.isArray(data) ? data : ((data as Page<Any> | undefined)?.items ?? [])) as Any[];
  return rows.map((r, i) => ({ ...r, $key: i }));
}

/** The nodes of items, each keyed. */
export const nodes = (list?: Item[]): ReactNode[] => (list ?? []).map((it) => <div key={it.key}>{it.node}</div>);

/** A command's errors, each labeled by its name for UI tests, with a receipt each. */
export function Errors({ errors, names }: { errors?: string[]; names?: string[] }) {
  useEffect(() => {
    for (const n of names ?? []) receipt("error", n);
  }, [errors, names]);
  if (!errors?.length) return null;
  return (
    <div role="alert" className="text-body-s text-[var(--color-text-text-danger)] flex flex-col gap-1">
      {errors.map((e, i) => (
        <span key={i} data-rr={names?.[i] ? "error:" + names[i] : undefined}>{e}</span>
      ))}
    </div>
  );
}

/** Why a query gave no data: each error by its text, labeled by its name. */
export function QueryErrors({ errors }: { errors?: { name: string; text?: string }[] }) {
  const names = (errors ?? []).map((e) => e.name).join(",");
  useEffect(() => {
    for (const n of names ? names.split(",") : []) receipt("error", n);
  }, [names]);
  if (!errors?.length) return null;
  return (
    <div role="alert" className="text-body-s text-[var(--color-text-text-danger)]">
      {errors.map((e, i) => (
        <span key={i} data-rr={"error:" + e.name} className="block">{e.text ?? e.name}</span>
      ))}
    </div>
  );
}

/** A value is shown: none, an empty string and an empty list are not (the product's rule). */
export function shown(v: unknown): boolean {
  return !(v === null || v === undefined || v === "" || (Array.isArray(v) && v.length === 0));
}

/** The value of a field of a record, by a dotted path. */
export function get(v: unknown, path?: string): unknown {
  if (!path) return v;
  return path.split(".").reduce<unknown>((o, k) => (o && typeof o === "object" ? (o as Any)[k] : undefined), v);
}

/** The actions inside are the sheet's main one (the ride's summary: Done): a filled button. */
export const MainAction = createContext(false);

/**
 * TokenGate holds a device token input back until the rider asks for alerts:
 * the browser asks its permission then, not when the offer shows.
 */
export const TokenGate = createContext<{ armed: boolean } | null>(null);
