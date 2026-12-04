/**
 * Compara duas versões dos arquivos DTCG (`tokens/*.tokens.json`) e diz qual
 * bump de semver a mudança exige, no modelo do Adobe Spectrum:
 *
 * - token removido ou com `$type` trocado → major
 * - token novo ou recém-depreciado        → minor
 * - só o valor mudou                       → patch
 *
 * Também barra a remoção de um token que não estava `$deprecated` antes:
 * primeiro deprecia, depois remove.
 */

export type TokenFiles = Record<string, unknown>;

type TokenEntry = {
  type?: string;
  deprecated: boolean;
  /** Valor por arquivo, porque o mesmo id existe no tema claro e no escuro. */
  values: Record<string, unknown>;
};

export type TokenMap = Map<string, TokenEntry>;

export type TokenChange =
  | { kind: "added"; id: string }
  | { kind: "removed"; id: string; wasDeprecated: boolean }
  | { kind: "deprecated"; id: string }
  | { kind: "type-changed"; id: string; from?: string; to?: string }
  | { kind: "value-changed"; id: string };

export type Bump = "major" | "minor" | "patch" | "none";

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Achata um ou mais documentos DTCG num mapa `id → token`. */
export function flattenTokens(files: TokenFiles): TokenMap {
  const map: TokenMap = new Map();

  const walk = (
    file: string,
    node: Record<string, unknown>,
    path: string[],
    inheritedType: string | undefined,
    inheritedDeprecated: boolean,
  ) => {
    const type = typeof node.$type === "string" ? node.$type : inheritedType;
    const deprecated = node.$deprecated !== undefined && node.$deprecated !== false
      ? true
      : inheritedDeprecated;

    if ("$value" in node) {
      const id = path.join(".");
      const entry = map.get(id) ?? { type, deprecated: false, values: {} };
      entry.type ??= type;
      entry.deprecated ||= deprecated;
      entry.values[file] = node.$value;
      map.set(id, entry);
      return;
    }

    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith("$") || !isObject(child)) continue;
      walk(file, child, [...path, key], type, deprecated);
    }
  };

  for (const [file, doc] of Object.entries(files)) {
    if (isObject(doc)) walk(file, doc, [], undefined, false);
  }
  return map;
}

export function diffTokens(base: TokenMap, head: TokenMap): TokenChange[] {
  const changes: TokenChange[] = [];

  for (const [id, before] of base) {
    const after = head.get(id);
    if (!after) {
      changes.push({ kind: "removed", id, wasDeprecated: before.deprecated });
      continue;
    }
    if (before.type !== after.type) {
      changes.push({ kind: "type-changed", id, from: before.type, to: after.type });
    } else if (JSON.stringify(before.values) !== JSON.stringify(after.values)) {
      changes.push({ kind: "value-changed", id });
    }
    if (!before.deprecated && after.deprecated) {
      changes.push({ kind: "deprecated", id });
    }
  }

  for (const id of head.keys()) {
    if (!base.has(id)) changes.push({ kind: "added", id });
  }

  return changes.sort((a, b) => a.id.localeCompare(b.id));
}

const BUMP_BY_KIND: Record<TokenChange["kind"], Exclude<Bump, "none">> = {
  removed: "major",
  "type-changed": "major",
  added: "minor",
  deprecated: "minor",
  "value-changed": "patch",
};

const BUMP_ORDER: Bump[] = ["none", "patch", "minor", "major"];

export function requiredBump(changes: TokenChange[]): Bump {
  return changes.reduce<Bump>((acc, change) => {
    const bump = BUMP_BY_KIND[change.kind];
    return BUMP_ORDER.indexOf(bump) > BUMP_ORDER.indexOf(acc) ? bump : acc;
  }, "none");
}

/** Mudanças que não podem entrar: remover sem depreciar antes. */
export function findViolations(changes: TokenChange[]): string[] {
  return changes
    .filter((c) => c.kind === "removed" && !c.wasDeprecated)
    .map(
      (c) =>
        `"${c.id}" foi removido sem estar $deprecated. Deprecie primeiro (minor) e remova numa versão major.`,
    );
}
