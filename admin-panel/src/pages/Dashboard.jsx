import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            window.location.href = "/";
            return;
        }

        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/blog/admin/all",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setBlogs(res.data);

        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmDelete) return;

        try {
            const token =
                localStorage.getItem("token");

            await axios.delete(
                `http://localhost:5000/api/blog/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            toast.success("Deleted Successfully");

            fetchBlogs();

        } catch (error) {
            console.log(error);
        }
    };
    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/";
    };

    return (
        <div className="flex flex-col md:flex-row min-h-screen">
            {/* Sidebar */}
            <div className="w-full md:w-64 bg-gray-900 text-white p-6">
                <h2 className="text-2xl font-bold mb-8">
                    Admin Panel
                </h2>

                <ul className="space-y-4">
                    <li>Dashboard</li>
                    <li>Blogs</li>
                    <li className="cursor-pointer" onClick={() => (window.location.href = "/users")}> Users </li>
                    <li className="cursor-pointer" onClick={() => (window.location.href = "/create-blog")}> Create Blog </li>
                </ul>
                <button
                    onClick={handleLogout}
                    className="mt-10 bg-red-500 px-4 py-2 rounded-lg w-full"
                >
                    Logout
                </button>
            </div>

            {/* Main */}
            <div className="flex-1 bg-gray-100 p-10">
                <h1 className="text-3xl font-bold mb-8">
                    Dashboard Overview
                </h1>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2>Total Blogs</h2>
                        <p className="text-3xl font-bold">
                            {blogs.length}
                        </p>
                    </div>
                </div>

                {/* Blog Table */}
                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-2xl font-bold mb-4">
                        Recent Blogs
                    </h2>

                    <table className="w-full">
                        <thead>
                            <tr className="text-left border-b">
                                <th>Title</th>
                                <th>Status</th>
                                <th>Author</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {blogs.map((blog) => (
                                <tr
                                    key={blog._id}
                                    className="border-b"
                                >
                                    <td>{blog.title}</td>
                                    <td>{blog.status}</td>
                                    <td>{blog.author?.name}</td>

                                    <td className="space-x-2">
                                        <button
                                            className="bg-blue-500 text-white px-3 py-1 rounded"
                                            onClick={() =>
                                                window.location.href =
                                                `/edit-blog/${blog._id}`
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="bg-red-500 text-white px-3 py-1 rounded"
                                            onClick={() =>
                                                handleDelete(blog._id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;