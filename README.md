# API REST - Gerenciamento de Usuários

Uma API REST desenvolvida com **Node.js** e **Express.js**, com o objetivo de praticar os fundamentos do desenvolvimento Back-end, criação de rotas HTTP e manipulação de dados.

## Sobre o projeto

Este projeto consiste em uma API para gerenciamento de usuários, permitindo consultar, buscar e cadastrar informações por meio de requisições HTTP.

O desenvolvimento faz parte dos meus estudos em Desenvolvimento de Sistemas, com foco no aprofundamento em JavaScript e desenvolvimento Back-end.

## Tecnologias utilizadas

- **Node.js** — execução de JavaScript no Back-end.
- **Express.js** — criação e gerenciamento de rotas.
- **JavaScript** — linguagem utilizada no desenvolvimento.
- **Postman** — testes das requisições HTTP.
- **Git e GitHub** — versionamento e hospedagem do código.

## Funcionalidades

- [x] Listar todos os usuários.
- [x] Buscar usuário por ID.
- [x] Cadastrar novos usuários.
- [x] Validar campos obrigatórios.
- [x] Retornar códigos de status HTTP.

## Rotas da API

| Método | Rota | Descrição |
|:---:|---|---|
| GET | `/users` | Lista todos os usuários |
| GET | `/users/:id` | Busca usuário por ID |
| POST | `/users` | Cadastra um novo usuário |

## Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/SEU_USUARIO/api-express.git
```

### 2. Entre na pasta

```bash
cd api-express
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor

```bash
npm start
```

O servidor será iniciado na porta `3000`.

Acesse: `http://localhost:3000/users`

## Exemplo de requisição

### Cadastro de usuário (POST)

**Endpoint:**

`POST /users`

**Body (JSON):**

```json
{
  "nome": "Claire",
  "email": "claire@example.com"
}
```

**Resposta esperada:**

```json
{
  "id": 4,
  "nome": "Claire",
  "email": "claire@example.com"
}
```

## Aprendizados

Durante o desenvolvimento deste projeto, pratiquei conceitos fundamentais de Back-end, como:

- Criação e organização de rotas.
- Manipulação de requisições e respostas HTTP.
- Utilização de `req.body`, `req.params` e `res.json()`.
- Validação de dados.
- Organização de dependências com npm.
- Testes de APIs utilizando Postman.

## Autora

**Pamela Carvalho**

Estudante de Desenvolvimento de Sistemas | Em constante aprendizado em Front-end e Back-end.

[GitHub](https://github.com/Pamcarvalho0)