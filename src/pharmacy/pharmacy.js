import { Drug } from "../drugs/Drug";

export class Pharmacy {
  constructor(drugs = []) {
    /** @type {Drug[]} */
    this.drugs = drugs;

    this.#validate();
  }

  #validate() {
    if (!Array.isArray(this.drugs)) {
      throw new TypeError(`"drugs" must be an array`);
    }
    this.drugs.forEach((drug) => {
      if (!(drug instanceof Drug)) {
        throw new TypeError(`"drugs" array must contains only Drug items`);
      }
    });
  }

  updateBenefitValue() {
    for (const drug of this.drugs) {
      drug.endOfADay();
    }

    return this.drugs;
  }
}
