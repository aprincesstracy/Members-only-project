const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const pool = require("../db");
const bcrypt = require("bcrypt");

passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      const result = await pool.query(
        "SELECT * FROM users WHERE email=$1",
        [email]
      );

      const user = result.rows[0];
      if (!user) return done(null, false);

      const match = await bcrypt.compare(password, user.password);
      if (!match) return done(null, false);

      return done(null, user);
    }
  )
);

passport.serializeUser((user, done) => done(null, user.id));

passport.deserializeUser(async (id, done) => {
  const result = await pool.query("SELECT * FROM users WHERE id=$1", [id]);
  done(null, result.rows[0]);
});

module.exports = passport;