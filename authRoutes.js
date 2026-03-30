const router = require("express").Router();
const passport = require("passport");
const controller = require("../controllers/authController");

router.get("/signup", controller.getSignup);
router.post("/signup", controller.signup);

router.get("/login", controller.getLogin);

router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
  })
);

router.post("/join", controller.joinClub);

module.exports = router;