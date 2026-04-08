const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title: String,
    slug: {
        type: String,
        unique: true
    },

    content: String,

    metaTitle: String,
    metaDescription: String,

    canonicalUrl: String,

    featureImage: String,

    ogTitle: String,
    ogDescription: String,
    ogImage: String,

    twitterCard: String,

    tags: [String],

    categories: [String],

    faq: [
        {
            question: String,
            answer: String
        }
    ],

    internalLinks: [String],
    externalLinks: [String],

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    status: {
        type: String,
        enum: ["draft", "published"],
        default: "draft"
    }

}, { timestamps: true });

module.exports = mongoose.model("Blog", blogSchema);