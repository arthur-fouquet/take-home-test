import { Drug } from "../Drug";
import { MagicPill } from "./MagicPill";

describe("Magic Pill", () => {
  it("sould be properly created", () => {
    expect(new MagicPill()).toEqual(
      new Drug({ name: "Magic Pill", expiresIn: 15, benefit: 40 }),
    );
  });

  it("should never change benefit", () => {
    const pill = new MagicPill();

    expect(pill.benefit).toBe(40);
    pill.endOfADay();
    expect(pill.benefit).toBe(40);
  });

  it("should never change expiresIn", () => {
    const pill = new MagicPill();

    expect(pill.expiresIn).toBe(15);
    pill.endOfADay();
    expect(pill.expiresIn).toBe(15);
  });
});
