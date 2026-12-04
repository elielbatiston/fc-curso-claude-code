/**
 * Compara os tokens do working tree com os de um ref do git e diz qual bump
 * de semver a mudança exige. Falha (exit 1) se um token for removido sem ter
 * sido depreciado antes.
 *
 *   npm run tokens:diff              # compara com origin/main (ou main)
 *   npm run tokens:diff -- HEAD~3    # compara com outro ref
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  diffTokens,
  findViolations,
  flattenTokens,
  requiredBump,
  type TokenFiles,
} from "../src/lib/tokens-diff.ts";

const TOKENS_DIR = "tokens";
const isTokenFile = (name: string) => name.endsWith(".tokens.json");

const git = (...args: string[]) =>
  execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });

function resolveBaseRef(arg: string | undefined): string {
  if (arg) return arg;
  for (const ref of ["origin/main", "main"]) {
    try {
      git("rev-parse", "--verify", "--quiet", ref);
      return ref;
    } catch {
      // tenta o próximo
    }
  }
  throw new Error("Não achei origin/main nem main. Passe o ref: npm run tokens:diff -- <ref>");
}

function readHead(): TokenFiles {
  return Object.fromEntries(
    readdirSync(TOKENS_DIR)
      .filter(isTokenFile)
      .map((name) => [name, JSON.parse(readFileSync(join(TOKENS_DIR, name), "utf8"))]),
  );
}

function readBase(ref: string): TokenFiles {
  let listing: string;
  try {
    // `./` deixa o caminho relativo à pasta atual, mesmo num monorepo.
    listing = git("ls-tree", "--name-only", ref, `./${TOKENS_DIR}/`);
  } catch {
    return {}; // a pasta ainda não existe nesse ref
  }
  return Object.fromEntries(
    listing
      .split("\n")
      .filter(Boolean)
      .map((path) => path.split("/").at(-1)!)
      .filter(isTokenFile)
      .map((name) => [name, JSON.parse(git("show", `${ref}:./${TOKENS_DIR}/${name}`))]),
  );
}

const LABEL = {
  added: "+ novo",
  removed: "- removido",
  deprecated: "~ depreciado",
  "type-changed": "! $type mudou",
  "value-changed": "~ valor mudou",
} as const;

const ref = resolveBaseRef(process.argv[2]);
const changes = diffTokens(flattenTokens(readBase(ref)), flattenTokens(readHead()));
const bump = requiredBump(changes);
const violations = findViolations(changes);

if (changes.length === 0) {
  console.log(`Tokens iguais a ${ref}. Nenhum bump necessário.`);
} else {
  console.log(`Mudanças de tokens em relação a ${ref}:\n`);
  for (const change of changes) console.log(`  ${LABEL[change.kind].padEnd(15)} ${change.id}`);
  console.log(`\nBump de versão exigido: ${bump.toUpperCase()}`);
}

if (violations.length > 0) {
  console.error("\nMudanças bloqueadas:");
  for (const v of violations) console.error(`  ✗ ${v}`);
  process.exit(1);
}
