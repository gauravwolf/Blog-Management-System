const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
    protect,
    authorizeRoles,
} = require("../middleware/authMiddleware");

router.post(
    "/image",
    protect,
    authorizeRoles("superadmin", "editor", "author"),
    upload.single("image"),
    (req, res) => {
        res.status(200).json({
            message: "Image Uploaded Successfully",
            imageUrl: `/uploads/${req.file.filename}`,
        });
    }
);

module.exports = router;