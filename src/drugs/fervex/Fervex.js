import { Drug } from "../Drug";

export class Fervex extends Drug {
  constructor() {
    super({ name: "Fervex", expiresIn: 12, benefit: 35 });
  }

  changeBenefit() {
    if (this.isDrugExpired()) {
      this.benefit = 0;
    } else if (this.expiresIn <= 5) {
      this.benefit += 3;
    } else if (this.expiresIn <= 10) {
      this.benefit += 2;
    } else {
      this.benefit += 1;
    }
  }
}
