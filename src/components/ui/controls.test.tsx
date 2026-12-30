import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, test, vi } from "vitest";
import { Input } from "./input";
import { NumberInput } from "./number-input";
import type { NumberInputProps } from "./number-input";
import { Toggle } from "./toggle";

function StatefulNumber({
  initial = "",
  ...props
}: { initial?: string } & Partial<NumberInputProps>) {
  const [value, setValue] = useState(initial);
  return (
    <NumberInput
      label="Porcentaje"
      value={value}
      onValueChange={setValue}
      {...props}
    />
  );
}

describe("NumberInput", () => {
  test("is a labelled decimal text field that keeps what is typed", async () => {
    const user = userEvent.setup();
    render(<StatefulNumber suffix="%" hint="Entre 0 y 100." />);
    const input = screen.getByRole("textbox", { name: "Porcentaje" });

    expect(input.getAttribute("inputmode")).toBe("decimal");
    expect(input.getAttribute("aria-describedby")).toMatch(/-hint .*-suffix$/);

    await user.type(input, "12,");
    expect((input as HTMLInputElement).value).toBe("12,");
  });

  test("steps with the arrow keys, keeps the separator and stops at the limits", async () => {
    const user = userEvent.setup();
    render(<StatefulNumber initial="12,5" min={0} max={30} />);
    const input = screen.getByRole("textbox", { name: "Porcentaje" });

    await user.click(input);
    await user.keyboard("{ArrowUp}");
    expect((input as HTMLInputElement).value).toBe("13,5");
    await user.keyboard("{Shift>}{ArrowUp}{/Shift}");
    expect((input as HTMLInputElement).value).toBe("23,5");
    await user.keyboard("{Shift>}{ArrowUp}{/Shift}");
    expect((input as HTMLInputElement).value).toBe("30,0");
    await user.keyboard(
      "{Shift>}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{/Shift}",
    );
    expect((input as HTMLInputElement).value).toBe("0,0");
  });

  test("steps decimals without floating point noise and leaves other text alone", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <NumberInput
        label="Tasa"
        value="0.2"
        step={0.1}
        onValueChange={onValueChange}
      />,
    );
    await user.click(screen.getByRole("textbox", { name: "Tasa" }));
    await user.keyboard("{ArrowUp}");
    expect(onValueChange).toHaveBeenLastCalledWith("0.3");

    onValueChange.mockClear();
    rerender(
      <NumberInput
        label="Tasa"
        value="1.000,5"
        step={0.1}
        onValueChange={onValueChange}
      />,
    );
    await user.keyboard("{ArrowUp}");
    expect(onValueChange).not.toHaveBeenCalled();
  });

  test("an error marks the field invalid and is read with it", () => {
    render(<StatefulNumber error="Ingresá un número." />);
    const input = screen.getByRole("textbox", { name: "Porcentaje" });

    expect(input.getAttribute("aria-invalid")).toBe("true");
    const errorId = input.getAttribute("aria-describedby")?.split(" ").at(-1);
    expect(document.getElementById(errorId ?? "")?.textContent).toBe(
      "Ingresá un número.",
    );
  });
});

describe("Input", () => {
  test("joins its hint, its error and a describedby of its own", () => {
    render(
      <>
        <Input
          label="Nombre"
          hint="Como aparece en la factura."
          error="Falta el nombre."
          aria-describedby="extra"
        />
        <p id="extra">Extra</p>
      </>,
    );
    const input = screen.getByRole("textbox", { name: "Nombre" });
    const ids = input.getAttribute("aria-describedby")?.split(" ") ?? [];

    expect(ids.map((id) => document.getElementById(id)?.textContent)).toEqual([
      "Como aparece en la factura.",
      "Falta el nombre.",
      "Extra",
    ]);
  });
});

describe("Toggle", () => {
  test("is a native switch that toggles with Space and with its label", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Toggle
        label="Redondear"
        description="Sin decimales."
        defaultChecked
        onChange={onChange}
      />,
    );
    const toggle = screen.getByRole("switch", { name: "Redondear" });
    expect((toggle as HTMLInputElement).checked).toBe(true);
    expect(
      document.getElementById(toggle.getAttribute("aria-describedby") ?? "")
        ?.textContent,
    ).toBe("Sin decimales.");

    await user.tab();
    expect(document.activeElement).toBe(toggle);
    await user.keyboard(" ");
    expect((toggle as HTMLInputElement).checked).toBe(false);

    await user.click(screen.getByText("Redondear"));
    expect((toggle as HTMLInputElement).checked).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(2);
  });
});
