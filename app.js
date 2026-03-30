require("dotenv").config();

const express = require("express");
const session = require("express-session");
const passport = require("./config/passport");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());

const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");

app.use("/", authRoutes);
app.use("/", messageRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));