import { describe, expect, test } from 'vitest';
import { IPv6 } from './ipv6.ts';

describe('IPv6', () => {
  describe('constructor', () => {
    test('2001:0db8::ff00:0042:8329', () => {
      expect(new IPv6('2001:0db8::ff00:0042:8329').toString()).toBe('2001:db8::ff00:42:8329');
    });

    test('IPv6', () => {
      const input = new IPv6('2001:0db8::ff00:0042:8329');
      expect(new IPv6(input).toString()).toBe('2001:db8::ff00:42:8329');
    });

    test('blocks', () => {
      const input = new IPv6([0x2001, 0x0db8, 0x000, 0x000, 0x000, 0xff00, 0x0042, 0x8329]);
      expect(new IPv6(input).toString()).toBe('2001:db8::ff00:42:8329');
    });

    describe('first zeros', () => {
      test('0000:0db8:0db8:0db8:0db8:0db8:0db8:0db8', () => {
        const ipv6 = new IPv6('0000:0db8:0db8:0db8:0db8:0db8:0db8:0db8');

        expect(
          ipv6.toString({
            mode: 'expanded',
          }),
        ).toBe('0000:0db8:0db8:0db8:0db8:0db8:0db8:0db8');
        expect(
          ipv6.toString({
            mode: 'condensed',
          }),
        ).toBe('0:db8:db8:db8:db8:db8:db8:db8');
        expect(
          ipv6.toString({
            mode: 'compressed',
          }),
        ).toBe('::db8:db8:db8:db8:db8:db8:db8');
      });

      test('0000:0000:0db8:0db8:0db8:0db8:0db8:0db8', () => {
        const ipv6 = new IPv6('0000:0000:0db8:0db8:0db8:0db8:0db8:0db8');

        expect(
          ipv6.toString({
            mode: 'expanded',
          }),
        ).toBe('0000:0000:0db8:0db8:0db8:0db8:0db8:0db8');
        expect(
          ipv6.toString({
            mode: 'condensed',
          }),
        ).toBe('0:0:db8:db8:db8:db8:db8:db8');
        expect(
          ipv6.toString({
            mode: 'compressed',
          }),
        ).toBe('::db8:db8:db8:db8:db8:db8');
      });

      test('::0db8:0db8:0db8:0db8:0db8:0db8:0db8', () => {
        const ipv6 = new IPv6('::0db8:0db8:0db8:0db8:0db8:0db8:0db8');

        expect(ipv6.toString()).toBe('::db8:db8:db8:db8:db8:db8:db8');
      });
    });

    describe('last zeros', () => {
      test('0db8:0db8:0db8:0db8:0db8:0db8:0db8:0000', () => {
        const ipv6 = new IPv6('0db8:0db8:0db8:0db8:0db8:0db8:0db8:0000');

        expect(
          ipv6.toString({
            mode: 'expanded',
          }),
        ).toBe('0db8:0db8:0db8:0db8:0db8:0db8:0db8:0000');
        expect(
          ipv6.toString({
            mode: 'condensed',
          }),
        ).toBe('db8:db8:db8:db8:db8:db8:db8:0');
        expect(
          ipv6.toString({
            mode: 'compressed',
          }),
        ).toBe('db8:db8:db8:db8:db8:db8:db8::');
      });

      test('0db8:0db8:0db8:0db8:0db8:0db8:0000:0000', () => {
        const ipv6 = new IPv6('0db8:0db8:0db8:0db8:0db8:0db8:0000:0000');

        expect(
          ipv6.toString({
            mode: 'expanded',
          }),
        ).toBe('0db8:0db8:0db8:0db8:0db8:0db8:0000:0000');
        expect(
          ipv6.toString({
            mode: 'condensed',
          }),
        ).toBe('db8:db8:db8:db8:db8:db8:0:0');
        expect(
          ipv6.toString({
            mode: 'compressed',
          }),
        ).toBe('db8:db8:db8:db8:db8:db8::');
      });
    });

    describe('middle zeros', () => {
      test('0db8:0db8:0db8:0000:0db8:0db8:0db8:0db8', () => {
        const ipv6 = new IPv6('0db8:0db8:0db8:0000:0db8:0db8:0db8:0db8');

        expect(
          ipv6.toString({
            mode: 'expanded',
          }),
        ).toBe('0db8:0db8:0db8:0000:0db8:0db8:0db8:0db8');
        expect(
          ipv6.toString({
            mode: 'condensed',
          }),
        ).toBe('db8:db8:db8:0:db8:db8:db8:db8');
        expect(
          ipv6.toString({
            mode: 'compressed',
          }),
        ).toBe('db8:db8:db8::db8:db8:db8:db8');
      });

      test('0db8:0db8:0db8:0000:0000:0db8:0db8:0db8', () => {
        const ipv6 = new IPv6('0db8:0db8:0db8:0000:0000:0db8:0db8:0db8');

        expect(
          ipv6.toString({
            mode: 'expanded',
          }),
        ).toBe('0db8:0db8:0db8:0000:0000:0db8:0db8:0db8');
        expect(
          ipv6.toString({
            mode: 'condensed',
          }),
        ).toBe('db8:db8:db8:0:0:db8:db8:db8');
        expect(
          ipv6.toString({
            mode: 'compressed',
          }),
        ).toBe('db8:db8:db8::db8:db8:db8');
      });

      test('0000:0db8:0db8:0000:0000:0db8:0db8:0000', () => {
        const ipv6 = new IPv6('0000:0db8:0db8:0000:0000:0db8:0db8:0000');

        expect(
          ipv6.toString({
            mode: 'expanded',
          }),
        ).toBe('0000:0db8:0db8:0000:0000:0db8:0db8:0000');
        expect(
          ipv6.toString({
            mode: 'condensed',
          }),
        ).toBe('0:db8:db8:0:0:db8:db8:0');
        expect(
          ipv6.toString({
            mode: 'compressed',
          }),
        ).toBe('0:db8:db8::db8:db8:0');
      });
    });

    test('0000:0db8:0000:0000:0000:ff00:0042:8329', () => {
      expect(new IPv6('0000:0db8:0000:0000:0000:ff00:0042:8329').toString()).toBe(
        '0:db8::ff00:42:8329',
      );
    });

    describe('invalid', () => {
      test('abc', () => {
        expect(() => new IPv6('abc')).toThrow();
      });

      test('0000:0db8:0000:0000:0000:ff00:0042:8329:ff00', () => {
        expect(() => new IPv6('0000:0db8:0000:0000:0000:ff00:0042:8329:ff00')).toThrow();
      });

      test('0000:0db8:0000:0000:0000:ff00:0042', () => {
        expect(() => new IPv6('0000:0db8:0000:0000:0000:ff00:0042')).toThrow();
      });

      test('0000:0db8:0db8:0000:0000:0db8:0db8:gggg', () => {
        expect(() => new IPv6('0000:0db8:0db8:0000:0000:0db8:0db8:gggg')).toThrow();
      });

      test('0000:0db8:0db8::0000::0db8:0db8', () => {
        expect(() => new IPv6('0000:0db8:0db8::0000::0db8:0db8')).toThrow();
      });

      test('0000:0db8:0db8::0000:0db8:0db8:0000:0db8:0db8', () => {
        expect(() => new IPv6('0000:0db8:0db8::0000:0db8:0db8:0000:0db8:0db8')).toThrow();
      });
    });
  });

  describe('static methods', () => {
    describe('canParse', () => {
      test('2001:0db8::ff00:0042:8329', () => {
        expect(IPv6.canParse('2001:0db8::ff00:0042:8329')).toBe(true);
      });

      describe('invalid', () => {
        test('abc', () => {
          expect(IPv6.canParse('abc')).toBe(false);
        });
      });
    });

    describe('parse', () => {
      test('2001:0db8::ff00:0042:8329', () => {
        expect(IPv6.parse('2001:0db8::ff00:0042:8329')?.toString()).toBe('2001:db8::ff00:42:8329');
      });

      describe('invalid', () => {
        test('abc', () => {
          expect(IPv6.parse('abc')).toBe(null);
        });
      });
    });

    describe('of', () => {
      test('string', () => {
        expect(IPv6.of('2001:0db8::ff00:0042:8329').toString()).toBe('2001:db8::ff00:42:8329');
      });

      test('IPv6', () => {
        const ipv6 = new IPv6('2001:0db8::ff00:0042:8329');
        expect(IPv6.of(ipv6)).toBe(ipv6);
      });
    });
  });

  describe('properties', () => {
    describe('blocks', () => {
      test('2001:0db8::ff00:0042:8329', () => {
        expect(new IPv6('2001:0db8::ff00:0042:8329').blocks).toEqual([
          0x2001, 0x0db8, 0x000, 0x000, 0x000, 0xff00, 0x0042, 0x8329,
        ]);
      });
    });
  });

  describe('methods', () => {
    describe('toString', () => {
      test('0db8:0db8:0db8:0000:0db8:0db8:0db8:0db8', () => {
        const ipv6 = new IPv6('0db8:0db8:0db8:0000:0db8:0db8:0db8:0db8');

        expect(
          ipv6.toString({
            mode: 'expanded',
          }),
        ).toBe('0db8:0db8:0db8:0000:0db8:0db8:0db8:0db8');
        expect(
          ipv6.toString({
            mode: 'condensed',
          }),
        ).toBe('db8:db8:db8:0:db8:db8:db8:db8');
        expect(
          ipv6.toString({
            mode: 'compressed',
          }),
        ).toBe('db8:db8:db8::db8:db8:db8:db8');
      });

      test('adb8:adb8:adb8:adb8:adb8:adb8:adb8:adb8', () => {
        expect(
          new IPv6('adb8:adb8:adb8:adb8:adb8:adb8:adb8:adb8').toString({
            mode: 'compressed',
          }),
        ).toBe('adb8:adb8:adb8:adb8:adb8:adb8:adb8:adb8');
      });

      describe('invalid', () => {
        test('invalid mode', () => {
          expect(() =>
            new IPv6('adb8:adb8:adb8:adb8:adb8:adb8:adb8:adb8').toString({
              mode: 'invalid' as any,
            }),
          ).toThrow();
        });
      });
    });
  });
});
