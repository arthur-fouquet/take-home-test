import { Drug } from "../Drug";
import { HerbalTea } from "./HerbalTea";

describe("Herbal Tea", () => {
  it("sould be properly created", () => {
    expect(new HerbalTea()).toEqual(
      new Drug({ name: "Herbal Tea", expiresIn: 10, benefit: 5 }),
    );
  });

  it("should increase benefit by 1 before expiration", () => {
    const tea = new HerbalTea();

    expect(tea.benefit).toBe(5);
    tea.endOfADay();
    expect(tea.benefit).toBe(6);
  });

  it("should increase benefit by 2 as fast after expiration", () => {
    const tea = new HerbalTea();
    tea.expiresIn = 0;

    expect(tea.benefit).toBe(5);
    tea.endOfADay();
    expect(tea.benefit).toBe(7);
  });

  it("benefit should never exceed 50", () => {
    const tea = new HerbalTea();
    tea.benefit = 50;

    tea.endOfADay();
    expect(tea.benefit).toBe(50);
  });
});
