const pool = require("../db");

exports.getMessages = async (req, res) => {
  const result = await pool.query(
    `SELECT messages.*, users.first_name, users.last_name
     FROM messages
     JOIN users ON messages.user_id = users.id
     ORDER BY created_at DESC`
  );

  res.render("index", {
    messages: result.rows,
    user: req.user,
  });
};

exports.getNewMessage = (req, res) => {
  res.render("newMessage");
};

exports.createMessage = async (req, res) => {
  const { title, text } = req.body;

  await pool.query(
    `INSERT INTO messages (title, text, created_at, user_id)
     VALUES ($1, $2, NOW(), $3)`,
    [title, text, req.user.id]
  );

  res.redirect("/");
};

exports.deleteMessage = async (req, res) => {
  if (!req.user.is_admin) {
    return res.send("Not allowed");
  }

  await pool.query("DELETE FROM messages WHERE id=$1", [
    req.params.id,
  ]);

  res.redirect("/");
};