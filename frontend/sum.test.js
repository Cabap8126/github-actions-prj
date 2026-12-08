import { describe, it, expect } from "vitest";
import { sum } from "./sum.js";

describe("sum function", () => {
    it("should return the sum of two numbers", () => {
        expect(sum(10, 20)).toBe(30);
    });
});