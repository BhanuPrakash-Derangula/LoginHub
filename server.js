const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Dummy users for testing
let users = [
    { id: 1, name: "Bhanu", email: "test@gmail.com", password: "123" }
];

// LOGIN API
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {
        return res.json({ success: true, userId: user.id });
    }

    res.json({ success: false });
});

// SIGNUP API
app.post("/api/signup", (req, res) => {
    const { name, email, password } = req.body;

    // check if email already exists
    if (users.some(u => u.email === email)) {
        return res.json({ success: false, msg: "Email already exists" });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password
    };

    users.push(newUser);

    res.json({ success: true });
});

// FETCH USER DATA
app.get("/api/user", (req, res) => {
    const user = users[0]; // always return first user for demo

    res.json({
        name: user.name,
        email: user.email
    });
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
