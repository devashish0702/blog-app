import React from 'react'

const BlogCard = () => {

    const [blog, setBlog] = React.useState([]);

    React.useEffect(() => {
        fetch("http://localhost:8080/api/v1.0/blogs/blog")
            .then(response => response.json())
            .then(data => setBlog(data))
            .catch(error => console.error("Error fetching blogs:", error));
    }, []);

    const deleteBlog = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/v1.0/blogs/${id}`,
                {
                    method: 'DELETE',
                }
            );

            if (response.ok) {
                setBlog(prevBlogs =>
                    prevBlogs.filter(item => item.id !== id)
                );
            }
        } catch (error) {
            console.error("Error deleting blog:", error);
        }
    };

    return (
        <div className="flex flex-wrap justify-start gap-4 p-5">

            {blog.map((blog) => (
                <div
                    key={blog.id}
                    className="w-100 h-85 rounded-lg shadow-lg p-4 flex flex-col bg-white"
                >
                    <h3 className="text-2xl font-semibold mb-3">
                        {blog.title}
                    </h3>

                    <p className="text-gray-700 flex-grow overflow-hidden">
                        {blog.content}
                    </p>

                    <div className="mt-auto flex gap-2 pt-4">
                        <button className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">
                            Read More
                        </button>

                        <button
                            className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
                            onClick={() => deleteBlog(blog.id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}

        </div>
    );
};

export default BlogCard;