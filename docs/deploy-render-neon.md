# Deploy no Render com PostgreSQL no Neon

Este roteiro publica a API como Web Service Docker e a interface como Static
Site no Render. O banco permanece no Neon. Nunca coloque a URL de conexão ou
senha em arquivos versionados, capturas de tela ou no PDF de entrega.

## 1. Preparar o Neon

1. Crie um projeto PostgreSQL no Neon e selecione a região mais próxima dos
   serviços Render.
2. No SQL Editor do Neon, execute o conteúdo de `db/schema.sql` e, em seguida,
   o de `db/indexes.sql`. Isso cria as tabelas e índices usados pela API.
3. Copie a connection string do Neon usando a opção pooled quando disponível.
   Ela deve conter `sslmode=require`. Guarde-a para configurar como variável
   secreta no Render; não a salve no repositório.
4. As tabelas precisam também receber os dados usados nas buscas. Caso ainda
   tenha os arquivos de origem, gere o CSV tratado com `db/prepare_data.py` e
   importe-o com `db/import_data.py`, usando `DATABASE_URL` no ambiente local.
   Os arquivos de dados não estão incluídos neste repositório.

## 2. Publicar a API no Render

1. Crie um **Web Service** conectado ao repositório GitHub e selecione a branch
   `deploy-render-neon` (ou a branch que contenha estas alterações).
2. Escolha **Docker** como runtime e configure o diretório raiz como `backend`.
   O Dockerfile existente será `backend/Dockerfile`.
3. Configure o health check path como `/health`.
4. Em **Environment**, crie:
   - `DATABASE_URL`: connection string do Neon, marcada como secreta.
   - `CORS_ALLOWED_ORIGINS`: URL pública do Static Site do Render, sem barra no
     final. Será preenchida após criar o site frontend.
   - `DB_STATEMENT_TIMEOUT_MS`: `2000` (opcional; esse é o padrão).
5. Aguarde o deploy e teste `https://<servico-api>.onrender.com/health`. A
   resposta esperada inclui `"status": "ok"`.

O Gunicorn usa automaticamente a porta `PORT` fornecida pelo Render. Em
execução local, continua usando a porta `8000`.

## 3. Publicar a interface no Render

1. Crie um **Static Site** no mesmo repositório e selecione a mesma branch.
2. Configure **Root Directory** como `frontend`.
3. Configure **Build Command** como `npm ci && npm run build` e
   **Publish Directory** como `dist`.
4. Adicione a variável de build `VITE_API_BASE_URL` com a URL HTTPS pública do
   Web Service da API, sem barra no final.
5. Faça o deploy e copie a URL pública do Static Site.
6. Volte às variáveis do Web Service da API, atualize
   `CORS_ALLOWED_ORIGINS` com a URL do Static Site e faça novo deploy da API.

## 4. Validar e registrar a entrega

1. Abra a URL pública do Static Site e faça uma busca com filtros.
2. Verifique a API em `/health` e confirme que existem registros no Neon caso
   a busca retorne resultados vazios.
3. No PDF da entrega, registre os passos executados, os nomes dos serviços e
   os links públicos da aplicação e do repositório. Não inclua `DATABASE_URL`,
   senha, tokens ou capturas que revelem esses valores.
4. Mantenha os serviços online até 11/12/2026, conforme a atividade.
