# urlShortner
This is a full-stack application build with `MERN` stack.


using this documentation for this project ->
https://dev.to/the_ghost_dev/mern-url-shortener-app-part-1-4pmi

We will be learning Context API, Hooks, Express router, and building a Custom API With `JWT` Authentication.

# Step 1
Install the required backend Modules:

1. express -> `nodejs` application framework
2. express-validator -> express middleware to validate input form fields
3. mongoose -> `mongoDB` client
4. config -> it makes easier to deal with `nodejs` config files
5. `shortid` -> short non-sequential `url-friendly` unique id generator
6. valid-URL -> gives a browser or application the exact address and protocol needed to locate and retrieve a resource on the internet—such as a web-page, image, file, or API endpoint.
7. `bcryptjs` -> useful for generating and verifying hash password
8. `jsonwebtoken` -> generates a token useful for validating logged in user
9. `nodemon`-> automatically restart the node application when file changes in the directory are selected

```bash
npm i express express-validator mongoose config shortid valid-url bcryptjs jsonwebtoken
npm i -D nodemon
```

changes in `package.json`
```json
"main": "server.js",

"scripts": {
	
	"test": "echo \"Error: no test specified\" && exit 1",
	
	"start": "nodemon server.js"
}
```


## step 2 -> express setup
create `server.js` in root directory

configure `server.js`
```js
const express = require('express'); // Loading Express module

// Initialize Express
const app = express();

// Initialize JSON body parser
app.use(express.json());

// Add Express Port
const PORT = process.env.port || 5000;

// Returns response (for testing)
app.use('/', (request, response) => response.send('Hello'));

// Start Express
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
```

used postman for API checking
![[Pasted image 20261202030601.png]]

# step 3 -> setting mongoDB

create a db in `mongo Atlas` then past it url int `config.json`
```json
{

"mongouri" : "mongodb+srv://<user_db>:<pass_word>@cluster0.1mnteoc.mongodb.net"

}
```

```js
const mongoose = require('mongoose'); // Loading Mongoose module
const config = require('config'); // Loading config module

const db = config.get('mongouri'); // Fetching MongoDB URL from config.json

// Function to Connect MongoDB
const connectDB = async () => {
// these four properties are legacy Mongoose 5.x connection options that were used to opt into newer MongoDB Node.js driver behaviors and silence deprecation warnings

// you can write **await mongoose.connect(db)** instead of that
  try {
    await mongoose.connect(db, {
      useNewUrlParser: true,
      useCreateIndex: true,
      useFindAndModify: false,
      useUnifiedTopology: true,
    });

    console.log('db connected :)');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB; // Exporting module so that we can import it on server.js
```

Now we have to call the function to connect database on our `server.js` file. We can add the function just below where we are initialising express.

```js
// Initialize Express
const app = express();

// Connect Database
const connectDB = require('./config/db');
connectDB();
```


after this run
```js
npm start
```
output should look like this

![[Pasted image 20261202033447.png]]

