const express = require("express");

const router = express.Router();

const {
    protect,
    authorizeRoles,
} = require("../middleware/authMiddleware");

router.get(
    "/dashboard",
    protect,
    authorizeRoles("superadmin"),
    (req, res) => {
        res.json({
            message: "Welcome Super Admin",
        });
    }
);

module.exports = router;