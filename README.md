# Amor Doce CRUD 🎮

Projeto de estudo em Node.js com SQLite que implementa um CRUD de **personagens de Amor Doce** (paqueras, amigos e estudantes) em um banco de dados simples.

## Tecnologias

- Node.js v24
- SQLite3
- npm

## Funcionalidades

- Criação do banco `amor_doce.db` e da tabela `personagens`
- Inserção de personagens com:
  - `nome`
  - `categoria` (paquera, amiga, estudante, etc.)
  - `fase` (High School, Campus, ...)
- Listagem de todos os personagens no console

## Como rodar o projeto

1. Clonar o repositório:

git clone https://github.com/vicbaltazar/amor-doce-crud.git
cd amor-doce-crud

2. Instalar as dependências:

npm install

3. Executar o script:

node index.js

4. Ver o resultado no terminal: será exibido um array com todos os personagens cadastrados.

## Estrutura da tabela

A tabela `personagens` é criada com o seguinte esquema:

| campo     | tipo                       |
|----------|----------------------------|
| id       | INTEGER PRIMARY KEY AUTOINCREMENT |
| nome     | TEXT NOT NULL              |
| categoria| TEXT NOT NULL              |
| fase     | TEXT NOT NULL              |

## Próximos passos

- Criar API REST com Express (rotas `GET`, `POST`, `PUT`, `DELETE`)
- Filtrar personagens por categoria ou fase
- Integrar com um front-end para listar e cadastrar personagens

---

Projeto feito para praticar Node.js, SQLite e lógica de CRUD usando um tema divertido de Amor Doce. 💜
