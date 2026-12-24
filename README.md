# Expense Tracker

A MERN app that helps students and individuals record daily spending and see where the money goes.

## Features

- Add an expense with title, amount, category, date and notes
- See the total of the expenses shown
- Search by title and filter by category
- Delete with confirmation
- Validation on the client and server, with readable error messages

## Technologies

MongoDB, Mongoose, Express, React (Vite), Node.js, `node:test`, Supertest

## Architecture

React -> `/api` (Vite dev proxy) -> Express routes -> controllers -> Mongoose model -> MongoDB

```
server/src/   models, controllers, routes, middleware, app.js, server.js
server/test/  API and database tests
client/src/   components, api.js, App.jsx
```

| Method | Endpoint                          | Purpose |
| ------ | --------------------------------- | ------- |
| GET    | `/api/expenses?search=&category=` | List    |
| POST   | `/api/expenses`                   | Create  |
| PATCH  | `/api/expenses/:id`               | Update  |
| DELETE | `/api/expenses/:id`               | Delete  |

## Setup and run

Requires Node.js 22+ and MongoDB (local or an Atlas connection string).

```bash
# Terminal 1
cd server
npm install
cp .env.example .env   # set MONGODB_URI
npm run dev

# Terminal 2
cd client
npm install
npm run dev            # open the URL it prints
```

## Testing

Run `npm test` inside `server`. The database test runs only when `TEST_MONGODB_URI` is set.

## Screenshots

![Expense list and total](screenshots/app.png)

![Filtered by category](screenshots/filter.png)

## AI development experience (Code0)

_Fill in 3 to 5 activities you actually did._

| Task | How Code0 helped | What I verified | Outcome |
| ---- | ---------------- | --------------- | ------- |
|      |                  |                 |         |

## Known limitations

- No authentication: all users share one list
- No pagination
- Expenses cannot be edited from the UI (the API supports it)
- Category values are duplicated in the client and server
- No automated frontend tests
- The setup covers local development, not production deployment
