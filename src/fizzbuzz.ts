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
