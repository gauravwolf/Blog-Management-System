import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function EditBlog() {
  const { id } = useParams();

  const [title, setTitle] =
    useState("");

  const [content, setContent] =
    useState("");

  useEffect(() => {
    fetchBlog();
  }, []);

  const fetchBlog = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/blog"
      );

      const foundBlog =
        res.data.find(
          (blog) => blog._id === id
        );

      if (foundBlog) {
        setTitle(foundBlog.title);
        setContent(
          foundBlog.content
        );
      }

    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async () => {
    try {
      const token =
        localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/blog/update/${id}`,
        {
          title,
          content,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Blog Updated");

      window.location.href =
        "/dashboard";

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6">
          Edit Blog
        </h1>

        <input
          type="text"
          className="w-full p-3 border rounded mb-4"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <textarea
          className="w-full p-3 border rounded mb-4 h-40"
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
        />

        <button
          onClick={handleUpdate}
          className="bg-green-500 text-white px-6 py-3 rounded"
        >
          Update Blog
        </button>
      </div>
    </div>
  );
}

export default EditBlog;