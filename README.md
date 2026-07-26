[![npm (scoped)](https://img.shields.io/npm/v/@xstd/ipv6.svg)](https://www.npmjs.com/package/@xstd/ipv6)
![npm](https://img.shields.io/npm/dm/@xstd/ipv6.svg)
![NPM](https://img.shields.io/npm/l/@xstd/ipv6.svg)
![npm type definitions](https://img.shields.io/npm/types/@xstd/ipv6.svg)
![coverage](https://img.shields.io/badge/coverage-100%25-green)

<picture>
  <source height="64" media="(prefers-color-scheme: dark)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-dark.png?raw=true">
  <source height="64" media="(prefers-color-scheme: light)" srcset="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
  <img height="64" alt="Shows a black logo in light color mode and a white one in dark color mode." src="https://github.com/xstd-js/website/blob/main/assets/logo/png/logo-large-light.png?raw=true">
</picture>

## @xstd/ipv6

IPv6 parser and serializer.

### Example

```ts
const ipv6 = new IPv6('2001:0db8::ff00:0042:8329');

console.log(ipv6.blocks); // [0x2001, 0x0db8, 0x000, 0x000, 0x000, 0xff00, 0x0042, 0x8329]
console.log(ipv6.toString()); // '[192.168.1.1](2001:db8::ff00:42:8329)'
```

## 📦 Installation

```shell
yarn add @xstd/ipv6
# or
npm install @xstd/ipv6 --save
```

## 📜 Documentation


```ts
type IPv6Source = string | IPv6Blocks | Iterable<number> | IPv6;

type IPv6Blocks = readonly [number, number, number, number, number, number, number, number];

interface IPv6ToStringOptions {
  readonly mode?: IPv6ToStringMode;
}

type IPv6ToStringMode = 'expanded' | 'condensed' | 'compressed';

/**
 * Represents an IPv6 address.
 *
 * - [Wikipedia](https://en.wikipedia.org/wiki/IPv6)
 * - [IPv6address](https://datatracker.ietf.org/doc/html/rfc3986#appendix-A)
 * - [validate](https://sqa.fyicenter.com/1000334_IPv6_Address_Validator.html)
 */
declare class IPv6 {
  /**
   * Returns `true` if `input` can be parsed into a valid IPv6.
   */
  static canParse(input: string): boolean;
  
  /**
   * Returns a `IPv6` if `input` can be parsed a into valid IPv6, else it returns `null`.
   */
  static parse(input: string): IPv6 | null;
  
  /**
   * If `input` is an `IPv6`, returns it, else returns a new `IPv6` instance based on `input`.
   */
  static of(input: IPv6Source): IPv6;
  
  /**
   * Constructs a new IPv6.
   *
   * @throws {Error} if the `input` is not a valid IPv6.
   */
  constructor(input: IPv6Source);
  
  /**
   * Returns the IPv6 address as an array of height hextets.
   *
   * @returns {IPv6Blocks} The address as a bytes.
   */
  get blocks(): IPv6Blocks;
  
  /**
   * Converts the IPv6 address into a string.
   *
   * @param {IPv6ToStringOptions} [options] - Options to define how the IPv6 must be represented.
   * @param {IPv6ToStringMode} [options.mode='compressed'] - How the IPv6 must be represented.
   * @returns {string} The IPv6 as a string.
   */
  toString(options?: IPv6ToStringOptions): string;
}

```
