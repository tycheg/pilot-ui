// The rider catalog's ride parts: money with its currency, the classes as
// rows with their fares and minutes, and the request's button shown for a
// form filled from outside.
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { RR } from "@tycheg/reasonr-runtime";
import AlertsPrompt, { declinedKey } from "./AlertsPrompt";
import ClassOptions from "./ClassOptions";
import Money from "./Money";
import RideRequest from "./RideRequest";

const rr: RR = {
  root: {},
  submit: { "data-rr": "submit:Rider.RiderHome:Ride.Request" },
  open: {},
  more: {},
  input: () => ({}),
  result: () => ({}),
  item: () => ({}),
};

// jsdom has no ResizeObserver; Theya's list rows measure their text with it.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
} as unknown as typeof ResizeObserver;

afterEach(cleanup);

describe("the ride parts", () => {
  it("money has its currency", () => {
    const { getByText } = render(<Money value="27.96" rr={rr} />);
    expect(getByText("$27.96")).toBeTruthy();
  });

  it("the classes are rows with how soon a car comes and the fare; a tap chooses one", async () => {
    const onChange = vi.fn();
    const options = () =>
      Promise.resolve([
        { code: "economy", name: "Economy", fare: "27.96", surge: "1", minutes: 2 },
        { code: "van", name: "Van", fare: null, surge: "1", minutes: null },
      ]);
    const { getByText, findByText } = render(<ClassOptions value="economy" onChange={onChange} options={options} keyOf={(r: { code: string }) => r.code} rr={rr} />);
    await findByText("Economy");
    expect(getByText("2 min away")).toBeTruthy();
    expect(getByText("$27.96")).toBeTruthy();
    expect(getByText("No cars near right now")).toBeTruthy();
    fireEvent.click(getByText("Van"));
    expect(onChange).toHaveBeenCalledWith("van");
  });

  it("a request filled from outside shows its ride and the button", async () => {
    const submit = vi.fn(() => Promise.resolve(true));
    const { container } = render(
      <RideRequest
        values={{ pickupAddress: "Capitol", dropoffAddress: "Airport", vehicleClass: "economy" }}
        setValue={vi.fn()}
        submit={submit}
        busy={false}
        errors={[]}
        places={() => Promise.resolve([])}
        placeAt={() => Promise.resolve([])}
        children={[]}
        onDone={vi.fn()}
        rr={rr}
      />,
    );
    const button = container.querySelector('[data-rr="submit:Rider.RiderHome:Ride.Request"]') as HTMLElement;
    expect(container.querySelector("[data-rr-step]")?.getAttribute("data-rr-step")).toBe("ride");
    fireEvent.click(button);
    await waitFor(() => expect(submit).toHaveBeenCalled());
  });

  it("an empty request starts with Where to?", () => {
    const { getByRole, container } = render(
      <RideRequest values={{}} setValue={vi.fn()} submit={vi.fn()} busy={false} errors={[]} places={vi.fn()} placeAt={vi.fn()} children={[]} onDone={vi.fn()} rr={rr} />,
    );
    expect(getByRole("button", { name: "Where to?" })).toBeTruthy();
    expect(container.querySelector("[data-rr-step]")?.getAttribute("data-rr-step")).toBe("start");
  });

  it("Turn on sends the device's token once", async () => {
    localStorage.removeItem(declinedKey);
    const submit = vi.fn(() => Promise.resolve(true));
    const { getByText } = render(<AlertsPrompt values={{ token: "web-0123" }} setValue={vi.fn()} submit={submit} busy={false} errors={[]} children={[]} onDone={vi.fn()} rr={rr} />);
    fireEvent.click(getByText("Turn on"));
    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
  });

  it("Not now says where to turn alerts on and does not ask again on the device", () => {
    localStorage.removeItem(declinedKey);
    const { getByText } = render(<AlertsPrompt values={{}} setValue={vi.fn()} submit={vi.fn()} busy={false} errors={[]} children={[]} onDone={vi.fn()} rr={rr} />);
    fireEvent.click(getByText("Not now"));
    expect(getByText(/Account → Notifications/)).toBeTruthy();
    expect(localStorage.getItem(declinedKey)).toBe("1");
  });
});
