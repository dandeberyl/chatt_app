const express = require("express");
const { Message } = require("../models");
const router = express.Router();

router.get("/", async (req, res) => {
  const messages = await Message.findAll({
    order: [["created_at", "DESC"]],
    limit: 50
  });
  res.json(messages.reverse());
});

module.exports = router;
