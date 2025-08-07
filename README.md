# Exercise Tracker API

A simple and powerful Exercise Tracker API built using [`bnjsx`](https://github.com/bnjsx) — a lightweight Node.js framework designed for modern web applications.

This project is part of the **freeCodeCamp Back End Development and APIs certification**.

## Overview

The Exercise Tracker API allows users to:

- Create user accounts
- Create exercises with descriptions, durations, and optional dates
- Read a full exercise log for a specific user with optional filters

The backend is powered entirely by [`bnjsx`](https://github.com/bnjsx), using an SQLite database and a built-in query builder.

## Installation

```bash
git clone https://github.com/essefri/exercisetracker.git
cd exercisetracker
npm install # install dependencies
node run gen # create tables
npm start # start the server
npm run dev # start vite server for HMR (optional)
```

The server will start on [http://localhost:3030](http://localhost:3030)

## Pages

This app includes two basic HTML pages:

1. **Create User Form** – `/`
2. **Add Exercise Form** – `/add-exercise`

You can test the API directly through these forms or use an API client like Postman.

## API Endpoints

### 1. **Create a new user**

**POST** `/api/users`

#### Body:

```x-www-form-urlencoded
username=samuel
```

#### Example Response:

```json
{
  "_id": "44",
  "username": "samuel"
}
```

### 2. **Get all users**

**GET** `/api/users`

#### Example Response:

```json
[
  {
    "_id": "44",
    "username": "samuel"
  },
  {
    "_id": "45",
    "username": "alex"
  }
]
```

### 3. **Add an exercise**

**POST** `/api/users/:id/exercises`

#### Body:

```x-www-form-urlencoded
description=Running
duration=30
date=2025-08-01
```

> `date` is optional — if omitted, current date will be used.

#### Example Response:

```json
{
  "_id": "44",
  "username": "samuel",
  "description": "Running",
  "duration": 30,
  "date": "Fri Aug 01 2025"
}
```

### 4. **Get user exercise log**

**GET** `/api/users/:id/logs`

#### Optional Query Parameters:

- `from` – YYYY-MM-DD (filters from date)
- `to` – YYYY-MM-DD (filters to date)
- `limit` – number (limits the results)

#### Example:

```
GET /api/users/44/logs?from=2025-01-01&to=2025-12-31&limit=2
```

#### Example Response:

```json
{
  "_id": "44",
  "username": "samuel",
  "count": 2,
  "log": [
    {
      "description": "Running",
      "duration": 30,
      "date": "Fri Aug 01 2025"
    },
    {
      "description": "Cycling",
      "duration": 45,
      "date": "Mon Jul 15 2025"
    }
  ]
}
```

## Technologies Used

- [**bnjsx**](https://github.com/bnjsx) – The only dependency used in this project. bnjsx is a powerful and modern Node.js framework that simplifies full-stack development.
  It provides built-in support for `TypeScript`, `routing`, `middlewares`, and database engines like `SQLite`, `MySQL`, and `PostgreSQL` — all without requiring additional setup.

## License

This project is free and open source as part of the freeCodeCamp certification projects.
