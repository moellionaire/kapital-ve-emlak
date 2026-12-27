import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NumberField } from "@/components/calc/parts";

describe("NumberField", () => {
  it("clamps values to the configured minimum and maximum", () => {
    const onChange = vi.fn();
    render(<NumberField id="term" label="Müddət" value={20} onChange={onChange} min={1} max={40} />);

    const input = screen.getByLabelText("Müddət");
    fireEvent.change(input, { target: { value: "0" } });
    expect(onChange).toHaveBeenLastCalledWith(1);

    fireEvent.change(input, { target: { value: "50" } });
    expect(onChange).toHaveBeenLastCalledWith(40);
  });

  it("accepts negative cash flows only when explicitly enabled", () => {
    const onChange = vi.fn();
    render(<NumberField id="cash-flow" label="Pul axını" value={100} onChange={onChange} allowNegative />);

    fireEvent.change(screen.getByLabelText("Pul axını"), { target: { value: "-1200" } });
    expect(onChange).toHaveBeenLastCalledWith(-1200);
  });
});
