# URL Shortener

A server-rendered URL shortener built with Node.js, Express, MongoDB, Mongoose, and EJS. Users can create short links, view saved links, follow a short link to its destination, and check click analytics.

This repository currently contains the backend and an EJS web interface. It does not contain a React frontend or user authentication.

## Features

- Generates an 8-character short ID with `nanoid`.
- Stores short IDs, destination URLs, and visit timestamps in MongoDB.
- Displays the generated short link and saved links on the home page.
- Redirects visitors to the destination and records each visit.
- Provides a JSON analytics endpoint with total clicks and visit timestamps.

## Technology

- Node.js and Express 5
- MongoDB and Mongoose
- EJS templates
- `nanoid` for short ID generation
- `nodemon` for automatic server restarts during development

Some installed packages (`bcryptjs`, `config`, `express-validator`, `jsonwebtoken`, `shortid`, and `valid-url`) are not currently used by the implemented features.

## Requirements

- Node.js and npm
- MongoDB running locally at `mongodb://127.0.0.1:27017`

The database name is `url_shortener`. The MongoDB connection string is currently set in `index.js`.

## Run locally

From the project directory:

```bash
npm install
npm start
```

`npm start` runs `nodemon index.js`. Open [http://localhost:8001](http://localhost:8001) in a browser, enter a destination URL, and submit the form. The page displays the new short link and the saved URL list.

Make sure MongoDB is running before using the app. The server listens on port `8001`.

## Routes

| Method | Path | Behavior |
| --- | --- | --- |
| `GET` | `/` | Renders the home page and the saved URL list. |
| `POST` | `/url` | Creates a short URL and renders the page with the new short link and URL list. Accepts form-encoded data or JSON with a `url` field. |
| `GET` | `/:shortId` | Records a visit and redirects to the destination URL. |
| `GET` | `/url/analytics/:shortId` | Returns click totals and visit timestamps as JSON. |
| `GET` | `/test` | Renders the home page with the saved URL list; retained as a testing route. |

### Create a short URL

The web form sends a form-encoded request. A successful request responds with rendered HTML:

```bash
curl -i -X POST http://localhost:8001/url \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "url=https://example.com"
```

The controller also accepts JSON, but successful requests still respond with the rendered HTML page:

```bash
curl -i -X POST http://localhost:8001/url \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com"}'
```

The current validation checks that `url` is present; it does not verify that the value is a valid URL.

### Follow a short link

Open the short link shown on the page, or request it directly:

```bash
curl -i http://localhost:8001/<shortId>
```

The server responds with a redirect to the original destination and appends a timestamp to that link's visit history.

### Get analytics

```bash
curl http://localhost:8001/url/analytics/<shortId>
```

Example response:

```json
{
  "totalClicks": 1,
  "analytics": [
    { "timestamp": 1790000000000 }
  ]
}
```

An unknown short ID returns `404`.

## Project structure

```text
.
├── connection.js              # MongoDB connection helper
├── controllers/
│   └── url.js                 # Create short URLs and return analytics
├── index.js                   # Express setup and redirect handler
├── models/
│   └── url.js                 # Mongoose URL schema
├── routes/
│   ├── staticRoutes.js        # Home page route
│   └── url.js                 # URL creation and analytics routes
└── views/
    └── home.ejs               # Server-rendered form and URL list
```

## Data model

Each URL document contains:

| Field | Type | Purpose |
| --- | --- | --- |
| `shortId` | String | Unique identifier used in the short link. |
| `redirectURL` | String | Original destination. |
| `visitHistory` | Array of timestamps | One entry is added for each redirect. |
| `createdAt`, `updatedAt` | Dates | Added automatically by Mongoose timestamps. |

## Current limitations

- The MongoDB URI is hard-coded in `index.js`; configure it externally before deploying.
- URL validation only checks that a value was supplied.
- The displayed short-link base URL is derived from the incoming request. If deployed behind a reverse proxy, configure Express `trust proxy` appropriately so the original protocol is detected.
- There is no authentication, rate limiting, or automated test suite configured yet. The `npm test` script is still the default placeholder.
