const express = require("express");

const router = express.Router();

const {
    createBlog,
    getAllBlogs,
    getSingleBlog,
    updateBlog,
    deleteBlog,
    getAdminBlogs
} = require("../controllers/blogController");

const {
    protect,
    authorizeRoles,
} = require("../middleware/authMiddleware");

router.post(
    "/create",
    protect,
    authorizeRoles("superadmin", "editor", "author"),
    createBlog
);
router.put(
    "/update/:id",
    protect,
    authorizeRoles("superadmin", "editor", "author"),
    updateBlog
);

router.delete(
    "/delete/:id",
    protect,
    authorizeRoles("superadmin", "editor", "author"),
    deleteBlog
);

router.get("/", getAllBlogs);

router.get(
    "/admin/all",
    protect,
    authorizeRoles("superadmin", "editor"),
    getAdminBlogs
);

router.get("/:slug", getSingleBlog);

module.exports = router;