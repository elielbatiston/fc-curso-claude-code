import { describe, expect, it } from "vitest";
import { diffTokens, findViolations, flattenTokens, requiredBump } from "./tokens-diff";

const color = (hex: string) => ({ colorSpace: "srgb", components: [0, 0, 0], hex });

const base = flattenTokens({
  "primitives.tokens.json": {
    palette: {
      $type: "color",
      blue: { 500: { $value: color("#3b82f6") }, 600: { $value: color("#2563eb") } },
    },
    radius: { $type: "dimension", sm: { $value: { value: 0.25, unit: "rem" } } },
  },
  "semantic.light.tokens.json": {
    color: {
      $type: "color",
      primary: { $value: "{palette.blue.600}" },
      legacy: { $value: "{palette.blue.500}", $deprecated: "Use color.primary" },
    },
  },
});

/** Cópia profunda da base para cada teste mexer à vontade. */
const clone = <T>(v: T): T => structuredClone(v);

describe("flattenTokens", () => {
  it("herda $type do grupo e usa o caminho como id", () => {
    expect(base.get("palette.blue.600")?.type).toBe("color");
    expect(base.get("radius.sm")?.type).toBe("dimension");
  });

  it("marca tokens $deprecated", () => {
    expect(base.get("color.legacy")?.deprecated).toBe(true);
    expect(base.get("color.primary")?.deprecated).toBe(false);
  });

  it("junta o mesmo id vindo de arquivos diferentes", () => {
    const map = flattenTokens({
      "light.tokens.json": { color: { bg: { $type: "color", $value: "{a}" } } },
      "dark.tokens.json": { color: { bg: { $type: "color", $value: "{b}" } } },
    });
    expect(map.get("color.bg")?.values).toEqual({
      "light.tokens.json": "{a}",
      "dark.tokens.json": "{b}",
    });
  });
});

describe("diffTokens + requiredBump", () => {
  it("sem mudanças → none", () => {
    expect(requiredBump(diffTokens(base, clone(base)))).toBe("none");
  });

  it("valor alterado → patch", () => {
    const head = clone(base);
    head.get("palette.blue.600")!.values["primitives.tokens.json"] = color("#1d4ed8");
    const changes = diffTokens(base, head);
    expect(changes).toEqual([{ kind: "value-changed", id: "palette.blue.600" }]);
    expect(requiredBump(changes)).toBe("patch");
  });

  it("token novo → minor", () => {
    const head = clone(base);
    head.set("color.surface", { type: "color", deprecated: false, values: { x: "{palette.blue.500}" } });
    expect(requiredBump(diffTokens(base, head))).toBe("minor");
  });

  it("token depreciado → minor", () => {
    const head = clone(base);
    head.get("color.primary")!.deprecated = true;
    const changes = diffTokens(base, head);
    expect(changes).toContainEqual({ kind: "deprecated", id: "color.primary" });
    expect(requiredBump(changes)).toBe("minor");
  });

  it("$type trocado → major", () => {
    const head = clone(base);
    head.get("radius.sm")!.type = "number";
    expect(requiredBump(diffTokens(base, head))).toBe("major");
  });

  it("token removido → major", () => {
    const head = clone(base);
    head.delete("color.legacy");
    expect(requiredBump(diffTokens(base, head))).toBe("major");
  });
});

describe("findViolations", () => {
  it("aceita remover um token que já estava depreciado", () => {
    const head = clone(base);
    head.delete("color.legacy");
    expect(findViolations(diffTokens(base, head))).toEqual([]);
  });

  it("barra remover um token que não estava depreciado", () => {
    const head = clone(base);
    head.delete("color.primary");
    const violations = findViolations(diffTokens(base, head));
    expect(violations).toHaveLength(1);
    expect(violations[0]).toContain("color.primary");
  });
});
