const { Pool } = require("pg");

module.exports = new Pool({
  user: "postgres",
  host: "localhost",
  database: "members_app",
  password: "yourpassword",
  port: 5432,
});