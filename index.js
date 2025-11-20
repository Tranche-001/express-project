import express from "express"
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';
import {newRouter} from "./routes/newRouter.js"
import { indexRouter } from "./routes/indexRouter.js";
import { loginRouter } from "./routes/loginRouter.js";
// Gives us access to variables set in the .env file
// via `process.env.VARIABLE_NAME` syntax
dotenv.config();

const PORT = process.env.PORT;

// Create the Express application
const app = express();

// Instead of using body-parser middleware, 
// use the new Express implementation 
// of the same thing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Allows our Angular application 
// to make HTTP requests to Express application
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Usage of ejs
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


//Enabling css
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

//Routes
app.use("/login", loginRouter);
app.use("/new", newRouter);
app.use("/", indexRouter);

app.listen(PORT, (error) => {
  if(error) {
    throw error;
  }
  console.log(`Express app - listening on port ${PORT}`)
})






