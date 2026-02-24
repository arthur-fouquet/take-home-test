import { Pharmacy } from "./pharmacy";
import { Drug } from "../drugs/Drug";

describe("Pharmacy", () => {
  it("should throw error when creating Pharmacy with invalid props", () => {
    expect(() => new Pharmacy({})).toThrow();
    expect(() => new Pharmacy([12])).toThrow(TypeError);
    expect(() => new Pharmacy(["test"])).toThrow(TypeError);
  });

  it("should call endOfADay method from all Drugs", () => {
    const drug1 = new Drug({
      name: "test1",
      expiresIn: 5,
      benefit: 10,
    });

    const drug2 = new Drug({
      name: "test2",
      expiresIn: 5,
      benefit: 10,
    });

    const spy1 = jest.spyOn(drug1, "endOfADay");
    const spy2 = jest.spyOn(drug2, "endOfADay");

    const pharmacy = new Pharmacy([drug1, drug2]);

    pharmacy.updateBenefitValue();

    expect(spy1).toHaveBeenCalledTimes(1);
    expect(spy2).toHaveBeenCalledTimes(1);
  });
});
