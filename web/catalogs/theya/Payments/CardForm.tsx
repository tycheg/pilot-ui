// CardForm on Theya (Payments' own, contexts/Payments/primitives/card.rr): a
// Stripe payment method for a card. In test mode the rider picks one of
// Stripe's test cards; Stripe's card field (Elements) comes with the live
// setup.
import { OptionCard, OptionCardGroup } from "@theya/shadcn/ui/option-card";
import { CreditCard } from "iconoir-react";
import { testCards } from "../../../lib/cards";
import type { CardFormProps } from "../../../types/Payments";

export default function CardForm({ value, onChange, error, rr }: CardFormProps) {
  return (
    <div {...rr.root} className="flex flex-col gap-2">
      <span className="text-body-s text-[var(--color-text-text-subtle)]">Stripe test cards</span>
      <OptionCardGroup {...rr.input("value")} value={value ?? ""} onValueChange={(v: string) => onChange(v)}>
        {testCards.map((c) => (
          <OptionCard key={c.method} value={c.method} icon={<CreditCard />} title={c.label} description={c.note} />
        ))}
      </OptionCardGroup>
      {error && <span className="text-body-s text-[var(--color-text-text-danger)]">{String(error)}</span>}
    </div>
  );
}
