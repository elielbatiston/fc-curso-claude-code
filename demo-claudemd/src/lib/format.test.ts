import { describe, expect, it } from "vitest";
import { formatPrice } from "./format";

// pt-BR separates the currency symbol from the amount with a non-breaking space.
const NBSP = " ";

describe("formatPrice", () => {
  describe("BRL", () => {
    it("formats cents as reais with comma decimals", () => {
      expect(formatPrice(1234, "BRL")).toBe(`R$${NBSP}12,34`);
    });

    it("uses dots as thousands separators", () => {
      expect(formatPrice(123456789, "BRL")).toBe(`R$${NBSP}1.234.567,89`);
    });

    it("pads single-digit cents", () => {
      expect(formatPrice(5, "BRL")).toBe(`R$${NBSP}0,05`);
    });
  });

  describe("USD", () => {
    it("formats cents as dollars with dot decimals", () => {
      expect(formatPrice(1234, "USD")).toBe("$12.34");
    });

    it("uses commas as thousands separators", () => {
      expect(formatPrice(123456789, "USD")).toBe("$1,234,567.89");
    });

    it("accepts a lowercase currency code", () => {
      expect(formatPrice(999, "usd")).toBe("$9.99");
    });
  });

  describe("zero", () => {
    it("formats zero in BRL", () => {
      expect(formatPrice(0, "BRL")).toBe(`R$${NBSP}0,00`);
    });

    it("formats zero in USD", () => {
      expect(formatPrice(0, "USD")).toBe("$0.00");
    });

    it("does not render negative zero with a minus sign", () => {
      expect(formatPrice(-0, "BRL")).toBe(`R$${NBSP}0,00`);
      expect(formatPrice(-0, "USD")).toBe("$0.00");
    });
  });

  describe("negative values", () => {
    it("formats negative BRL amounts", () => {
      expect(formatPrice(-1234, "BRL")).toBe(`-R$${NBSP}12,34`);
    });

    it("formats negative USD amounts", () => {
      expect(formatPrice(-1234, "USD")).toBe("-$12.34");
    });

    it("formats large negative amounts with grouping", () => {
      expect(formatPrice(-123456789, "USD")).toBe("-$1,234,567.89");
      expect(formatPrice(-123456789, "BRL")).toBe(`-R$${NBSP}1.234.567,89`);
    });

    it("formats negative amounts below one unit", () => {
      expect(formatPrice(-1, "USD")).toBe("-$0.01");
    });
  });

  describe("invalid input", () => {
    it("rejects fractional cents", () => {
      expect(() => formatPrice(12.5, "USD")).toThrow(RangeError);
    });

    it("rejects non-finite values", () => {
      expect(() => formatPrice(Number.NaN, "USD")).toThrow(RangeError);
      expect(() => formatPrice(Number.POSITIVE_INFINITY, "BRL")).toThrow(RangeError);
    });

    it("rejects an invalid currency code", () => {
      expect(() => formatPrice(100, "REAIS")).toThrow(RangeError);
    });
  });
});
