// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";

import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import { projects } from "@/content/projects";
import { projectSchema } from "@/lib/content/schema";

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

import { ProjectRow } from "./project-row";

const first = projects[0];
if (!first) throw new Error("Fixture project kosong");
const project = projectSchema.parse(first);

describe("ProjectRow", () => {
  it("merender seluruh row sebagai satu tautan ke detail project", () => {
    render(<ProjectRow project={project} index={0} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/work/balimmo");
    expect(screen.getByText("Balimmo")).toBeInTheDocument();
    expect(screen.getByText("BOOKING")).toBeInTheDocument();
    expect(screen.getByText("2025")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});
