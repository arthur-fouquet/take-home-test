import { Drug } from "../Drug";
import { Dafalgan } from "./Dafalgan";

describe("Dafalgan", () => {
  it("sould be properly created", () => {
    expect(new Dafalgan()).toEqual(
      new Drug({ name: "Dafalgan", expiresIn: 20, benefit: 30 }),
    );
  });

  it("should decrease benefit by 2 before expiration", () => {
    const drug = new Dafalgan();

    drug.endOfADay();
    expect(drug.benefit).toBe(28);
  });

  it("should decrease benefit by 4 after expiration", () => {
    const drug = new Dafalgan();
    drug.expiresIn = 0;

    drug.endOfADay();
    expect(drug.benefit).toBe(26);
  });

  it("benefit should never be negative", () => {
    const drug = new Dafalgan();
    drug.benefit = 1;

    drug.endOfADay();
    expect(drug.benefit).toBe(0);
  });
});
