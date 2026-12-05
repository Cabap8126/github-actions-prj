import { describe, it, expect } from "vitest";
import { sum } from "./sum.js";

describe("Kiểm tra hàm sum", () => {
    it("1 + 2 phải bằng 3", () => {
        expect(sum(1, 2)).toBe(3);
    });
});