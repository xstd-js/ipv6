/* TYPES */

export type IPv6Source = string | IPv6Blocks | Iterable<number> | IPv6;

export type IPv6Blocks = readonly [number, number, number, number, number, number, number, number]; // u16 * 8

export interface IPv6ToStringOptions {
  readonly mode?: IPv6ToStringMode;
}

export type IPv6ToStringMode = 'expanded' | 'condensed' | 'compressed';

/* CLASS */

/**
 * Represents an IPv6 address.
 *
 * - [Wikipedia](https://en.wikipedia.org/wiki/IPv6)
 * - [IPv6address](https://datatracker.ietf.org/doc/html/rfc3986#appendix-A)
 * - [validate](https://sqa.fyicenter.com/1000334_IPv6_Address_Validator.html)
 */
export class IPv6 {
  /**
   * Returns `true` if `input` can be parsed into a valid IPv6.
   */
  static canParse(input: string): boolean {
    return this.parse(input) !== null;
  }

  /**
   * Returns a `IPv6` if `input` can be parsed a into valid IPv6, else it returns `null`.
   */
  static parse(input: string): IPv6 | null {
    try {
      return new IPv6(input);
    } catch {
      return null;
    }
  }

  /**
   * If `input` is an `IPv6`, returns it, else returns a new `IPv6` instance based on `input`.
   */
  static of(input: IPv6Source): IPv6 {
    return input instanceof IPv6 ? input : new IPv6(input);
  }

  readonly #blocks: IPv6Blocks;

  /**
   * Constructs a new IPv6.
   *
   * @throws {Error} if the `input` is not a valid IPv6.
   *
   * @example
   * ```ts
   * const iPv6 = new IPv6('2001:0db8::ff00:0042:8329');
   * ```
   */
  constructor(input: IPv6Source) {
    if (input instanceof IPv6) {
      this.#blocks = input.#blocks;
    } else {
      let blocks: number[];

      if (typeof input === 'string') {
        blocks = input
          .split(':')
          .flatMap((block: string, index: number, parts: string[]): number[] => {
            if (block === '') {
              if (index === 0 || index === parts.length - 1) {
                return [];
              }

              let compressed: number = 8;

              for (let i: number = 0; i < parts.length; i++) {
                const part: string = parts[i];
                if (part === '') {
                  if (i !== index && i !== 0 && i !== parts.length - 1) {
                    throw new Error('Only one "::" block may exist.');
                  }
                } else {
                  compressed--;

                  if (compressed <= 0) {
                    throw new Error('Too many blocks.');
                  }
                }
              }

              return Array.from({ length: compressed }, (): number => 0x0000);
            }

            if (!/^[\da-fA-F]+$/.test(block)) {
              throw new Error(`Invalid block #${index}.`);
            }

            return [Number(`0x${block}`)];
          });
      } else {
        blocks = Array.from(input);
      }

      console.log(blocks);

      if (
        blocks.length !== 8 ||
        blocks.some(
          (block: number): boolean =>
            !Number.isSafeInteger(block) || block < 0x0000 || block > 0xffff,
        )
      ) {
        throw new Error(`Invalid IPv6 address: ${JSON.stringify(input)}`);
      }

      this.#blocks = Object.freeze(blocks) as IPv6Blocks;
    }
  }

  /**
   * Returns the IPv6 address as an array of height hextets.
   *
   * @returns {IPv6Blocks} The address as a bytes.
   */
  get blocks(): IPv6Blocks {
    return this.#blocks;
  }

  /**
   * Converts the IPv6 address into a string.
   *
   * @param {IPv6ToStringOptions} [options] - Options to define how the IPv6 must be represented.
   * @param {IPv6ToStringMode} [options.mode='compressed'] - How the IPv6 must be represented.
   * @returns {string} The IPv6 as a string.
   */
  toString({ mode = 'compressed' }: IPv6ToStringOptions = {}): string {
    switch (mode) {
      case 'expanded':
        return this.#blocks
          .map((block: number): string => block.toString(16).padStart(4, '0'))
          .join(':');
      case 'condensed':
        return this.#blocks.map((block: number): string => block.toString(16)).join(':');
      case 'compressed': {
        const base: string = this.#blocks
          .map((block: number): string => block.toString(16))
          .join(':');

        let bestMatch: RegExpExecArray | null = null;

        for (const match of base.matchAll(/(?:^0|:0)(?::0)*/g)) {
          if (bestMatch === null || match[0].length > bestMatch[0].length) {
            bestMatch = match;
          }
        }

        if (bestMatch === null) {
          return base;
        }

        const start: number = bestMatch.index;
        const end: number = start + bestMatch[0].length;

        return `${start === 0 ? '' : base.slice(0, start)}::${end === base.length ? '' : base.slice(end + 1)}`;
      }
      default:
        throw new Error(`Invalid mode: ${mode}`);
    }
  }
}
