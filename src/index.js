import fs from "fs";

import { Drug } from "./drugs/Drug";
import { Pharmacy } from "./pharmacy/pharmacy";
import { Fervex } from "./drugs/fervex/Fervex";
import { Dafalgan } from "./drugs/dafalgan/Dafalgan";
import { HerbalTea } from "./drugs/herbal-tea/HerbalTea";
import { MagicPill } from "./drugs/magic-pill/MagicPill";

/** @type {Drug[]} */
const drugs = [
  new Drug({ name: "Doliprane", expiresIn: 20, benefit: 30 }),
  new HerbalTea(),
  new Fervex(),
  new MagicPill(),
  new Dafalgan(),
];
const pharmacy = new Pharmacy(drugs);

const log = [];

for (let elapsedDays = 0; elapsedDays < 30; elapsedDays++) {
  log.push(JSON.parse(JSON.stringify(pharmacy.updateBenefitValue())));
}

/* eslint-disable no-console */
fs.writeFile(
  "output.json",
  JSON.stringify({ result: log }, null, 2).concat("\n"),
  (err) => {
    if (err) {
      console.log("error");
    } else {
      console.log("success");
    }
  },
);

/* eslint-enable no-console */
