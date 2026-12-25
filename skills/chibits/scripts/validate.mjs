import { inspect, readJson, validate } from "./animation.mjs";

const [, , config, sheet] = process.argv;
const animation = await readJson(config);

console.log(validate(animation), "cells");

if (sheet) console.log(JSON.stringify(await inspect(sheet, animation), null, 2));
