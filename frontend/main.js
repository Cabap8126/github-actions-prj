import { sum } from "./sum.js";
const result = sum(10, 20);
/* global document */
document.querySelector("#result").textContent = `Result: ${result}`;