const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Route to handle form
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    const newData = {
        name,
        email,
        message,
        date: new Date()
    };

    // Save data in JSON file
    fs.appendFile("data.txt", JSON.stringify(newData) + "\n", (err) => {
        if (err) {
            return res.status(500).send("Error saving data");
        }
        res.send("Data saved successfully!");
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});