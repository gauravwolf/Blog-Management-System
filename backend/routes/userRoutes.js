const express = require("express");

const router = express.Router();

const {
    getAllUsers,
    updateUser,
    deleteUser,
} = require("../controllers/userController");

const {
    protect,
    authorizeRoles,
} = require("../middleware/authMiddleware");

router.get(
    "/",
    protect,
    authorizeRoles("superadmin"),
    getAllUsers
);

router.put(
    "/update/:id",
    protect,
    authorizeRoles("superadmin"),
    updateUser
);

router.delete(
    "/delete/:id",
    protect,
    authorizeRoles("superadmin"),
    deleteUser
);

module.exports = router;