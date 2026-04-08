const Blog = require("../models/Blog");
const slugify = require("slugify");

exports.createBlog = async (req, res) => {
    try {
        const {
            title,
            content,
            metaTitle,
            metaDescription,
            canonicalUrl,
            featureImage,
            ogTitle,
            ogDescription,
            ogImage,
            twitterCard,
            tags,
            categories,
            faq,
            internalLinks,
            externalLinks,
            status,
        } = req.body;

        const blog = await Blog.create({
            title,
            slug:slugify(title, { lower: true }) +"-" + Date.now(),
            content,
            metaTitle,
            metaDescription,
            canonicalUrl,
            featureImage,
            ogTitle,
            ogDescription,
            ogImage,
            twitterCard,
            tags,
            categories,
            faq,
            internalLinks,
            externalLinks,
            status,
            author: req.user.id,
        });

        res.status(201).json({
            message: "Blog Created Successfully",
            blog,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({
            status: "published",
        })
            .populate("author", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json(blogs);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

exports.getSingleBlog = async (req, res) => {
    try {
        const blog = await Blog.findOne({
            slug: req.params.slug,
        }).populate("author", "name email");

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found",
            });
        }

        res.status(200).json(blog);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
exports.updateBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found",
            });
        }

        // Author can edit only own blog
        if (
            req.user.role === "author" &&
            blog.author.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "You can edit only your own blogs",
            });
        }

        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            message: "Blog Updated Successfully",
            updatedBlog,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

exports.deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found",
            });
        }

        // Author can delete only own blog
        if (
            req.user.role === "author" &&
            blog.author.toString() !== req.user.id
        ) {
            return res.status(403).json({
                message: "You can delete only your own blogs",
            });
        }

        await blog.deleteOne();

        res.status(200).json({
            message: "Blog Deleted Successfully",
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};
exports.getAdminBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find()
            .populate("author", "name email role")
            .sort({ createdAt: -1 });

        res.status(200).json(blogs);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};