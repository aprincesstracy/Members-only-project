const bcrypt = require("bcrypt");
const pool = require("../db");

exports.getSignup = (req, res) => res.render("signup");

exports.signup = async (req, res) => {
  const { firstName, lastName, email, password, confirmPassword } = req.body;

  if (password !== confirmPassword) {
    return res.send("Passwords do not match");
  }

  const hash = await bcrypt.hash(password, 10);

  await pool.query(
    `INSERT INTO users (first_name, last_name, email, password)
     VALUES ($1, $2, $3, $4)`,
    [firstName, lastName, email, hash]
  );

  res.redirect("/login");
};

exports.getLogin = (req, res) => res.render("login");

exports.joinClub = async (req, res) => {
  const { passcode } = req.body;

  if (passcode === "club123") {
    await pool.query(
      "UPDATE users SET membership_status=true WHERE id=$1",
      [req.user.id]
    );
    return res.redirect("/");
  }

  res.send("Wrong passcode");
};