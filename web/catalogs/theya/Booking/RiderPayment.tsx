// RiderPayment (Booking's own, contexts/Booking/primitives/ride.rr of the
// model): how the rider pays — in cash to the driver or by card. A business
// account's member books in the business portal, so the rider app does not
// offer the account.
import { ToggleGroup, ToggleGroupItem } from "@theya/shadcn/ui/toggle-group";
import { Cash, CreditCard } from "iconoir-react";
import type { PayBy, RiderPaymentProps } from "../../../types/Booking";

export default function RiderPayment({ value, onChange, rr }: RiderPaymentProps) {
  return (
    <ToggleGroup {...rr.root} type="single" aria-label="Payment" value={value ?? ""} onValueChange={(v: string) => v && onChange(v as PayBy)} className="w-full">
      <ToggleGroupItem value="cash" className="flex-1 gap-2">
        <Cash aria-hidden="true" /> Cash
      </ToggleGroupItem>
      <ToggleGroupItem value="card" className="flex-1 gap-2">
        <CreditCard aria-hidden="true" /> Card
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
