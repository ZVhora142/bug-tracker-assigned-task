const express = require("express");
const { register, login, getPublicUserCount } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/count", getPublicUserCount);

module.exports = router;
