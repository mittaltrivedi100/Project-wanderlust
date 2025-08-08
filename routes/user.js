const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");
const userConroller = require("../controllers/users");

router.route("/signup")
    .get(userConroller.renderSignupForm)
    .post(wrapAsync(userConroller.signup));

router.route("/login")
    .get(userConroller.renderLoginForm)
    .post(saveRedirectUrl,
        passport.authenticate('local', {
            failureRedirect: '/login',
            failureFlash: true
        }), userConroller.login);

router.get("/logout", userConroller.logout);
module.exports = router;