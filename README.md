# News Aggregator API

REST API for personalized news with JWT auth, user preferences, caching, and external news provider integration.

## Setup

```bash
npm install
npm run dev
```

## Environment

Create a `.env` file with:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_secret_key
NEWS_API_KEY=your_news_api_key
NEWS_API_URL=https://newsapi.org/v2
CORS_ORIGIN=http://localhost:3000
```

## Scripts

- `npm run dev` - start in development
- `npm start` - start in production mode
- `npm test` - run smoke tests
- `npm run lint` - run ESLint

## Response Format

Most endpoints return:

```json
{
  "success": true,
  "message": "Optional message",
  "data": {}
}
```

Errors return:

```json
{
  "success": false,
  "message": "Error message"
}
```

Validation errors also include an `errors` array.

## Endpoints

| Method | Path                     | Auth         | Result                                                |
| ------ | ------------------------ | ------------ | ----------------------------------------------------- |
| GET    | `/`                      | No           | API status message                                    |
| GET    | `/health`                | No           | Health check with uptime and timestamp                |
| POST   | `/api/auth/register`     | No           | Creates a user                                        |
| POST   | `/api/auth/login`        | No           | Returns JWT and user profile                          |
| GET    | `/api/preferences`       | Bearer token | Returns current preferences                           |
| PUT    | `/api/preferences`       | Bearer token | Updates preferences                                   |
| GET    | `/api/news`              | Bearer token | Returns top headlines for a category/country/language |
| GET    | `/api/news/feed`         | Bearer token | Returns merged personalized feed                      |
| GET    | `/api/news/search?q=...` | Bearer token | Returns matching articles                             |

## Endpoint Results

### `GET /`

```json
{
  "success": true,
  "message": "News Aggregator API"
}
```

### `GET /health`

```json
{
  "success": true,
  "message": "OK",
  "data": {
    "uptime": 12.34,
    "timestamp": "2026-07-16T10:00:00.000Z"
  }
}
```

### `POST /api/auth/register`

Request:

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "password": "Strong@123"
}
```

Result:

```json
{
  "success": true,
  "message": "User registered successfully. Please log in.",
  "data": {
    "user": {
      "id": "user_id",
      "name": "Alex",
      "email": "alex@example.com"
    }
  }
}
```

### `POST /api/auth/login`

Result:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt_token",
    "user": {
      "id": "user_id",
      "name": "Alex",
      "email": "alex@example.com"
    }
  }
}
```

### `GET /api/preferences`

Result:

```json
{
  "success": true,
  "data": {
    "_id": "preference_id",
    "userId": "user_id",
    "categories": ["general"],
    "language": "en",
    "country": "us",
    "createdAt": "2026-07-16T10:00:00.000Z",
    "updatedAt": "2026-07-16T10:00:00.000Z"
  }
}
```

### `PUT /api/preferences`

Request:

```json
{
  "categories": ["technology", "science"],
  "language": "en",
  "country": "us"
}
```

Result:

```json
{
  "success": true,
  "message": "Preferences updated successfully",
  "data": {
    "_id": "preference_id",
    "userId": "user_id",
    "categories": ["technology", "science"],
    "language": "en",
    "country": "us"
  }
}
```

### `GET /api/news`

Query example:

`/api/news?category=technology&country=us&language=en&page=1&pageSize=10`

Result:

```json
{
  "success": true,
  "data": []
}
```

Each article follows the news provider shape, usually including `title`, `description`, `url`, `source`, and `publishedAt`.

### `GET /api/news/feed`

Result:

```json
{
  "success": true,
  "total": 12,
  "data": []
}
```

### `GET /api/news/search`

Query example:

`/api/news/search?q=ai&language=en&page=1&pageSize=10`

Result:

```json
{
  "success": true,
  "data": []
}
```

## Notes

- Authentication uses `Authorization: Bearer <token>`.
- News responses are cached in memory for 5 minutes.
- Unknown routes return `404`.
