// sign up and login
const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

// mvc framework for controller of routes
const userController = require("../controllers/users.js");

// router.route for sign up
router
  .route("/signup")
  .get(userController.renderSignupForm)
  .post(wrapAsync(userController.signup));

// router.route for login
router
  .route("/login")
  .get(userController.renderLoginForm)
  .post(
    // first redirect url will be saved in locals
    saveRedirectUrl,
    // then login using passport
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login
  );

// logout
router.get("/logout", userController.logout);
module.exports = router;
