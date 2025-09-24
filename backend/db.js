const mongoose = require("mongoose");

const mongoURI = "mongodb://localhost:27017/Chatbot";

const connectToMongo = ()=>{
    mongoose.connect(mongoURI)
    .then(()=>console.log("database is connected."));
}

module.exports = connectToMongo;