// The rider app's sign-in (S01): the phone number, then the identity
// provider texts a code and asks for it. The number goes to the provider
// as the login hint, so the rider types it once.
import { useState } from "react";
import { Button } from "@theya/shadcn/ui/button";
import { TextField } from "@theya/shadcn/ui/text-field";
import type { SignInProps } from "@tycheg/reasonr-runtime";
import { useSystemTheme } from "./shell";

/** A phone number in international form: + and 8 to 15 digits. */
export const phoneOK = (s: string) => /^\+[0-9]{8,15}$/.test(s);

export default function SignIn({ signIn }: SignInProps) {
  useSystemTheme();
  const [phone, setPhone] = useState("+1");
  const clean = phone.replace(/[\s()-]/g, "");
  const ok = phoneOK(clean);
  return (
    <main className="font-body mx-auto flex min-h-full max-w-[480px] flex-col gap-6 bg-[var(--color-bg-surface-bg-surface)] px-4 pt-16 pb-8 text-[var(--color-text-text)]">
      <p className="text-heading-l">Fareline</p>
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (ok) signIn(clean);
        }}
      >
        <label htmlFor="phone" className="text-heading-m">
          What's your phone number?
        </label>
        <TextField
          id="phone"
          widthSize="full"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          autoFocus
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <p className="text-body-s text-[var(--color-text-text-subtle)]">We'll text you a code to sign in. Standard message rates may apply.</p>
        <Button type="submit" fullWidth size="xl" disabled={!ok}>
          Continue
        </Button>
      </form>
    </main>
  );
}
