export class Drug {
  constructor({ name, expiresIn, benefit }) {
    this.name = name;
    this.expiresIn = expiresIn;
    this.benefit = benefit;

    this.#validate();
  }

  #validate() {
    if (typeof this.name !== "string") {
      throw new TypeError(`"name" must be a string`);
    }
    if (!Number.isInteger(this.expiresIn)) {
      throw new TypeError(`"expiresIn" must ne a number`);
    }
    if (!Number.isInteger(this.benefit)) {
      throw new TypeError(`"benefit" must ne a number`);
    }
  }

  endOfADay() {
    this.changeBenefit();
    this.#qualityCheckOfBenefit();
    this.#decreaseExpiresIn();
  }

  changeBenefit() {
    if (this.isDrugExpired()) {
      this.benefit -= 2;
    } else {
      this.benefit -= 1;
    }
  }

  #qualityCheckOfBenefit() {
    if (this.benefit > 50) {
      this.benefit = 50;
    } else if (this.benefit < 0) {
      this.benefit = 0;
    }
  }

  isDrugExpired() {
    return this.expiresIn < 1;
  }

  #decreaseExpiresIn() {
    if (this.expiresIn > 0) {
      this.expiresIn -= 1;
    }
  }
}
