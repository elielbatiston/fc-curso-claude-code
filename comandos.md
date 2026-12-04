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

/goal
- Pense no estado final q você quer
- Torne mensuravel
- Pense como provar com os testes
- Coloque as restrições de valores
Exemplo:
/goal existe um arquivo src/lib/format.ts exportando uma funcao formatPrice(cents: number, currency: string): string, o teste src/lib/format.test.ts cobrindo currency: BRL, USD, zero, valores negativos. Rodar o comando npx vitest run com saida com codigo 0 com todos os testes passando. Prove rodando npx vitest run e mostrando a saida. Configure o Vitest se necessario. Não use "any" e nem desabilite o strict do Typescript. Não marque testes com skip, as funcoes devem conter logica real de formatacao, nao valores hardcoded para cada caso.

#MCP

No terminal

claude mcp list

claude mcp add
Exemplo: claude mcp add github --scope project -- docker compose run --rm -T gh-mcp

claude mcp get

claude mcp remove

#Working Dir

Coloca um projeto fora do diretorio na mesma seção de outro projeto. Muito util quando você tem que alterar front e back porem os repos são em pastas separadas

para isso, você vai usar o comando /add-dir. Exemplo

/add-dir /home/user/claude/projeto1
