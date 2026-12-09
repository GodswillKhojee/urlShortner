# urlShortner

A full-stack URL Shortener application built with the **MERN stack**
(MongoDB, Express.js, React.js, and Node.js).

The project follows the learning guide [MERN URL Shortener App -- Part
1](https://dev.to/the_ghost_dev/mern-url-shortener-app-part-1-4pmi). The
backend work documented here sets up Express and MongoDB, then
implements URL creation, redirection, and click analytics.

Along the way, the project is intended to explore **Context API**,
**React Hooks**, **Express Router**, and building a custom API with
**JWT authentication**.

> **Project scope:** The URL-shortening backend described in the
> implementation notes includes URL creation, redirection, and visit
> analytics. JWT authentication and the React frontend are learning
> goals for the broader full-stack application; they should only be
> described as implemented once those parts have been added.

## Features

-   Create a short URL from an original URL.
-   Generate a short, URL-friendly ID.
-   Store URL mappings in MongoDB using Mongoose.
-   Redirect visitors to the original URL.
-   Record visit timestamps for each shortened URL.
-   View total clicks and visit-history analytics.
-   Build toward user authentication with password hashing and JWT.
-   Build a React frontend using Context API and Hooks.

## Tech Stack

### MERN stack

-   **MongoDB** --- database for storing URL records and user data.
-   **Express.js** --- backend web framework and API routing.
-   **React.js** --- frontend user interface.
-   **Node.js** --- JavaScript runtime for the backend.

### Backend packages

  -----------------------------------------------------------------------
  Package                             Purpose
  ----------------------------------- -----------------------------------
  `express`                           Node.js application framework

  `express-validator`                 Express middleware for validating
                                      request fields

  `mongoose`                          MongoDB object modelling and
                                      database client

  `config`                            Manages Node.js application
                                      configuration

  `shortid`                           Generates short, URL-friendly,
                                      non-sequential IDs

  `valid-url`                         Provides URL validation utilities

  `bcryptjs`                          Hashes passwords and verifies
                                      password hashes

  `jsonwebtoken`                      Generates and verifies JWTs for
                                      authentication

  `nodemon`                           Restarts the Node.js application
                                      when files change
  -----------------------------------------------------------------------

The handwritten implementation notes also use `nanoid` for generating an
eight-character short ID. If the code uses `nanoid`, install and import
it as described in the note below. Use either `shortid` or `nanoid`
consistently in the implementation rather than assuming both are needed.

## Getting Started

### Prerequisites

-   Node.js and npm
-   A MongoDB Atlas account, or a local MongoDB server
-   Postman (recommended for testing the API)

### 1. Install backend dependencies

Run the following commands in the backend project directory:

``` bash
npm install express express-validator mongoose config shortid valid-url bcryptjs jsonwebtoken
npm install --save-dev nodemon
```

If your implementation uses `nanoid` instead of `shortid`, install it as
well:

``` bash
npm install nanoid
```

**Note about `nanoid`:** The handwritten notes use
`import { nanoid } from "nanoid";`. That is ES module syntax. Keep your
module system consistent: configure the project for ES modules, or use a
CommonJS-compatible version/import approach. Do not mix `require()` and
`import` without configuring Node.js for it.

### 2. Configure `package.json`

Set the main entry point and add a start script:

``` json
{
  "main": "server.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "nodemon server.js"
  }
}
```

### 3. Set up the Express server

Create `server.js` in the project root:

``` js
const express = require('express');

// Initialize Express
const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Set the server port
const PORT = process.env.PORT || 5000;

// Temporary route for checking that the server is running
app.use('/', (request, response) => response.send('Hello'));

// Start the server
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
```

Start the server:

``` bash
npm start
```

You can check the temporary endpoint in Postman:

``` text
GET http://localhost:5000/
```

Expected response:

``` text
Hello
```

### 4. Configure MongoDB

Create a database/cluster in MongoDB Atlas and copy its connection
string. Add the connection string to the configuration file.

For example, create `config/default.json`:

``` json
{
  "mongouri": "mongodb+srv://<user_db>:<password>@cluster0.example.mongodb.net/urlShortner"
}
```

Replace the placeholders with your MongoDB database username, password,
and cluster address. Do not commit real database credentials to a public
repository.

For a local MongoDB installation, a connection string can look like:

``` text
mongodb://127.0.0.1:27017/urlShortner
```

### 5. Create the database connection

Create `config/db.js`:

``` js
const mongoose = require('mongoose');
const config = require('config');

const db = config.get('mongouri');

const connectDB = async () => {
  try {
    await mongoose.connect(db);
    console.log('db connected :)');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
```

The project notes show older Mongoose connection options such as
`useNewUrlParser`, `useUnifiedTopology`, `useCreateIndex`, and
`useFindAndModify`. These are legacy options and are not needed with
current Mongoose versions. The simpler `await mongoose.connect(db)` form
is used above.

Import and call the connection function in `server.js`:

``` js
const express = require('express');
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Parse JSON request bodies
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
```

Run the application:

``` bash
npm start
```

When the connection succeeds, the terminal should display:

``` text
db connected :)
Server started on port 5000
```

The exact order of these messages can vary because the database
connection is asynchronous.

## Backend Project Structure

The notes develop the backend using separate model, controller, and
route files:

``` text
urlShortner/
├── config/
│   ├── db.js
│   └── default.json
├── controllers/
│   └── url.js
├── models/
│   └── url.js
├── routes/
│   └── url.js
├── server.js
└── package.json
```

-   `config/db.js` --- connects the application to MongoDB.
-   `config/default.json` --- stores the MongoDB connection string.
-   `models/url.js` --- defines the URL schema and Mongoose model.
-   `controllers/url.js` --- contains the request-handling logic.
-   `routes/url.js` --- defines URL-related API routes.
-   `server.js` --- initializes Express, middleware, database
    connection, and the server.

The React frontend can be added in a separate frontend directory as the
full-stack application develops.

## URL Database Model

The URL schema described in the handwritten notes contains:

  Field            Type     Purpose
  ---------------- -------- ---------------------------------------
  `shortId`        String   Unique short identifier
  `redirectURL`    String   Original URL to redirect to
  `visitHistory`   Array    Stores visit timestamp objects
  `createdAt`      Date     Automatically generated creation time
  `updatedAt`      Date     Automatically generated update time

A visit-history item has the following structure:

``` js
{
  timestamp: Number
}
```

The schema marks `shortId` and `redirectURL` as required, sets `shortId`
to unique, and enables Mongoose timestamps.

## API Routes

The URL-shortening backend has three main endpoints.

### 1. Generate a short URL

**POST** `/url`

Accepts an original URL, generates a short ID, saves the mapping in
MongoDB, and returns the short ID.

Request body:

``` json
{
  "url": "https://example.com/a/long/url"
}
```

Example response:

``` json
{
  "id": "Ab3xYz91"
}
```

The returned ID is illustrative. The actual ID is generated by the
application.

A short link can then be formed using the server's base URL and returned
ID, for example:

``` text
http://localhost:5000/Ab3xYz91
```

### 2. Redirect to the original URL

**GET** `/:shortId`

Example:

``` text
GET http://localhost:5000/Ab3xYz91
```

The server:

1.  Reads the `shortId` from the route parameters.
2.  Finds the matching URL document in MongoDB.
3.  Adds the current timestamp to `visitHistory`.
4.  Redirects the visitor to the stored `redirectURL`.

### 3. Get URL analytics

**GET** `/url/analytics/:shortId`

Example:

``` text
GET http://localhost:5000/url/analytics/Ab3xYz91
```

Returns the total number of recorded visits and the visit history.

Example response:

``` json
{
  "totalClicks": 3,
  "analytics": [
    { "timestamp": 1790000000000 },
    { "timestamp": 1790000005000 },
    { "timestamp": 1790000010000 }
  ]
}
```

The timestamps and click count above are examples, not live project
data.

## Testing with Postman

1.  Start MongoDB and run the backend server.
2.  Send a `POST` request to `http://localhost:5000/url`.
3.  Select **Body → raw → JSON** and send a JSON object containing the
    `url` field.
4.  Copy the returned short ID.
5.  Open `http://localhost:5000/<shortId>` with a `GET` request to test
    redirection.
6.  Send a `GET` request to
    `http://localhost:5000/url/analytics/<shortId>` to view click
    analytics.

## How URL Shortening Works

``` text
Client
  |
  | POST /url  { "url": "https://example.com/..." }
  v
Express Route
  |
  v
URL Controller
  |
  | Generate short ID
  v
MongoDB (save shortId + redirectURL)
  |
  v
Return short ID to client


Visitor
  |
  | GET /:shortId
  v
Express Route
  |
  v
URL Controller
  |
  | Find URL and record visit timestamp
  v
MongoDB
  |
  | Return original redirectURL
  v
Redirect visitor to original URL
```

## Learning Goals

The broader full-stack project is intended to cover:

-   **Context API** --- sharing application state across React
    components.
-   **React Hooks** --- managing state and component lifecycle logic.
-   **Express Router** --- organizing backend endpoints into route
    modules.
-   **Custom API development** --- creating and connecting frontend and
    backend functionality.
-   **JWT authentication** --- issuing and verifying tokens for
    authenticated requests.
-   **Password security** --- hashing and verifying passwords with
    `bcryptjs`.

These are project learning goals; update this section as each feature is
implemented.

## Future Improvements

-   Add robust URL validation using `express-validator` or `valid-url`.
-   Add clear `400`, `404`, and `500` responses for invalid input,
    missing short IDs, and server errors.
-   Add user registration and login with password hashing and JWT
    authentication.
-   Associate shortened URLs with authenticated users.
-   Build the React interface using Context API and Hooks.
-   Add rate limiting to protect the URL-generation endpoint.
-   Expand analytics if additional visit information is required.

## Reference

-   [MERN URL Shortener App -- Part
    1](https://dev.to/the_ghost_dev/mern-url-shortener-app-part-1-4pmi)

------------------------------------------------------------------------

**Note:** The route paths and port shown here follow the project notes.
If the final `server.js` mounts the URL router under a prefix (for
example, `/api/url`), update the endpoint examples to match the actual
application.
