import { Drug } from "./Drug";

describe("Default Drug", () => {
  it("should throw error when creating Drug with invalid props", () => {
    expect(() => new Drug()).toThrow();
    expect(() => new Drug({})).toThrow();
    expect(() => new Drug({ name: 12 })).toThrow(TypeError);
    expect(() => new Drug({ name: "test" })).toThrow(TypeError);
    expect(() => new Drug({ name: "test", benefit: "12" })).toThrow(TypeError);
    expect(() => new Drug({ name: "test", benefit: 12 })).toThrow(TypeError);
    expect(
      () => new Drug({ name: "test", benefit: 12, expiresIn: "12" }),
    ).toThrow(TypeError);
  });

  it("should decrease benefit and expiresIn by 1 before expiration", () => {
    const drug = new Drug({
      name: "test",
      expiresIn: 5,
      benefit: 10,
    });

    drug.endOfADay();
    expect(drug.benefit).toBe(9);
    expect(drug.expiresIn).toBe(4);
  });

  it("should decrease benefit twice as fast after expiration", () => {
    const drug = new Drug({
      name: "test",
      expiresIn: 0,
      benefit: 10,
    });

    drug.endOfADay();
    expect(drug.benefit).toBe(8);
  });

  it("benefit should never be negative", () => {
    const drug = new Drug({
      name: "test",
      expiresIn: 5,
      benefit: 0,
    });

    drug.endOfADay();
    expect(drug.benefit).toBe(0);
  });

  it("expiresIn should never be negative", () => {
    const drug = new Drug({
      name: "test",
      expiresIn: 0,
      benefit: 5,
    });

    drug.endOfADay();
    expect(drug.expiresIn).toBe(0);
  });
});
