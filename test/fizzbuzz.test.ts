import { fizzbuzz } from "../src/fizzbuzz";

describe("FizzBuzz", () => {
    it("should return '1' when input is 1", () => {
        expect(fizzbuzz(1)).toBe("1");
    });

    it("should return '2' when input is 2", () => {
        expect(fizzbuzz(2)).toBe("2");
    });

    it("should return 'Fizz' when input is 3", () => {
        expect(fizzbuzz(3)).toBe("Fizz");
    });

    it("should return 'Buzz' when input is 5", () => {
        expect(fizzbuzz(5)).toBe("Buzz");
    });

    it("should return 'FizzBuzz' when input is 15", () => {
        expect(fizzbuzz(15)).toBe("FizzBuzz");
    });

});
