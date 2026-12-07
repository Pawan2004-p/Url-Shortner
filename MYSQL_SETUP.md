# URL Shortener - MySQL setup

This version replaces MongoDB/Mongoose with MySQL (`mysql2`). Redis is still used for caching, rate limiting, and the BullMQ analytics queue.

## 1. Create the database

Open MySQL Workbench or the MySQL command line and run:

```sql
CREATE DATABASE url_shortener;
```

The backend automatically creates the `users`, `short_urls`, and `analytics` tables when it starts.

## 2. Backend environment

Create `backend/.env`:

```env
PORT=3000
APP_URL=http://localhost:3000/
JWT_SECRET=replace_this_with_a_long_random_secret
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=url_shortener
REDIS_URL=your_redis_connection_url
```

Use your actual local MySQL password and Redis connection URL. Do not commit `.env` to Git.

## 3. Install and run

In a terminal:

```bash
cd backend
npm install
npm run dev
```

In a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000
```

Then run:

```bash
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173).

## Tables

- `users`: account details and bcrypt password hash.
- `short_urls`: original URL, unique short code, click count, and optional owner (`user_id`).
- `analytics`: browser, device, referrer, and click timestamp.

The user-to-short-URLs relationship is one-to-many. `short_urls.user_id` is a foreign key to `users.id`.
