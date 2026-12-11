# Galeria Rick and Morty

Projeto da atividade "Consumindo uma API Pública" — Desenvolvimento Web 2.

## API escolhida
- **Nome:** Rick and Morty API
- **Documentação:** https://rickandmortyapi.com/documentation
- **Endpoint usado:** `https://rickandmortyapi.com/api/character?page=N`
  (retorna 20 personagens por página)

## O que a página faz
- Ao abrir, busca a página 1 e exibe "Carregando..." até os dados chegarem.
- Mostra uma grade de cartões com: **foto, nome, status (com cor), espécie,
  gênero e localização** de cada personagem.
- A pessoa pode escolher outra página no `<select>` ou clicar em
  **Recarregar** para buscar novamente — cada ação faz uma nova requisição.
- Se a página não existir (404) ou não houver personagens, aparece uma
  mensagem clara de "não encontrado" na própria página.
- Se a internet cair, é exibida uma mensagem amigável pedindo para tentar
  de novo.

## Requisitos atendidos
- `fetch` com `async/await` (sem `.then`).
- Verificação de `resposta.ok` + `throw new Error(...)`.
- `try...catch` com mensagem visível na página (sem `alert`).
- Elementos criados com `createElement` + `textContent` (sem `innerHTML`).
- Controle de interação (`select` + botão) disparando novas requisições.

## Como abrir
1. Baixe a pasta do projeto.
2. Abra o `index.html` diretamente no navegador
   (a API libera CORS, então funciona via `file://`).
3. Opcional: sirva com `npx serve` ou a extensão *Live Server* do VS Code.
