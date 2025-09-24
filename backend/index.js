const connectToMongo = require('./db');
const express = require("express");

var cors = require('cors');

connectToMongo();
const app = express();
const port = 8007;

app.use(cors())
app.use(express.json())

console.log("backend")

app.use('/auth', require('./routes/auth'))
// app.use('/chat', require('./routes/chat'))

app.listen(port, () => {
    console.log(`example app listening at http://localhost:${port}`)
})