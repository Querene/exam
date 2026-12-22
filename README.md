# Employee Registration System

A small web app for registering, viewing, updating and deleting employee records, built with Node.js, Express, Sequelize and MySQL.

## Requirements

- Node.js 18 or newer
- MySQL (for example through XAMPP) running on `localhost`

## Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create the database in MySQL:

   ```sql
   CREATE DATABASE employee_db;
   ```

3. Check the database settings in `database.js`. The defaults are user `root` with an empty password.

4. Start the app:

   ```bash
   npm start
   ```

   Use `npm run dev` to restart automatically when you edit files.

5. Open <http://localhost:3000>. The table is created automatically on first run.

## Project structure

| File | Purpose |
| --- | --- |
| `index.js` | Express server, routes and HTML pages |
| `database.js` | MySQL connection |
| `Student.js` | Employee data model (named `Student` in the code) |

## Routes

| Method | Path | Action |
| --- | --- | --- |
| GET | `/` | Registration form and list of employees |
| POST | `/register` | Add an employee |
| GET | `/update/:id` | Edit form |
| POST | `/update/:id` | Save changes |
| POST | `/delete/:id` | Delete an employee |
