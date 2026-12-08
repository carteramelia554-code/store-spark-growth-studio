import { describe, expect, it } from "vitest";
import { projectRevenue, roi } from "@/lib/calculators";

describe("revenue calculator", () => {
  it("multiplies visitors by conversion rate and order value", () => {
    const r = projectRevenue(10000, 1.5, 60, 2);
    expect(r?.current).toBeCloseTo(9000);
    expect(r?.projected).toBeCloseTo(12000);
    expect(r?.annualGain).toBeCloseTo(36000);
  });
  it("rejects zero visitors", () => expect(projectRevenue(0, 1, 50, 2)).toBeNull());
});
describe("roi calculator", () => {
  it("computes ROI and ROAS", () => {
    expect(roi(2000, 6000)).toEqual({ roiPct: 200, roas: 3 });
  });
  it("needs positive spend", () => expect(roi(0, 100)).toBeNull());
});
