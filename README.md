# URL Shortener

A server-rendered URL shortener built with Node.js, Express, MongoDB, Mongoose, and EJS. Users can create short links, view saved links, follow a short link to its destination, and check click analytics.

The project also includes signup and login pages backed by MongoDB user records.

## Features

- Generate an 8-character short ID with `nanoid`.
- Store short IDs, destination URLs, and visit timestamps in MongoDB.
- Display the generated short link and saved URLs on the home page.
- Redirect visitors to the destination and record each visit.
- Provide JSON analytics with total clicks and visit timestamps.
- Sign up and log in through server-rendered EJS pages.

## Technology

- Node.js
- Express 5
- MongoDB and Mongoose
- EJS
- `nanoid`
- `nodemon`

Some installed packages such as `bcryptjs`, `config`, `express-validator`, `jsonwebtoken`, `shortid`, and `valid-url` are not currently used by the implemented features.

## Requirements

- Node.js and npm
- MongoDB running locally

MongoDB is currently configured at:

```text
mongodb://127.0.0.1:27017/url_shortener
```

## Run Locally

From the project directory:

```bash
npm install
npm start
```

`npm start` runs `nodemon index.js`. Open [http://localhost:8001](http://localhost:8001) in a browser.

Make sure MongoDB is running before using the app. The server listens on port `8001`.

## Routes

### Pages

| Method | Path | Behavior |
| --- | --- | --- |
| `GET` | `/` | Renders the home page and saved URL list. |
| `GET` | `/signup` | Renders the signup page. |
| `GET` | `/login` | Renders the login page. |
| `GET` | `/:shortId` | Records a visit and redirects to the destination URL. |
| `GET` | `/test` | Renders the home page with the saved URL list. |

### URL Routes

| Method | Path | Behavior |
| --- | --- | --- |
| `POST` | `/url` | Creates a short URL and renders the home page. |
| `GET` | `/url/analytics/:shortId` | Returns click totals and visit timestamps as JSON. |

### User Routes

| Method | Path | Behavior |
| --- | --- | --- |
| `POST` | `/user` | Creates a user account and redirects to the home page. |
| `POST` | `/user/login` | Authenticates a user by email and password and redirects to the home page. |

## Create a Short URL

The web form sends form-encoded data:

```bash
curl -i -X POST http://localhost:8001/url \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data-urlencode "url=https://example.com"
```

JSON is also accepted:

```bash
curl -i -X POST http://localhost:8001/url \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com"}'
```

Successful requests return the rendered HTML page. The current validation only checks that a `url` value is present.

## Follow a Short Link

Open the short link displayed on the page or request it directly:

```bash
curl -i http://localhost:8001/<shortId>
```

The server responds with a redirect and appends a timestamp to the link's visit history.

## Get Analytics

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

## Project Structure

```text
.
├── connection.js
├── controllers/
│   ├── url.js
│   └── user.js
├── index.js
├── models/
│   ├── url.js
│   └── user.js
├── routes/
│   ├── staticRoutes.js
│   ├── url.js
│   └── user.js
└── views/
    ├── home.ejs
    ├── login.ejs
    └── signup.ejs
```

## Data Models

### URL

| Field | Type | Purpose |
| --- | --- | --- |
| `shortId` | String | Unique identifier used in the short link. |
| `redirectURL` | String | Original destination URL. |
| `visitHistory` | Array | Timestamps for each redirect. |
| `createdAt`, `updatedAt` | Dates | Added automatically by Mongoose timestamps. |

### User

| Field | Type | Purpose |
| --- | --- | --- |
| `name` | String | Required full name. |
| `email` | String | Required and unique email address. |
| `password` | String | Required account password. |
| `createdAt`, `updatedAt` | Dates | Added automatically by Mongoose timestamps. |

## Current Limitations

- The MongoDB URI is hard-coded in `index.js`; configure it externally before deploying.
- URL validation only checks that a value was supplied.
- Passwords are stored and compared without hashing.
- Authentication does not create a session or issue an authentication token.
- The displayed short-link base URL is derived from the incoming request.
- There is no rate limiting or automated test suite configured yet.
