# BACKEND-AUTH-PROJECT

> **Node.js · Express · MongoDB · JWT · bcrypt**

Backend REST API for **signup**, **login**, and **product** routes — built and maintained as an individual MERN backend project.

---

## Author & repository (important)

| | |
|---|---|
| **Name** | **Khushi Kumari** |
| **GitHub username** | [**khushikumari999001-a11y**](https://github.com/khushikumari999001-a11y) |
| **This repo (yours)** | [**github.com/khushikumari999001-a11y/BACKEND-AUTH-PROJECT**](https://github.com/khushikumari999001-a11y/BACKEND-AUTH-PROJECT) |
| **License** | [MIT](LICENSE) — Copyright (c) 2025 **Khushi Kumari** (`khushikumari999001-a11y`) |

Use **only** the link above for commits and profile visibility on your GitHub account.

```bash
git clone https://github.com/khushikumari999001-a11y/BACKEND-AUTH-PROJECT.git
```

---

## What this project does

- Register new users with validation  
- Login with **JWT** access token  
- Hash passwords with **bcryptjs**  
- Seed an **Admin** user from `.env` on first run  
- Create products via REST API  
- Connect to **MongoDB** with Mongoose  

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Framework | Express |
| Database | MongoDB (Mongoose) |
| Auth | JSON Web Token (JWT) |
| Security | bcryptjs · dotenv |

---

## Folder structure

```text
BACKEND-AUTH-PROJECT/
├── Configs/          # app, database, JWT, admin
├── Controllers/      # signup, login, product
├── Middlewares/      # signup validation
├── Models/           # User, Product schemas
├── Router/           # route definitions
├── index.js          # entry point
├── .env.example      # copy to .env
├── LICENSE           # MIT
└── package.json
```

---

## Setup (Windows / Mac / Linux)

**1. Clone**

```bash
git clone https://github.com/khushikumari999001-a11y/BACKEND-AUTH-PROJECT.git
cd BACKEND-AUTH-PROJECT
```

**2. Install**

```bash
npm install
```

**3. Environment file**

```bash
# Windows
copy .env.example .env

# Mac / Linux
cp .env.example .env
```

Fill in `.env`:

| Variable | Required | Example / note |
|----------|----------|----------------|
| `MONGODB_URI` | Yes | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Yes | Long random secret |
| `ADMIN_PASSWORD` | Yes* | Creates admin on first run if none exists |
| `ADMIN_USER_ID` | No | Default `khushi_admin` |
| `ADMIN_NAME` | No | Default `Khushi` |
| `ADMIN_EMAIL` | No | Default GitHub noreply for **khushikumari999001-a11y** |

**4. Run**

```bash
npm start
```

API base: `http://localhost:4000` (see `Configs/app.config.js`).

---

## Default admin

If no **Admin** exists in the database, the server creates one from `.env`.

| Field | Typical value |
|-------|----------------|
| userId | `khushi_admin` |
| name | `Khushi` |
| role | `Admin` |

**Login:** `POST /api/v1/auth/login` with `userId` + `password`.

---

## API endpoints

### Sign up

`POST /api/v1/auth/signup`

```json
{
  "name": "Khushi",
  "userId": "user001",
  "email": "you@example.com",
  "password": "your-password",
  "userType": "Customer"
}
```

`userType`: `Customer` | `Admin`

### Login

`POST /api/v1/auth/login`

```json
{
  "userId": "khushi_admin",
  "password": "your-admin-password"
}
```

**Response:** `name`, `userId`, `email`, `userType`, `accessToken`

### Create product

`POST /create/api/v1/product`

```json
{
  "name": "Sample Product",
  "description": "Description here",
  "stock": 50,
  "price": 299,
  "image": "https://example.com/image.png"
}
```

---

## Quick test (Windows cURL)

```bash
curl -X POST http://localhost:4000/api/v1/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"userId\":\"khushi_admin\",\"password\":\"your-password\"}"
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server (nodemon) |

---

## Git identity (for your commits)

Recommended for this project:

```bash
git config user.name "Khushi Kumari"
git config user.email "250281104+khushikumari999001-a11y@users.noreply.github.com"
```

Commits then appear on your GitHub profile as **khushikumari999001-a11y**.

---

## License

MIT License — see [LICENSE](LICENSE).

---

**Maintained by [Khushi Kumari](https://github.com/khushikumari999001-a11y) · `@khushikumari999001-a11y`**