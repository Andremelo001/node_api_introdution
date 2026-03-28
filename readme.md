# API Introduction Node

Projeto criado com foco em estudo, com o intuito de introduzir conceitos base de Node.js para aprendizado prático.

Esta aplicação implementa uma API simples de vídeos usando Fastify, mostrando uma estrutura inicial de backend em Node.js e reforçando sempre o objetivo didático de introduzir fundamentos da plataforma.

## Objetivo Do Projeto

Este projeto tem como principal objetivo introduzir conceitos base de Node.js para aprendizado, de forma direta e aplicada.

Ao longo da aplicação, foi praticado:

- criação de servidor HTTP com Fastify;
- definição de rotas e métodos HTTP (POST, GET, PUT, DELETE);
- manipulação de JSON em requisições e respostas;
- organização de código em arquivos e classes;
- uso de variáveis de ambiente com dotenv;
- integração com PostgreSQL;
- alternativa de persistência em memória para comparação didática.

## O Que Foi Feito Na Aplicação

Com foco introdutório para conceitos base de Node.js, foi desenvolvido:

- servidor com Fastify em `server.js`;
- CRUD de vídeos:
	- `POST /create-video`
	- `GET /list-video`
	- `PUT /update-video/:id`
	- `DELETE /delete-video/:id`
- camada de acesso a dados em memória (`databse-memory.js`) para aprendizado de lógica sem dependência externa;
- camada de acesso a dados com PostgreSQL (`databse-postgres.js`) para introduzir persistência real;
- conexão com banco em `db.js`;
- script de criação de tabela (`create-table.js`);
- ambiente local de banco com Docker Compose (`docker-compose.yml`);
- coleção de chamadas HTTP para teste rápido (`routes.http`).

## Tecnologias Utilizadas

Para manter o caráter de introdução aos conceitos base de Node.js para aprendizado, foram utilizadas tecnologias simples e populares:

- Node.js (ES Modules);
- Fastify;
- PostgreSQL;
- Docker Compose.

## Como Executar

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com:

```env
POSTGRES_USER=seu_usuario
POSTGRES_PASSWORD=sua_senha
POSTGRES_DB=seu_banco
PORT=3333
```

### 3. Subir o PostgreSQL com Docker

```bash
docker compose up -d
```

### 4. Criar a tabela `videos`

```bash
node create-table.js
```

### 5. Iniciar a API

Modo desenvolvimento (watch):

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

## Testando As Rotas

Você pode usar o arquivo `routes.http` para testar os endpoints no VS Code (REST Client) ou usar ferramentas como Insomnia/Postman.

Endpoints disponíveis:

- `POST /create-video`
- `GET /list-video?search=texto`
- `PUT /update-video/:id`
- `DELETE /delete-video/:id`