# SPI II — Trabalho do 3º Bimestre

Aplicação full stack para consultar informações de servidores ativos e aposentados do Poder Executivo Federal.

## Estrutura inicial

- `backend/`: aplicação de backend.
- `frontend/`: aplicação web.
- `db/`: arquivos do banco de dados.

## Deploy no Render e Neon

O roteiro de configuração está em
[docs/deploy-render-neon.md](docs/deploy-render-neon.md). O backend aceita a
variável secreta `DATABASE_URL` do Neon e o frontend pode ser configurado com
`VITE_API_BASE_URL`. Para desenvolvimento local com Docker Compose, as
variáveis `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` e `DB_PASSWORD` continuam
suportadas.
