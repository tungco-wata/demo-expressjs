# demo-expressjs

A simple REST API built with **Express.js** and **TypeScript** that provides full CRUD operations for a `User` resource. Data is stored **in-memory** — no database needed. All data resets when the server restarts.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run in development mode

Uses `ts-node-dev` for hot-reloading on file changes:

```bash
npm run dev
```

### 3. Build and run in production mode

```bash
npm run build
npm start
```

The server starts at **http://localhost:3000** by default.

Set a custom port with the `PORT` environment variable:

```bash
PORT=8080 npm run dev
```

---

## Project Structure

```
demo-expressjs/
├── src/
│   ├── index.ts              # App entry point
│   ├── models/
│   │   └── user.model.ts     # User interface & DTOs
│   ├── routes/
│   │   └── user.routes.ts    # CRUD route handlers
│   └── store/
│       └── user.store.ts     # In-memory data store + seed data
├── package.json
├── tsconfig.json
└── README.md
```

---

## API Endpoints

Base URL: `http://localhost:3000/api`

### Users

| Method | Endpoint          | Description           |
|--------|-------------------|-----------------------|
| GET    | `/api/users`      | Get all users         |
| GET    | `/api/users/:id`  | Get a user by ID      |
| POST   | `/api/users`      | Create a new user     |
| PUT    | `/api/users/:id`  | Update a user         |
| DELETE | `/api/users/:id`  | Delete a user         |

---

### GET `/api/users`

Returns all users.

**Response 200**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": "uuid",
      "name": "Alice Johnson",
      "email": "alice.johnson@example.com",
      "address": "123 Maple Street, Springfield, IL 62701",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### GET `/api/users/:id`

**Response 200**
```json
{
  "success": true,
  "data": { ...user }
}
```

**Response 404**
```json
{ "success": false, "message": "User not found" }
```

---

### POST `/api/users`

Create a new user. `email` must be unique.

**Request body**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "address": "1 Main St, New York, NY 10001"
}
```

**Response 201**
```json
{
  "success": true,
  "data": { ...newUser }
}
```

**Response 400** — missing/invalid fields  
**Response 409** — email already in use

---

### PUT `/api/users/:id`

Update one or more fields of an existing user.

**Request body** (all fields optional)
```json
{
  "name": "Jane Doe",
  "address": "2 New Street, Los Angeles, CA 90001"
}
```

**Response 200**
```json
{
  "success": true,
  "data": { ...updatedUser }
}
```

---

### DELETE `/api/users/:id`

**Response 200**
```json
{ "success": true, "message": "User deleted successfully" }
```

---

## Seed Data

Five users are pre-loaded on every server start:

| Name          | Email                         | Address                                    |
|---------------|-------------------------------|--------------------------------------------|
| Alice Johnson | alice.johnson@example.com     | 123 Maple Street, Springfield, IL 62701    |
| Bob Smith     | bob.smith@example.com         | 456 Oak Avenue, Portland, OR 97201         |
| Carol White   | carol.white@example.com       | 789 Pine Road, Austin, TX 78701            |
| David Lee     | david.lee@example.com         | 321 Elm Boulevard, Denver, CO 80201        |
| Eva Martinez  | eva.martinez@example.com      | 654 Cedar Lane, Miami, FL 33101            |

---

## Example curl Commands

```bash
# List all users
curl http://localhost:3000/api/users

# Get user by ID
curl http://localhost:3000/api/users/<id>

# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","address":"1 Main St"}'

# Update a user
curl -X PUT http://localhost:3000/api/users/<id> \
  -H "Content-Type: application/json" \
  -d '{"name":"John Updated"}'

# Delete a user
curl -X DELETE http://localhost:3000/api/users/<id>
```
