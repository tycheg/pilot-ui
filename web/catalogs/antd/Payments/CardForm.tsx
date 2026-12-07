// CardForm is Fareline's own primitive (Payments' own,
// contexts/Payments/primitives/card.rr): it gives a Stripe payment method
// for a card. In test mode the rider picks one of Stripe's test cards, which
// Stripe's test mode and stripe-mock both take; Stripe's card field
// (Elements) needs a publishable key and comes with the live setup.
import { Radio, Space, Typography } from "antd";
import type { CardFormProps } from "../../../types/Payments";
import { testCards } from "../../../lib/cards";

export { testCards };


export default function CardForm({ value, onChange, error, rr }: CardFormProps) {
  return (
    <Space direction="vertical" {...rr.root}>
      <Typography.Text type="secondary">Stripe test cards</Typography.Text>
      <Radio.Group value={value || undefined} onChange={(e) => onChange(e.target.value)} {...rr.input("value")}>
        <Space direction="vertical">
          {testCards.map((c) => (
            <Radio key={c.method} value={c.method}>
              {c.label} <Typography.Text type="secondary">— {c.note}</Typography.Text>
            </Radio>
          ))}
        </Space>
      </Radio.Group>
      {error && <Typography.Text type="danger">{error}</Typography.Text>}
    </Space>
  );
}
