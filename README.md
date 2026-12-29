# TASKER

[Português](#português) | [English](#english)

## Português

Gerenciador de tarefas desenvolvido como TCC do curso técnico em Desenvolvimento de Sistemas.

### Funcionalidades

- Cadastrar, listar, editar e excluir tarefas
- Filtrar por tipo: Estudo, Urgente, Evento, Lembrete e Financeiro

### Tecnologias

- **Front-end:** React, React Router e Vite
- **Back-end:** Python e Flask
- **Banco de dados:** MySQL

### Como rodar

Você precisa ter Node.js, Python e MySQL instalados.

1. Com o MySQL ligado, importe o arquivo `banco.sql` (ele cria o banco `db_tasker`).
2. Se o seu MySQL tiver outro usuário ou senha, ajuste o arquivo `db_connect.py`.
3. Instale as dependências:
   ```
   pip install -r requirements.txt
   npm install
   ```
4. Em um terminal, inicie a API:
   ```
   npm run api
   ```
5. Em outro terminal, inicie o front-end:
   ```
   npm run dev
   ```
6. Abra no navegador o endereço mostrado pelo `npm run dev`.

## English

Task management web application built with React, Vite, Flask, and MySQL. It was developed as the final project of a technical course in Systems Development.

### Features

- Create, list, edit, and delete tasks
- Filter by type: Study, Urgent, Event, Reminder, and Finance

### Tech stack

- **Front end:** React, React Router, and Vite
- **Back end:** Python and Flask
- **Database:** MySQL

### Getting started

You need Node.js, Python, and MySQL installed.

1. With MySQL running, import `banco.sql` (it creates the `db_tasker` database).
2. If your MySQL uses a different user or password, update `db_connect.py`.
3. Install the dependencies:
   ```
   pip install -r requirements.txt
   npm install
   ```
4. In one terminal, start the API:
   ```
   npm run api
   ```
5. In another terminal, start the front end:
   ```
   npm run dev
   ```
6. Open the address shown by `npm run dev` in your browser.

The application interface is in Portuguese.
