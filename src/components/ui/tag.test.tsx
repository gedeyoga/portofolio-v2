// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MetaList } from "./meta-list";
import { Tag } from "./tag";

describe("Tag", () => {
  it("memakai aria-pressed hanya saat dirender sebagai button", () => {
    render(<Tag as="button">Engineering</Tag>);
    expect(screen.getByRole("button", { name: "Engineering" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
  });

  it("selected button menandakan state lewat aria-pressed", () => {
    render(
      <Tag as="button" selected>
        All
      </Tag>,
    );
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("MetaList", () => {
  it("merender label dan value sebagai pasangan dl", () => {
    render(<MetaList items={[{ label: "CURRENTLY", value: "Balimmo" }]} />);

    expect(screen.getByText("CURRENTLY")).toBeInTheDocument();
    expect(screen.getByText("Balimmo")).toBeInTheDocument();
  });
});
