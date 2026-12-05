/**
 * Exact rational arithmetic using BigInt so Simplex tableaus, Newton steps,
 * and generated exam solutions never suffer from floating-point drift.
 */

function bigAbs(n: bigint): bigint {
  return n < 0n ? -n : n;
}

function gcd(a: bigint, b: bigint): bigint {
  let x = bigAbs(a);
  let y = bigAbs(b);
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0n ? 1n : x;
}

export class Frac {
  readonly num: bigint;
  readonly den: bigint;

  constructor(num: bigint | number, den: bigint | number = 1n) {
    let n = typeof num === 'number' ? BigInt(Math.round(num)) : num;
    let d = typeof den === 'number' ? BigInt(Math.round(den)) : den;
    if (d === 0n) {
      throw new Error('Division by zero in Frac');
    }
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    if (n === 0n) {
      this.num = 0n;
      this.den = 1n;
    } else {
      const g = gcd(n, d);
      this.num = n / g;
      this.den = d / g;
    }
  }

  static ZERO = new Frac(0n, 1n);
  static ONE = new Frac(1n, 1n);
  static MINUS_ONE = new Frac(-1n, 1n);

  static from(value: number | Frac): Frac {
    if (value instanceof Frac) return value;
    if (Number.isInteger(value)) return new Frac(BigInt(value), 1n);
    const s = value.toFixed(8);
    const [intPart, decPart = ''] = s.split('.');
    const cleanDec = decPart.replace(/0+$/, '');
    if (!cleanDec) return new Frac(BigInt(intPart), 1n);
    const den = 10n ** BigInt(cleanDec.length);
    const sign = intPart.startsWith('-') ? -1n : 1n;
    const absInt = BigInt(intPart.replace('-', '') || '0');
    const num = sign * (absInt * den + BigInt(cleanDec));
    return new Frac(num, den);
  }

  add(other: Frac): Frac {
    return new Frac(this.num * other.den + other.num * this.den, this.den * other.den);
  }

  sub(other: Frac): Frac {
    return new Frac(this.num * other.den - other.num * this.den, this.den * other.den);
  }

  mul(other: Frac): Frac {
    return new Frac(this.num * other.num, this.den * other.den);
  }

  div(other: Frac): Frac {
    if (other.num === 0n) {
      throw new Error('Division by zero in Frac.div');
    }
    return new Frac(this.num * other.den, this.den * other.num);
  }

  neg(): Frac {
    return new Frac(-this.num, this.den);
  }

  abs(): Frac {
    return new Frac(bigAbs(this.num), this.den);
  }

  isZero(): boolean {
    return this.num === 0n;
  }

  isPos(): boolean {
    return this.num > 0n;
  }

  isNeg(): boolean {
    return this.num < 0n;
  }

  equals(other: Frac): boolean {
    return this.num === other.num && this.den === other.den;
  }

  cmp(other: Frac): number {
    const diff = this.num * other.den - other.num * this.den;
    if (diff < 0n) return -1;
    if (diff > 0n) return 1;
    return 0;
  }

  toNumber(): number {
    return Number(this.num) / Number(this.den);
  }

  toString(): string {
    if (this.den === 1n) return this.num.toString();
    return `${this.num.toString()}/${this.den.toString()}`;
  }

  toTex(): string {
    if (this.den === 1n) return this.num.toString();
    if (this.num < 0n) {
      return `-\\frac{${(-this.num).toString()}}{${this.den.toString()}}`;
    }
    return `\\frac{${this.num.toString()}}{${this.den.toString()}}`;
  }
}

export function dotFrac(a: Frac[], b: Frac[]): Frac {
  let acc = Frac.ZERO;
  for (let i = 0; i < a.length; i++) {
    acc = acc.add(a[i].mul(b[i]));
  }
  return acc;
}
