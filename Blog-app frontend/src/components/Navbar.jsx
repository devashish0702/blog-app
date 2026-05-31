import React from 'react'
import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <nav>
            <div className="navbar flex items-center justify-between p-2 pl-10 bg-gray-800 text-white text-lg">
                <div className="logo"><h1>DevBlog</h1></div>
                <div className="nav-links ">
                    <ul className='flex gap-4 pr-10'>
                        <li><NavLink to="/">Blogs</NavLink></li>
                        <li><NavLink to="/CreateBlog">Create blog</NavLink></li>
                        {/* <li><NavLink to="/contact">Contact</NavLink></li> */}
                    </ul>
                </div>
            </div>


        </nav>
    )
}

export default Navbar