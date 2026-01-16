// Load environment variables from .env file
const dotenv = require("dotenv");
dotenv.config({ path: "./config/.env"});

const express = require("express");
const mongoose = require("mongoose");

// Import the User model
const User = require("./models/User");


const app = express();

// Middleware to parse JSON request bodies (POST/PUT)
app.use(express.json());

// Connect to MongoDB (local or Atlas) using MONGO_URI from .env
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected successfully"))
    .catch((err) => console.error("MongoDB connection error:", err.message));


/* GET RETURN ALL USERS
* Endpoint: GET /api/users
*/
app.get("/api/users", async (req, res) => {
    try {
        //Find all users in the database
        const users = await User.find();
        return res.status(200).json(users);
    } catch (error) {
        // Send error response if something fails
        return res.status(500).json({ message: error.message });
    }
    
});


/** POST: ADD A NEW USER TO THE DATABASE
 * Endpoint: POST /api/users
 */
app.post("/api/users", async (req, res) => {
    try {
        // Create a new user document from request body
        const newUser = await User.create(req.body);

        //Return the created user with 201 status
        return res.status(201).json(newUser);
    } catch (error) {
        // Handle common validation/duplicate errors
        return res.status(400).json({ message: error.message });
    }
});

/** PUT: EDIT A USER BY ID
 * Enpoint: PUT /api/users/:id
 */
app.put("/api/users/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // Find user by id and update it, then return the updated version
        const updatedUser = await User.findByIdAndUpdate(id, req.body, {
            new: true, //return the updated document
            runValidators: true, // apply schema validation on update
        });

        // if no user found, return 404
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json(updatedUser);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});


/**
 * DELETE: REMOVE A USER BY ID
 * Endpoint: DELETE /api/users/:id
 */

app.delete("/api/users/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // Find user by id and delete it
        const deletedUser = await User.findByIdAndDelete(id);

        // If no user found, return 404
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "User deleted successfully", deletedUser });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
});

// Start the server on PORT from .env (fallback  to 3000)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});