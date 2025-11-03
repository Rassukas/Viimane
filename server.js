
const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const todoRouter = require('./routes/todo.routes');

dotenv.config();

const app = express();

app.use(bodyParser.json());


app.use('/', todoRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}.`);
});
