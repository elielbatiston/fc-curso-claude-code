code "$(ls -t ~/.claude/plans/*.md | head -n 1)"

/rewind = restaura uma alteração.

/rename = renomeia a sessão do claude

/fork = cria um fork pra vc fazer alguma coisa sem alterar o projeto principal. 

/fork <nome-identificacao> <descricao do que fazer>

Exemplo: 
/fork navbar-2 altere a cor da navbar com cor gradiente preto e adione uma animação no botão de login

OBS: Use em conjunto com o /rename pra identificar a sessão atual
Boa pratica é fazer um commit antes

/plugin

/reload-plugin

/resume = serve pra você voltar para alguma seção

/diff = verifica o que mudou

# MCP

No terminal

claude mcp list

claude mcp add
Exemplo: claude mcp add github --scope project -- docker compose run --rm -T gh-mcp

claude mcp get

claude mcp remove

# Working Dir

Coloca um projeto fora do diretorio na mesma seção de outro projeto. Muito util quando você tem que alterar front e back porem os repos são em pastas separadas

para isso, você vai usar o comando /add-dir. Exemplo

/add-dir /home/user/claude/projeto1

# goal

- Pense no estado final q você quer
- Torne mensuravel
- Pense como provar com os testes
- Coloque as restrições de valores

Exemplo:

/goal existe um arquivo src/lib/format.ts exportando uma funcao formatPrice(cents: number, currency: string): string, o teste src/lib/format.test.ts cobrindo currency: BRL, USD, zero, valores negativos. Rodar o comando npx vitest run com saida com codigo 0 com todos os testes passando. Prove rodando npx vitest run e mostrando a saida. Configure o Vitest se necessario. Não use "any" e nem desabilite o strict do Typescript. Não marque testes com skip, as funcoes devem conter logica real de formatacao, nao valores hardcoded para cada caso.

# Loop

prompt:

```
Crie um design.md para um design system em React com tokens em CSS variables. Inclua: cores (primary, neutral, danger, success), espaçamento (--space-1 a --space-6), tipografia e raio de borda.

No fim do arquivo, adicione um checklist de construção, um item por component:

- [ ] Button - variantes primary/secondary, usa apenas tokens
- [ ] Input - com label e estado de erro, usa apenas tokens
- [ ] Card - com header e slot de conteudo, usa apenas tokens
- [ ] Badge - variantes por cor semantiva, usa apenas tokens

Ainda NAO implemente nada. Só a spec e o checklist.
```

Após

```
/loop Leia o checklist em design.md e pegue o PRIMEIRO componente ainda com [ ]. Implemente-o em src/components/ usando SOMENTE os tokens do design.md (nada de hardcoded). Rode o build para confirmar que compila. Marque o item como [x] no desing.md. Se todos já estiverem [x], responda apenas "CONCLUIDO" e não faça mais nada.
```

# Unificando /goal com /loop

/goal todos os itens do checklist em design.md estao marcados [x] e o build passa /loop implemente o proximo componente [ ] do design.md usando so tokens, rode o build e marque [x] ao concluir

# Deep Research

/deep-research
Consome bastante tokens.
Mas sintetiza diversos angulos do problema e faz a sintetização do resultado
Ele chama subagents pra isso e o agente principal é o orquestrador coordenando

Exemplo:
/deep-research Compare estrategias de design tokens para um design system em React em 2026: tokens semantivos vs primitivos, formatos (JSON/W3C DTCG), ferramentas de build (Style Dictionary e alternativas) e como versionar tokens. Quero uma recomendação para um time pequeno.

depois você pode salvar o resultado (RESEARCH.md) para começar a implementação com o seguinte prompt

Gere o exemplo concreto de setup pro meu projeto Next.js

# Dynamic Workflows

Usado para não estourar contexto em trabalhos muito grandes
É um script js que orquestra varias subagents em escala. Você nao escreve o script quem faz é o claude a partir da tarefa (prompt) que você escreve e então em runtime o codigo vai ser gerado e ele vai ser executado. 

Ao ser executado ele vai gerenciar multiplos agentes, subagentes e tudo mais afim de resolver o problema enquanto a sessão principal fica livre pra você utilizar.

Quando usamos o deep-research foi exatamente isso que aconteceu

Existe uma diferença dos agentes do dynamic workflow dos agentes comuns. A diferença é quem segura o plano ou seja, um subagente comum o claude decide turno a turno tudo que passa pelo contexto dele. Já no workflow, o plano vai virar o codigo JS que eu havia falado para vocês.

Para disparar um workflow você deve colocar a palavra workflow no seu prompt.

exemplo de prompt:

```
use um workflow para auditar todas as rotas presentes no projeto que estao dentro de src/routes para encontrar rotas com falta de autenticacao e verifique de forma adversaria cada ocorrencia antes de relata-la
```

Depois você consegue dar um /workflows pra ver o que esta sendo feito. Nessa opção, tem a opção 'S' pra salvar o workflow assim, você consegue reutilizar quando necessario.

Para reutilizar, você poderá dar um /nome-salvo e então você vai poder reexecutar.

Caso não apareça de um /reload-skills ou /reload-plugins que vai aparecer.

Uma configuração possivel é usar o /effort e colocar ultracode que então eu permito o claude decidir se usa ou não o workflow

# Simplify

O objetivo dele é pegar o arquivo em questão ou arquivos em questão, verificar o que foi alterado e então fazer um mini code review.

Ele vai disparar 3 agentes em paralelo cada um por um angulo e depois ele vai aplicar as correções sozinho.

exemplo

/simplify <nome-arquivo> ou /simplify <nome-diretorio>

# Verify

No projeto a gente não tem como comprovar que os testes gerados não foram feitos de forma fake ou seja foi gerado apenas um true ou algo mocado para fingir que tá testando ou simplesmente dando um skip no teste.

Pra fazer essa validação a gente usa o verify que vai provar que aquele teste ou ação está funcional. Ele vai realmente executar. Inclusive ele executa num browser real.

exemplo de uso
```
/verify o formulario de login envia e redireciona para a dashboard. Dados a serem utilizados: const USER = {email: 'admin@demo.com', password: '1234'};
```

O simplify e o verify são muito uteis para serem usados antes do commit.

