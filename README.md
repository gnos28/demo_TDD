# FizzBuzz TDD Demonstration - Walkthrough

This project demonstrates the Test-Driven Development (TDD) cycle: **Red -> Green -> Refactor**.

## Cycles

### Cycle 1
- **Goal**: Handle input `1`.
- **Red**: Failed `expect(fizzbuzz(1)).toBe("1")`.
- **Green**: Returned `"1"`.
- **Refactor**: None.

### Cycle 2
- **Goal**: Handle input `2`.
- **Red**: Failed `expect(fizzbuzz(2)).toBe("2")`.
- **Green**: Changed to `return n.toString()`.
- **Refactor**: None.

### Cycle 3
- **Goal**: Handle input `3` -> "Fizz".
- **Red**: Failed `expect(fizzbuzz(3)).toBe("Fizz")`.
- **Green**: Added `if (n % 3 === 0) return "Fizz"`.
- **Refactor**: None.

### Cycle 4
- **Goal**: Handle input `5` -> "Buzz".
- **Red**: Failed `expect(fizzbuzz(5)).toBe("Buzz")`.
- **Green**: Added `if (n % 5 === 0) return "Buzz"`.
- **Refactor**: None.

### Cycle 5
- **Goal**: Handle input `15` -> "FizzBuzz".
- **Red**: Failed `expect(fizzbuzz(15)).toBe("FizzBuzz")`.
- **Green**: Added `if (n % 15 === 0) return "FizzBuzz"` (Order matters!).
- **Refactor**: Transformed implementation to a **Functional Style** using a rules engine.

## Functional Implementation
The final implementation uses Higher-Order Functions and declarative `reduce` to apply rules:
```typescript
type Rule = (n: number) => string | undefined;

const isDivisibleBy = (divisor: number) => (n: number) => n % divisor === 0;

const toRule = (divisor: number, result: string): Rule => 
  (n) => isDivisibleBy(divisor)(n) ? result : undefined;

const rules: Rule[] = [
  toRule(15, "FizzBuzz"),
  toRule(3, "Fizz"),
  toRule(5, "Buzz"),
  (n) => n.toString()
];

export const fizzbuzz = (n: number): string => 
  rules.reduce<string | undefined>((acc, rule) => acc ?? rule(n), undefined) as string;
```
