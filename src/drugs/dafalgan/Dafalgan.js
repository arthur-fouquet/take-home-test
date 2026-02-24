import { Drug } from "../Drug";

export class Dafalgan extends Drug {
  constructor() {
    super({ name: "Dafalgan", expiresIn: 20, benefit: 30 });
  }

  changeBenefit() {
    if (this.isDrugExpired()) {
      this.benefit -= 4;
    } else {
      this.benefit -= 2;
    }
  }
}
