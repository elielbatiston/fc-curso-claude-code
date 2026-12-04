# Design tokens para um design system em React (2026)

> Pesquisa de dezembro de 2026, feita com o workflow `deep-research` (22 fontes lidas, 25 afirmações verificadas, 24 confirmadas, 1 derrubada) e mais buscas extras para fechar as perguntas que ficaram em aberto.

## Stack recomendada para um time pequeno

| Decisão | Escolha |
|---|---|
| **Camadas** | Duas: primitivos (`color.gray.200`) e semânticos (`color.bg`, `color.text`). Camada de componente só quando precisar. |
| **Formato** | JSON no padrão **W3C DTCG 2025.10**, em arquivos `.tokens.json`. |
| **Temas** | **Resolver Module** do DTCG para claro/escuro e marcas, sem duplicar arquivos. |
| **Build** | **Terrazzo** (CLI 2.x). |
| **Consumo no React** | Variáveis CSS com tema por `data-theme` e Tailwind v4 (`@theme`). Export TS só para usos em JS. |
| **Fonte da verdade** | Um repositório git. O Figma serve para propor e revisar mudanças. |
| **Versionamento** | Pacote npm com semver no modelo do Adobe Spectrum, publicado com **Changesets** e checado por um **diff de tokens no CI**. |
| **Figma ↔ código** | Export/import **nativo** de DTCG no Figma. Text Styles mantidos à mão. |

```
tokens/*.tokens.json (DTCG 2025.10) + resolver.json (light/dark)
  └─ Terrazzo CLI
       ├─ plugin-css      → tokens.css (variáveis CSS + [data-theme])
       ├─ plugin-tailwind → @theme do Tailwind v4
       └─ plugin-js       → tokens.ts (só para usos em JS)
CI: diff de tokens + Changesets → publica no npm
Figma: import/export nativo de DTCG (Text Styles à mão)
```

---

## Parte 1: o que a pesquisa verificou

### 1. O DTCG já tem uma versão estável
**Confiança:** alta (3-0).

A versão 2025.10 saiu em 28/10/2025, com três módulos: Format, Color e Resolver. Ela é um *Final Community Group Report*, não uma W3C Recommendation. Mesmo assim, se declara estável e diz que mudanças futuras virão em especificações novas. Na prática, é um alvo seguro para ferramentas em 2026.

Fontes: [anúncio](https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/), [Format](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/), [Resolver](https://www.w3.org/community/reports/design-tokens/CG-FINAL-resolver-20251028/)

### 2. Como o formato funciona
**Confiança:** alta.

- Cada token tem `$value` e `$type`. O media type é `application/design-tokens+json` e as extensões são `.tokens` e `.tokens.json`.
- Cores são objetos (`colorSpace` + `components`) e dimensões são `{value, unit}`.
- Um token aponta para outro com aliases do tipo `{color.gray.200}`. É assim que o semântico aponta para o primitivo. Para referências em nível de propriedade, existe o `$ref` (JSON Pointer).
- A spec não fala em "primitivo" e "semântico". Essa divisão é uma convenção da indústria construída em cima dos aliases.

### 3. Temas e marcas sem duplicar arquivos
**Confiança:** alta.

O Resolver organiza os tokens em três peças:
- `sets`: os tokens base;
- `modifiers`: os contextos, como `theme: light/dark/lightHighContrast` ou `brand: A/B`;
- `resolutionOrder`: a ordem em que são aplicados.

No Terrazzo, os resolvers substituem os antigos "modes", que continuam aceitos pelo namespace `tzMode`.

Fonte: [Terrazzo resolvers](https://terrazzo.app/docs/guides/resolvers/)

### 4. Ferramentas de build
**Confiança:** alta.

- A W3C cita **Style Dictionary, Tokens Studio e Terrazzo** como implementações de referência. Mais de 10 ferramentas suportam o padrão ou estão implementando, com profundidade variável.
- O **Terrazzo** (antigo Cobalt UI) declara suporte completo ao DTCG 2025.10, com resolvers, desde a versão 2.0. Gera CSS, Sass, JS/TS, Tailwind e Swift, e o `@terrazzo/cli` 2.11.0 saiu em 27/11/2026. Esse "suporte completo" é o que o próprio projeto afirma, sem teste independente.
- **Atenção:** o Terrazzo 2.0 quebra compatibilidade com tokens em formato de rascunhos anteriores do DTCG. Cor precisa usar `components` em vez de `channels`, e dimensões precisam ser objetos `{value, unit}`.
- **Afirmação derrubada (0-3):** a de que o Terrazzo seria a única ferramenta com DTCG completo.

Fontes: [docs do Terrazzo](https://terrazzo.app/docs), [CHANGELOG](https://app.unpkg.com/@terrazzo/parser@2.4.0/files/CHANGELOG.md)

### 5. Duas camadas bastam para muitos times
**Confiança:** média.

A camada de componente compensa em três casos:
- quando o semântico não dá conta de variações, como `primary` diferente em botão, badge e foco;
- quando as decisões de design ainda estão mudando;
- quando há multimarca com valores por componente.

Fora disso, é só mais um conjunto de mapeamentos para manter.

Fonte: [Figma: design token architecture](https://www.figma.com/resource-library/design-token-architecture/), com concordância de Cloud Four, Spectrum e Rangle.

### 6. Git como fonte da verdade
**Confiança:** média.

Cada mudança fica com diff, histórico e um responsável, e o build pode ser automatizado.

Fonte: [Figma: design token architecture](https://www.figma.com/resource-library/design-token-architecture/)

### 7. Sincronizar com o Figma
**Confiança:** alta.

- O exemplo oficial do Figma usa GitHub Actions com a API REST de Variables. Ele exige plano **Enterprise** e está desatualizado: usa um rascunho do DTCG de 2023 e Node 18.
- O **Tokens Studio** sincroniza com o GitHub nos dois sentidos. Guardar vários arquivos é recurso do plano pago Team. No plano grátis tudo fica num único `tokens.json`.

Fontes: [exemplo do Figma](https://github.com/figma/variables-github-action-example), [docs do Tokens Studio](https://docs.tokens.studio/token-storage/remote/sync-git-github)

### 8. Versionamento no modelo do Adobe Spectrum
**Confiança:** média.

- Token novo ou depreciado vira versão **minor**. Token removido vira **major**.
- O ciclo de vida fica nos metadados: `introduced`, `deprecatedIn`, `plannedRemoval`, `replacedBy`.
- Um token depreciado continua publicado por pelo menos duas versões minor antes de sair. Por exemplo, depreciado na 3.2.0, só pode sair a partir da 3.4.0.
- Isso é convenção do Spectrum, e a spec deles ainda está em rascunho (1.0.0-draft). O DTCG em si só define a flag `$deprecated`.

Fonte: [Spectrum evolution spec](https://opensource.adobe.com/spectrum-design-data/spec/evolution)

---

## Parte 2: decisões sobre as perguntas em aberto

### 1. Ferramenta de build: Terrazzo
O Style Dictionary está na v5.7, mas a própria documentação diz que o suporte ao DTCG 2025.10 ainda não está completo e é um trabalho em andamento na v5. O Resolver, que cuida de temas e marcas, continua como proposta aberta na issue #1590. A v5.7.0 trouxe só os valores de `duration` do 2025.10. Projetos que usam o Style Dictionary escrevem scripts próprios para gerar cada combinação de tema.

O Terrazzo 2.x já lê arquivos de Resolver. Como o projeto começa do zero, não há legado que justifique escolher o Style Dictionary.

Fontes: [Style Dictionary: página do DTCG](https://styledictionary.com/info/dtcg/), [issue #1590](https://github.com/style-dictionary/style-dictionary/issues/1590), [release v5.7.0](https://github.com/style-dictionary/style-dictionary/releases/tag/v5.7.0)

### 2. Consumo no React: Tailwind v4 com variáveis CSS
- `@terrazzo/plugin-css` gera as variáveis CSS. Os temas viram seletores como `[data-theme="dark"]`, criados a partir do Resolver.
- `@terrazzo/plugin-tailwind` gera o `@theme` do Tailwind v4 a partir dos mesmos tokens, então classes como `bg-bg` e `text-text` usam as variáveis.
- Para trocar de tema no React, basta mudar o atributo `data-theme` no `<html>`. Nenhum componente renderiza de novo e não há problema de hidratação em SSR.
- Use um export TS tipado (`@terrazzo/plugin-js`) só onde CSS não chega, como canvas, gráficos e animações em JS.
- **Atenção:** o npm mostrou a versão 0.0.2 do `plugin-tailwind`, enquanto o jsDelivr mostrou 2.5.0. Confira no registro antes de fixar a versão.

Fontes: [Terrazzo: integração com Tailwind](https://terrazzo.app/docs/integrations/tailwind/), [@terrazzo/plugin-tailwind no npm](https://www.npmjs.com/package/@terrazzo/plugin-tailwind), [Tailwind: `@theme`](https://tailwindcss.com/docs/theme)

### 3. Versionamento: Changesets e um diff de tokens no CI
Não encontrei nenhuma ferramenta madura que detecte sozinha se uma mudança de tokens é minor ou major e já gere o Changeset. O mais atual é juntar duas peças:
- **Changesets** para declarar o tipo de versão e publicar no npm.
- **Um script de diff no CI**, de umas 50 linhas, que compara os tokens do PR com os da `main`:
  - token removido ou renomeado exige um changeset `major`;
  - token novo ou `$deprecated` exige no mínimo `minor`;
  - sem o changeset certo, o PR falha.

Existe um [token diff do designsystems.one](https://www.designsystems.one/tools/token-diff) que lê DTCG, mas é uma ferramenta web cuja maturidade não foi verificada. Para o CI, o script próprio é mais confiável.

### 4. Figma: export/import nativo de DTCG, sem Tokens Studio
Desde outubro de 2026 o Figma exporta e importa modos de Variables como JSON DTCG direto no painel, sem plugin e sem Enterprise. Ele cobre cor, dimensão, número, duração e família de fonte, que é o grosso dos tokens primitivos e semânticos.

- **A lacuna é tipografia composta.** Peso de fonte e estilos de texto não viram Variables, continuam como Text Styles. Mantenha esses estilos no Figma à mão, porque são poucos e mudam pouco.
- **Fluxo:** o git é a fonte da verdade. O designer importa o JSON no Figma, e quando quer propor mudanças exporta o JSON e abre um PR.
- **Quando voltar ao Tokens Studio:** se a tipografia mudar com frequência ou se o time quiser sincronização automática nos dois sentidos.
- A API REST de Variables ainda exige Enterprise, segundo relatos de novembro de 2026.

Fontes: [Atomize: guia de DTCG no Figma](http://atomize.tools/blog/figma-design-tokens-guide/), [Atomize: migração para Figma Variables](https://atomize.tools/blog/figma-weave-tokens-migration/), [Pegasus: guia de Figma Variables 2026](https://www.pegasusdesignsystem.com/blog/figma-variables-guide)

---

## Limitações

- **"Estável" no DTCG** quer dizer Community Group Report do W3C, não W3C Recommendation.
- **Fontes da Parte 2:** o status do Style Dictionary e as datas do Figma vêm de issues no GitHub e de blogs, não da documentação oficial.
- **Autodeclarações:** o "suporte completo" do Terrazzo é o que o próprio projeto afirma.
- **Fontes de arquitetura:** as recomendações sobre 2 vs. 3 camadas e git como fonte da verdade vêm de conteúdo educacional do Figma, sem data, ainda que corroborado por outros praticantes.
- **Spectrum:** a política de versionamento está em rascunho. Serve de inspiração, não de padrão.
- **Planos e versões mudam rápido:** confira os planos do Figma e do Tokens Studio e as versões dos plugins do Terrazzo antes de fixar no `package.json`.
