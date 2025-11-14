# Backend - Baixinho (Express)

## Rodar localmente
1. Instale dependências:
   ```
   cd backend
   npm install
   ```
2. Inicie:
   ```
   npm start
   ```
   A API ficará disponível em http://localhost:3000

## Deploy no Render.com
1. Crie um novo serviço usando o `render.yaml` (ou conecte o repositório ao Render).
2. O serviço será criado com o nome `baixinho-api` (conforme o manifest).
3. Após deploy você terá a URL, por exemplo: https://baixinho-api.onrender.com

Endpoint principal:
- GET /search?q=termo&cep=00000000
