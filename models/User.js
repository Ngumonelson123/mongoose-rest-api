// Import mongoose to create schema + model
const mongoose = require("mongoose");

// Define the structure (schema) of  a User document in MongoDB
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true, //email must be provided
            unique: true, // prevent deplicate
            lowercase: true,
            trim: true,
        },
        age: {
            type: Number,
            default: 18, //default age if not provided
            min: 0,
        },
    },
    {
        timestamps: true, //auto adds createAt and updateAt fields
    }
);

// Export the model so it can be used in server.js
module.exports = mongoose.model("User", userSchema);