# Welcome to Flights Service

## Project Setup

1. Clone the project on your local machine.

2. Execute `npm install` in the root directory of the downloaded project.

3. Create a `.env` file in the root directory and add the following environment variable:

```env
PORT=3000
```

4. Inside the `src/config` folder, create a new file named `config.json` and add the following JSON configuration:

```json
{
  "development": {
    "username": "<YOUR_DB_LOGIN_NAME>",
    "password": "<YOUR_DB_PASSWORD>",
    "database": "Flights_Search_DB_DEV",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```

Replace:
- `<YOUR_DB_LOGIN_NAME>` with your MySQL username.
- `<YOUR_DB_PASSWORD>` with your MySQL password.

5. Once you've added your database configuration as listed above, go to the `src` folder from your terminal and execute:

```bash
npx sequelize db:create
```