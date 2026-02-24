import { Drug } from "../Drug";

export class MagicPill extends Drug {
  constructor() {
    super({ name: "Magic Pill", expiresIn: 15, benefit: 40 });
  }

  endOfADay() {}
}
