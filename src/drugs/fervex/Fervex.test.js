import { Drug } from "../Drug";
import { Fervex } from "./Fervex";

describe("Fervex", () => {
  it("sould be properly created", () => {
    expect(new Fervex()).toEqual(
      new Drug({ name: "Fervex", expiresIn: 12, benefit: 35 }),
    );
  });

  it("should increase benefit by 1 when >10 days", () => {
    const drug = new Fervex();

    expect(drug.benefit).toBe(35);
    drug.endOfADay();
    expect(drug.benefit).toBe(36);
  });

  it("should increase benefit by 2 when ≤10 days", () => {
    const drug = new Fervex();
    drug.expiresIn = 10;

    expect(drug.benefit).toBe(35);
    drug.endOfADay();
    expect(drug.benefit).toBe(37);
  });

  it("should increase benefit by 3 when ≤5 days", () => {
    const drug = new Fervex();
    drug.expiresIn = 5;

    expect(drug.benefit).toBe(35);
    drug.endOfADay();
    expect(drug.benefit).toBe(38);
  });

  it("should drop benefit to 0 after expiration", () => {
    const drug = new Fervex();
    drug.expiresIn = 0;

    expect(drug.benefit).toBe(35);
    drug.endOfADay();
    expect(drug.benefit).toBe(0);
  });

  it("benefit should never exceed 50", () => {
    const drug = new Fervex();
    drug.benefit = 50;

    drug.endOfADay();
    expect(drug.benefit).toBe(50);
  });
});
