import { describe, expect, it } from "vitest";

import { cn } from "./cn";

describe("cn", () => {
  it("menggabungkan class biasa", () => {
    expect(cn("px-4", "text-body")).toBe("px-4 text-body");
  });

  it("class Tailwind terakhir menang saat konflik", () => {
    expect(cn("px-4", "px-6")).toBe("px-6");
  });

  it("mengabaikan nilai falsy", () => {
    expect(cn("px-4", false && "py-2", undefined, null)).toBe("px-4");
  });

  it("tidak membuang kelas tipografi custom saat digabung dengan warna", () => {
    expect(cn("text-page-title", "text-fg-default")).toBe("text-page-title text-fg-default");
    expect(cn("text-label", "text-subtle")).toBe("text-label text-subtle");
  });
});
