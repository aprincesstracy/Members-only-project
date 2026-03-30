const router = require("express").Router();
const controller = require("../controllers/messageController");

function isAuth(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect("/login");
}

router.get("/", controller.getMessages);

router.get("/new", isAuth, controller.getNewMessage);
router.post("/new", isAuth, controller.createMessage);

router.post("/messages/:id/delete", isAuth, controller.deleteMessage);

module.exports = router;