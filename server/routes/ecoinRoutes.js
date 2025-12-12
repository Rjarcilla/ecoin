const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getBalance, buyCoins } = require("../controllers/ecoinController");

router.get("/", auth, getBalance);
router.post("/buy", auth, buyCoins);

module.exports = router;
