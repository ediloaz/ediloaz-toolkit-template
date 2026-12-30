import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { siteConfig } from "@/config/site";
import RootLayout from "./layout";
import Home from "./page";

test("renders the home page inside a document in the configured locale", () => {
  render(
    <RootLayout>
      <Home />
    </RootLayout>,
    { container: document },
  );

  expect(document.documentElement.lang).toBe(siteConfig.locale);
  expect(
    screen.getByRole("heading", { level: 1, name: siteConfig.name }),
  ).toBeDefined();
});
