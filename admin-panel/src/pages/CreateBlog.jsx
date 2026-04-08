import { useState } from "react";
import axios from "axios";

function CreateBlog() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        try {
            setLoading(true);

            const token =
                localStorage.getItem("token");

            await axios.post(
                "http://localhost:5000/api/blog/create",
                {
                    title,
                    content,
                    status: "published",
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success(
                "Blog Created Successfully"
            );

            window.location.href =
                "/dashboard";

        } catch (error) {
            console.log(error);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-10">
            <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
                <h1 className="text-3xl font-bold mb-6">
                    Create Blog
                </h1>

                <input
                    type="text"
                    placeholder="Blog Title"
                    className="w-full p-3 border rounded mb-4"
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                />

                <textarea
                    placeholder="Blog Content"
                    className="w-full p-3 border rounded mb-4 h-40"
                    onChange={(e) =>
                        setContent(e.target.value)
                    }
                />

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-indigo-600 text-white px-6 py-3 rounded"
                >
                    {loading
                        ? "Publishing..."
                        : "Publish Blog"}
                </button>
            </div>
        </div>
    );
}

export default CreateBlog;