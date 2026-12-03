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

#MCP

No terminal

claude mcp list

claude mcp add
Exemplo: claude mcp add github --scope project -- docker compose run --rm -T gh-mcp

claude mcp get

claude mcp remove



