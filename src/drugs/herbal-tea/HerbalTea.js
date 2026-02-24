import { Drug } from "../Drug";

export class HerbalTea extends Drug {
  constructor() {
    super({ name: "Herbal Tea", expiresIn: 10, benefit: 5 });
  }

  changeBenefit() {
    if (this.isDrugExpired()) {
      this.benefit += 2;
    } else {
      this.benefit += 1;
    }
  }
}
