import { fizzbuzz } from "../src/fizzbuzz";

describe("FizzBuzz", () => {
    it("should return '1' when input is 1", () => {
        expect(fizzbuzz(1)).toBe("1");
    });

});
