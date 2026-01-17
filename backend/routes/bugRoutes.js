const express = require("express");
const auth = require("../middleware/authMiddleware");
const { addBug,getBug, getBugs, updateBug, deleteBug, checkDuplicate, getPublicBugs } = require("../controllers/bugController");

const router = express.Router();

router.post("/add", auth, addBug);
router.get("/check-duplicate", auth, checkDuplicate);
router.get("/public", getPublicBugs);

router.get("/", auth, getBugs);
router.get("/:id", auth, getBug);
router.put("/:id", auth, updateBug);
router.delete("/:id", auth, deleteBug);

module.exports = router;
