const express = require("express");
const multer = require("multer");
const path = require("path");
const { Upload } = require("../models");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const uploader = req.body.username || "Anonymous"; // from frontend
    const fileUrl = `/uploads/${req.file.filename}`;

    const fileRecord = await Upload.create({
      filename: req.file.originalname,
      url: fileUrl,
      uploader,
    });

    res.json(fileRecord);
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: "File upload failed" });
  }
const newUpload = await db.Upload.create({
  filename: req.file.filename,
  url: `/uploads/${req.file.filename}`,
  uploader: req.body.username,
});

});


module.exports = router;
