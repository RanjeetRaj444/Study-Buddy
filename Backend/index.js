require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoConnect = require("./utils/db");
const userRoutes = require("./routes/user.Routes");
const bookRoutes = require("./routes/books.Routes");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send(`
    <div style="height:100vh;display:flex;justify-content:center;align-items:center;flex-direction:column; background-color:wheat">
    <h1 style="color:green">Welcome</h1>
    <p>This is a simple API for testing purposes.</p>
    <ul>
    <li>for user Routes :- POST : /user/login</li>
    <li>for user Routes :- POST : /user/register</li>
    <li>for books Routes :- GET : /books/:subject</li>
    <li>for books Routes :- GET : /books/:subject/:id</li>
    </ul>
    </div>
    `);
});

app.use("/user", userRoutes);
app.use("/books", bookRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  mongoConnect();
  console.log(`Server is running on port ${PORT}`);
});
