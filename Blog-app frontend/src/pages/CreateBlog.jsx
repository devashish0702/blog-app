import React from 'react'

const CreateBlog = () => {

    const [title, setTitle] = React.useState('');
    const [content, setContent] = React.useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const blogData = {
            title,
            content
        };

        try {
            const response = await fetch("http://localhost:8080/api/v1.0/blogs/create-blog",{
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(blogData)
            });
            if(response.ok){
                setTitle('');
                setContent('');
            }
        } catch (error) {
            console.error("Error creating blog:", error);
        }
    };

    return (
        <div className='create-blog flex flex-col items-center justify-center mt-10'>
            <div className="blog-card max-w-sm rounded overflow-hidden shadow-lg m-4 py-5">
                <h3 className='text-2xl p-3 px-18'>Create a new blog</h3>
                <form className='p-3' onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder='Title' 
                        className='w-full mb-4 p-2 border border-gray-300 rounded' 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <textarea 
                        rows={6}
                        placeholder='Content' 
                        className='w-full mb-4 p-2 border border-gray-300 rounded' 
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    ></textarea>
                    <button type='submit' className='bg-gray-800 text-white px-4 py-2 rounded cursor-pointer'>Submit</button>
                </form>
            </div>
        </div>

    )
}

export default CreateBlog