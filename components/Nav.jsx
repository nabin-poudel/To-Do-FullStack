import React from 'react'
import Link from 'next/link'

const Nav = () => {
    return (
        <nav className="flex justify-center w-full py-5">
            <div className='flex items-center justify-between bg-cyan-600 text-white max-w-7xl w-full p-2'>
                <Link href={"/"}>To Do List</Link>
                <Link 
                    href={"/addTask"}
                    className="p-2 bg-white text-black"
                >
                    Add Task
                </Link>
            </div>
        </nav>
    )
}

export default Nav