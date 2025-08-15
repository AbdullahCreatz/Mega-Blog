import React from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '../index'

function Footer() {
    return (
        <footer className=" text-gray-300 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col lg:flex-col items-center justify-between gap-y-4 text-sm">

                {/* Left side: Logo + text */}


                {/* Right side: Links */}
                <div className="flex flex-wrap justify-center lg:justify-end gap-22 text-xs">
                    <Link to="/about" className="hover:text-white transition">About</Link>
                    <Link to="/blog" className="hover:text-white transition">Blog</Link>
                    <Link to="/support" className="hover:text-white transition">Support</Link>
                    <Link to="/privacy" className="hover:text-white transition">Privacy</Link>
                </div>


                <div className="flex items-center gap-3">
                    <Logo width="80px" />
                    <span className="text-xs text-gray-400">
                        &copy; {new Date().getFullYear()} Abdullah. All rights reserved.
                    </span>
                </div>



            </div>
        </footer>
    )
}

export default Footer
