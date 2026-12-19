# Teste de integração BrasilSat

Projeto de teste para consumir a API da BrasilSat com Node.js.

## Como rodar

1. Instalar as dependências:
   npm install

2. Criar um arquivo `.env` na raiz com:
   BRASILSAT_URL=endereço da API
   BRASILSAT_TOKEN=seu token

3. Executar:
   node teste.js

## Observações
- O arquivo `.env` não vai para o GitHub (está no .gitignore).
- Nunca colocar tokens ou senhas no código.