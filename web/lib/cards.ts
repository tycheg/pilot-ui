// Stripe's test cards, shared by the card forms of both catalogs.

/** Stripe's test payment methods and what they do. */
export const testCards = [
  { method: "pm_card_visa", label: "Visa •••• 4242", note: "pays" },
  { method: "pm_card_mastercard", label: "Mastercard •••• 4444", note: "pays" },
  { method: "pm_card_visa_chargeDeclined", label: "Visa •••• 0341", note: "is saved, declined when a ride is paid" },
  { method: "pm_card_chargeDeclined", label: "Visa •••• 0002", note: "is declined" },
];
